# Campaign SRO 26-12 — one dataset per physics process

Our own production on the JLab farm, December 2026, for machine learning on the
ePIC streaming readout. It is not on Rucio. Each physics process of the ePIC
generator catalogue that has afterburned (crossing-angle) generator files is
simulated once per beam energy, and every dataset exists in three forms:

- **collision alone**: each generated collision through Geant4 and EICrecon;
- **200 ns frames**: the same collision with machine background over 20 bunch
  crossings (203 ns), the collision in crossing 1;
- **2 µs frames**: the same collision with machine background over 2 µs, the
  collision on a random filled crossing.

**The datasets, their files and where they are:**
[Available Datasets](/ai-epic-background/available-datasets#sro-26-12-one-dataset-per-physics-process).
What the dataset names mean: [Dataset names](./slugs).

## In numbers

| | |
| --- | --- |
| Datasets | 218 (50 process names), all complete on 2026-12-09 |
| Collisions | 2,027,250 in 4,295 files per form; 500 collisions or frames per file (250 for the BeAGLE gold samples) |
| Collisions per dataset | 20,000 per (process, collision system, beam energy), divided over the generator's sub-samples |
| Size on the farm | 39.8 TB: 2.54 TB simulation, 13.1 TB frames, 14.0 TB reconstruction, 10.2 TB CSV (zip) |
| Beam energies | 9x100, 9x130, 9x275 and 18x275 background; 10 GeV-electron samples use their own geometry and the 9 GeV background of the same hadron energy |

## How it was produced

The [simulation pipeline](https://github.com/JeffersonLab/msf-simulation-pipeline/) writes one Slurm job card per file and stage
from a single config, [`configs/config-sro-26-12.yaml`](https://github.com/JeffersonLab/msf-simulation-pipeline/blob/main/configs/config-sro-26-12.yaml),
which is the full record of what ran where. The cards for every stage come from
[`scripts/sro_2026_12_make_cards.sh`](https://github.com/JeffersonLab/msf-simulation-pipeline/blob/main/scripts/sro_2026_12_make_cards.sh)
(`python -m simulation_pipeline.samples`).

| Stage | What it does | Script | Output |
| --- | --- | --- | --- |
| background pools | 18x275 background sources through Geant4, one pool per source | [`23_create_npsim_bgsource_jobs.py`](https://github.com/JeffersonLab/msf-simulation-pipeline/blob/main/simulation_pipeline/23_create_npsim_bgsource_jobs.py) | `pools/18x275/` |
| simulation | each collision alone through Geant4 (`npsim`) | [`20_create_npsim_jobs.py`](https://github.com/JeffersonLab/msf-simulation-pipeline/blob/main/simulation_pipeline/20_create_npsim_jobs.py) | `dd4hep/` |
| frames | the simulated collision plus background from the pools, 200 ns and 2 µs ([TimeframeBuilder](https://github.com/eic/TimeframeBuilder)) | [`13_create_timeframe_builder_jobs.py`](https://github.com/JeffersonLab/msf-simulation-pipeline/blob/main/simulation_pipeline/13_create_timeframe_builder_jobs.py) | `dd4hep-tfb200ns/`, `dd4hep-tfb2us/` |
| reconstruction | EICrecon on the collision alone and on both frame forms | [`30_create_eicrecon_jobs.py`](https://github.com/JeffersonLab/msf-simulation-pipeline/blob/main/simulation_pipeline/30_create_eicrecon_jobs.py) | `reco/`, `reco-tfb200ns/`, `reco-tfb2us/` |
| CSV | [eic2ai](https://github.com/sroai/eic2ai) on every reconstruction | [`40_csv_convert.py`](https://github.com/JeffersonLab/msf-simulation-pipeline/blob/main/simulation_pipeline/40_csv_convert.py) | `csv-reco/`, `csv-tfb200ns/`, `csv-tfb2us/` |

The frames are merged after Geant4: TimeframeBuilder takes the simulated
collision and adds background events from the pools with their time offsets.

## Software

| Item | Version |
| --- | --- |
| Image | `eicdev/eic-full:2026-12` (the image of [campaign 2026-12](/ai-epic-background/campaign_2026-12/)) |
| Geometry | `epic_craterlake_no_zdc_lyso_<beams>.xml`, gold beams `<beams>_Au197` |
| Generator inputs | the official afterburned files under `/cache/eic/EPIC/EVGEN` as they are: the newest generator version per process, the 9 GeV-electron sample where one exists, high-divergence optics where both exist |
| Simulation | `npsim`, particle handler `Geant4TVUserParticleHandler` |
| Frames | TimeframeBuilder; EIC bunch pattern with the abort gap; 18 GeV electrons fill every fourth crossing |
| Reconstruction | EICrecon of the image, with the per-event time limit switched off (`-Pjana:timeout=0`) |
| CSV | eic2ai, the 2026-12 build; `trk_hits` reconverted with eic2ai `e7d538f` on 2026-12-14/15 |


## Background

The frames take machine background from per-source Geant4 pools (synchrotron
radiation, electron-gas bremsstrahlung, Coulomb and Touschek scattering,
proton-gas collisions), sampled at the rates of the accelerator recipe.

- **9x100, 9x130, 9x275:** the pools of [campaign 2026-12](/ai-epic-background/campaign_2026-12/)
  (10 GeV electron recipes, gold coating 10 µm, 10,000 Ah).
- **18x275:** pools built for this campaign from the 18 GeV vacuum recipe, the
  only recipe at 18 GeV.

Two approximations: a 10 GeV-electron sample is mixed with the 9 GeV pools of
the same hadron energy, and nuclear beams (eAu, eH2, eD) get the proton-gas
pool of that energy.

## Detector times in these files

EICrecon 1.44.0 smears the silicon tracker hit times with σ = 2 µs, so silicon
hit times in the CSVs run from about −6 to +10 µs. A 2 µs frame is best read as
one silicon readout frame, with the silicon hit times left out; MPGD (20 ns), TOF
and calorimeter times stay meaningful. The true time of a tracker hit is in
`trk_hit_sim_time`. See
[EICrecon issue 3509](https://github.com/eic/EICrecon/issues/3509) and
[EICrecon Resolutions](/ai-epic-background/eicrecon-resolutions).

- Calorimeter hits that arrive after the frame end stay in the frame of their
  collision (about 6 % of a collision's calorimeter hits after 2000 ns); hits left
  over from earlier collisions are not simulated.
- The tracker CSVs (`trk_hits`) were reconverted on 2026-12-14/15 with eic2ai
  `e7d538f`. The first conversion had no TOF hits: EICrecon 1.44.0 renamed the TOF
  collections (`TOFBarrelShared*`, `TOFEndcapShared*`) and that eic2ai build read the
  old names. The reconverted files add the TOF rows and a last column,
  `trk_hit_sim_time`, the Geant4 time of the simulated hit behind each tracker hit;
  every other row is unchanged.

## Known gaps and features

- Generator defects handled before simulation: events with undefined (NaN)
  momenta were removed from the SLIGHT ρ and ω and the deuteron DVCS text
  files; BeAGLE gold DIS events with an intermediate proton are simulated with
  that proton skipped and its daughters kept (24 of 21,000 events).
- 61 events with unphysical particle energies stay in the deuteron DVCS (54)
  and BeAGLE deuterium and gold DIS (7) samples; the one that stopped Geant4
  (a 7.5 PeV proton) was replaced.
- Exclusive π⁺ at 18x275 has 14,000 collisions (one empty generator file); Υ(1S),
  Υ(2S), Υ(3S) at 18x275 have 10,000, 10,000 and 5,000: the generator files hold no more.
