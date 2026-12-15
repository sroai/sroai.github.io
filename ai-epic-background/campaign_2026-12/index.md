# Campaign 2026-12 — meson structure K⁺Λ with TimeframeBuilder frames

Our own production on the JLab farm, finished 2026-12-03. It is not on Rucio.
The campaign has three views of the same K⁺Λ events at four beam energies:

- **signal**: each event alone;
- **200 ns frames**: the event with background over 20 bunch crossings;
- **2 µs frames**: the event with background over a full 2 µs window.

Every view went through EICrecon and was converted to CSV by
[eic2ai](https://github.com/sroai/eic2ai). The CSV columns are on
[Data Format](/ai-epic-background/data-format) and
[CSV Schema](/ai-epic-background/csv-schema).

## Contents

| View | Beams | Files per beam | Events or frames per beam | Stages |
| --- | --- | --- | --- | --- |
| signal | 5x41, 9x100, 9x130, 9x275 | 200 | 100,000 events | afterburner → `npsim` → EICrecon → eic2ai |
| 200 ns frames | 9x100, 9x130, 9x275 | 200 | 100,000 frames | signal `npsim` + background pools → TimeframeBuilder → EICrecon → eic2ai |
| 2 µs frames | 9x100, 9x130, 9x275 | 200 (199 at 9x275) | 100,000 frames (99,500 at 9x275) | as the 200 ns frames |

Each frame holds exactly one signal event. Each file holds 500 events or frames.

- **Signal.** These are the first 100 generator files of the 2026-07 campaign
  at each energy, 1,000 events each. Every generator file is simulated as two
  500-event jobs, `c0000` and `c0001`.
- **200 ns frames.** A frame is 20 crossings (203 ns) on the EIC bunch grid,
  long enough to contain the far-forward signal (Roman Pots at 108–116 ns, ZDC
  from 119 ns). The signal sits in crossing 1, so one crossing of background
  comes before it. Its time is 15.228 ns in every frame.
- **2 µs frames.** A frame is 2,000 ns, the SVT integration window
  (197 crossings). The signal sits on a random filled crossing.
- **5x41** has signal only. Its background inputs (SynRad 5x100, electron
  gas 5 GeV, proton gas 41 GeV) are not on the farm.

## Software

| Item | Version |
| --- | --- |
| Image | `eicdev/eic-full:2026-12` ([eicdev-containers](https://github.com/JeffersonLab/eicdev-containers), tag 2026-12) |
| Geometry | epic 26.12.0, `epic_craterlake_no_zdc_lyso_<beams>.xml`: the full detector without the ZDC LYSO crystal calorimeter, in simulation and reconstruction |
| Reconstruction | EICrecon 1.44.0 (charged Λ reconstruction, relaxed Λ cuts, B0 triplet seeding, ZDC n/γ parameters) |
| Afterburner | `abconv` main with a random seed per file; the interaction point is in the same crossing frame as the beams |
| Mixer | TimeframeBuilder, branch `fixed-time-offset-bunch-pattern`: EIC bunch pattern with the abort gap, the signal pinned to a crossing (`fixed_crossing`), beam-attached sources at crossing time + z/c |
| Generator | `eic_mesonsf_generator`, K⁺Λ (Sullivan process), files of the 2026-07 campaign |
| `npsim` particle handler | `Geant4TVUserParticleHandler` for every Geant4 run of the campaign. The background pools use an empty handler (all particles kept) |
| CSV converter | eic2ai, built in the same image; `trk_hits` and `acceptance_ppim` reconverted with eic2ai `e7d538f` on 2026-12-14/15 |

The pipeline config is `configs/config-msf-26-12.yaml` in
[JeffersonLab/msf-simulation-pipeline](https://github.com/JeffersonLab/msf-simulation-pipeline).

## Background

The frames mix in machine background from per-source Geant4 pools: stage 23
runs each cocktail source through `npsim` alone, and stage 13
(TimeframeBuilder) samples the pools at the cocktail rates. The 9 GeV beams use
the 10 GeV × N cocktails: gold coating 10 µm, 10,000 Ah, plus hadron gas
(`synrad_egasbrems_egascoulomb_egastouschek_hgas_10GeVx<N>GeV_GoldCoating_10um_10000Ahr_machineruntime_50s.json`).

| Source | Status offset | Events simulated per beam | Pool on disk per beam |
| --- | --- | --- | --- |
| SynRad | 2000 | whole input file, 2 replicas (different Geant4 seeds) | 34 files, 0.6 GB |
| electron gas (bremsstrahlung) | 3000 | 600,000 | 30 files, 54 GB |
| electron Coulomb | 4000 | 6,000 | 6 files, 3.8 GB |
| electron Touschek | 5000 | 50,000 | 50 files, 20 GB |
| proton gas | 6000 | 7,000 | 7 files, 11 GB (25 GB at 9x275) |

What an ML user should know about the background:

- **The pools are finite, so background events repeat.** 100,000 frames of
  2 µs draw on each pool many times. SynRad repeats most: its whole input
  file covers about 31 frames of 2 µs.
- **The two frame views read different parts of each pool.** The 2 µs frames
  start 300 jobs further into every pool than the 200 ns frames do.
- **The Touschek pool is not representative of the whole input file.** It
  takes the first 50,000 events of an 11.7 M-event HepMC file whose source mix
  changes along its length.

## Where the files are

All on the JLab work disk; the paths work as written on the farm. From outside
JLab, copy through an ifarm login (see
[CSV Datasets](/ai-epic-background/csv-datasets#access)).

```
/work/eic3/users/romanov/meson-structure-2026-12/
  afterburner/<E>         msf_<E>_1000evt_<NNNN>.hepmc3.tree.root       100 per beam
  dd4hep/<E>              msf_<E>_1000evt_<NNNN>.c<k>.edm4hep.root      signal simulation
  reco/<E>                msf_<E>_1000evt_<NNNN>.c<k>.edm4eic.root      signal reconstruction
  csv-reco/<E>            msf_<E>_1000evt_<NNNN>.c<k>.<role>.csv.zip
  pools/<E>/<source>      per-source background pools (9xN only)
  dd4hep-tfb200ns/<E>     msf_tfb200ns_<E>_<FFFF>.edm4hep.root          200 ns frames
  reco-tfb200ns/<E>       msf_tfb200ns_<E>_<FFFF>.edm4eic.root
  csv-tfb200ns/<E>        msf_tfb200ns_<E>_<FFFF>.<role>.csv.zip
  dd4hep-tfb2us/<E>       msf_tfb2us_<E>_<FFFF>.edm4hep.root            2 µs frames
  reco-tfb2us/<E>         msf_tfb2us_<E>_<FFFF>.edm4eic.root
  csv-tfb2us/<E>          msf_tfb2us_<E>_<FFFF>.<role>.csv.zip
```

`<NNNN>` = 0001–0100 (generator file), `<k>` = 0000 or 0001 (500-event half),
`<FFFF>` = 0000–0199 (frame file).

Sizes on disk:

| Directory | 5x41 | 9x100 | 9x130 | 9x275 |
| --- | --- | --- | --- | --- |
| `dd4hep` | 53 GB | 115 GB | 136 GB | 111 GB |
| `reco` | 44 GB | 97 GB | 115 GB | 90 GB |
| `csv-reco` | 13 GB | 64 GB | 81 GB | 56 GB |
| `dd4hep-tfb200ns` | — | 166 GB | 187 GB | 163 GB |
| `reco-tfb200ns` | — | 149 GB | 166 GB | 143 GB |
| `csv-tfb200ns` | — | 147 GB | 144 GB | 154 GB |
| `dd4hep-tfb2us` | — | 589 GB | 610 GB | 597 GB |
| `reco-tfb2us` | — | 569 GB | 585 GB | 578 GB |
| `csv-tfb2us` | — | 337 GB | 243 GB | 586 GB |
| `pools` | — | 89 GB | 89 GB | 104 GB |

The campaign takes about 7.4 TB, 3.5 TB of it in the 2 µs simulation and
reconstruction files.

## CSV roles

eic2ai writes one `<stem>.<role>.csv.zip` per role. All roles of one stem
share `evt` as the join key; in the frame files an "event" is a frame.

| Role | signal, 200 ns | 2 µs |
| --- | --- | --- |
| `event_index`, `mc_dis`, `mcpart_lambda` | yes | yes |
| `mc_particles` | yes | **no**: about 37 M rows per 500-frame file |
| `trk_hits`, `cal_hits`, `calo_clusters` | yes | yes |
| `reco_particles`, `reco_dis` | yes | yes |
| `reco_ff_lambda`, `reco_charged_lambda` | yes | yes |
| `lambda_acceptance`, `acceptance_ppim`, `acceptance_npi0` | yes | yes |
| `comb_candidates`, `combinatorics_ppim` | yes | yes |

Roles that write companion files: `acceptance_ppim` also writes
`acceptance_ppim_prot_hits` and `acceptance_ppim_pimin_hits`, and
`comb_candidates` also writes `comb_candidates_events`. On disk that makes 19
files per stem for the signal and the 200 ns frames, and 18 for the 2 µs
frames. A role whose writer fails leaves no file, so a file that exists is
complete.

## Known gaps and features

- **`trk_hits` and `acceptance_ppim` were reconverted on 2026-12-14/15** with eic2ai
  `e7d538f`, after two collection renames the first conversion missed:
  - EICrecon 1.44.0 renamed the TOF collections (`TOFBarrelShared*`,
    `TOFEndcapShared*`). `trk_hits` now has the TOF rows and a last column,
    `trk_hit_sim_time`, the Geant4 time of the simulated hit behind each tracker hit.
  - epic 26.12 renamed the DIRC and pfRICH simulation hits (`DIRCHits`,
    `PFRICHHits`). `acceptance_ppim` reads them under its old column names
    (`prot_DIRCBarHits`, `pimin_DIRCBarHits`, ...); the DIRC flags and hit rows are
    back (5,909 of the 5x41 signal events gain a DIRC flag). No Λ daughter reaches
    the pfRICH, so those flags stay 0.
  - Every other row of both roles is unchanged.
- **9x275, 2 µs frame file 60 is missing**, so that view has 199 files
  (99,500 frames). EICrecon 1.44 runs out of control on frame 182 of that file
  and needs more than 40 GB of memory. The simulation file
  `dd4hep-tfb2us/9x275/msf_tfb2us_9x275_0060.edm4hep.root` is complete.
- **16 of the 600 2 µs reconstruction tasks were rerun with
  `-Pjana:timeout=0`.** On the first try their heaviest frames ran past the
  JANA worker-thread timeout, in the ONNX inference step, and the job stopped.
  The option only switches the timeout off. These reruns took up to 39 GB of
  memory; the median 2 µs reconstruction job takes 10–12 GB.
- **In `reco_ff_lambda` (Λ → n π⁰) the "neutron" is often the K⁺ in the
  LFHCAL.** EICrecon 1.44 takes neutron candidates from the ZDC and from LFHCAL
  neutral clusters. In this sample the LFHCAL cluster is mostly the generator
  K⁺ or the scattered electron, not a Λ daughter. The share of candidates with
  the neutron in the LFHCAL falls with beam energy, from nearly all at 5x41 to
  about a fifth at 9x275. For a ZDC Λ sample, require the neutron cluster in
  the ZDC: `neut_ref_pos_z > 20000` (mm). A raw count of `reco_ff_lambda` rows
  is not a Λ yield.
- **`reco_charged_lambda` (Λ → p π⁻)** holds both `ReconstructedChargedLambdas`
  and `ReconstructedTruthSeededChargedLambdas`; select one with
  `lam_collection`. At 9x130 the p π⁻ mass peak has σ ≈ 7 MeV at the PDG mass.
