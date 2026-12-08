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

Every form went through EICrecon and was converted to CSV by
[eic2ai](https://github.com/sroai/eic2ai). The CSV columns are on
[Data Format](/ai-epic-background/data-format) and
[CSV Schema](/ai-epic-background/csv-schema). What the dataset names mean is on
[Dataset names](./slugs).

## Contents

| | |
| --- | --- |
| Datasets | 218 (50 process names, 205 complete at 2026-12-08 12:25 ET) |
| Collisions | 2,027,250 in 4,295 files per form; 500 collisions or frames per file (250 for the BeAGLE gold samples) |
| Collisions per dataset | 20,000 per (process, collision system, beam energy), divided over the generator's sub-samples and rounded up to whole files; fewer where the generator files hold fewer |
| Forms | collision alone, 200 ns frames, 2 µs frames |
| Size on the farm | about 38 TB: 2.4 TB simulation, 12.5 TB frames, 12.9 TB reconstruction, 10.2 TB CSV (zip) |
| Beam energies | 9x100, 9x130, 9x275 and 18x275 background; 10 GeV-electron samples (10x100, 10x130, 10x275) use their own geometry and the 9 GeV background of the same hadron energy |

## Dataset names

A dataset is named `<slug>.<system>_<beams>.<cut>`, for example
`dis_nc_py8.ep_10x100.minq2_10`: neutral-current DIS from Pythia 8,
electron-proton at 10×100 GeV, Q² above 10 GeV². The **slug** names the process
and its generator, the **system** the colliding particles, **beams** the beam
energies in GeV (electron × hadron per nucleon), and the **cut** the
generator's own sub-sample. [Dataset names](./slugs) explains every part.

## Where the files are

On the JLab farm under `/work/eic3/users/romanov/sro-2026-12/`. Every stage
has its own directory, and inside it every dataset has the same path:

```
/work/eic3/users/romanov/sro-2026-12/<stage>/<slug>/<system>_<beams>/<cut>/
```

| Stage directory | What it holds | Files |
| --- | --- | --- |
| `dd4hep/` | Geant4 simulation of the collision alone | `edm4hep.root` |
| `dd4hep-tfb200ns/` | 200 ns frames: the collision plus background | `edm4hep.root` |
| `dd4hep-tfb2us/` | 2 µs frames: the collision plus background | `edm4hep.root` |
| `reco/` | EICrecon on the collision alone | `edm4eic.root` |
| `reco-tfb200ns/` | EICrecon on the 200 ns frames | `edm4eic.root` |
| `reco-tfb2us/` | EICrecon on the 2 µs frames | `edm4eic.root` |
| `csv-reco/` | eic2ai CSV of the collision alone | `csv.zip` |
| `csv-tfb200ns/` | eic2ai CSV of the 200 ns frames | `csv.zip` |
| `csv-tfb2us/` | eic2ai CSV of the 2 µs frames | `csv.zip` |

The CSV directories hold one zip per role and file:
`<file stem>.<role>.csv.zip`. The roles are `event_index`, `mc_particles`,
`mc_dis`, `trk_hits`, `cal_hits`, `calo_clusters`, `reco_particles` and
`reco_dis`; the 2 µs CSV has no `mc_particles` (37 million rows per 500-frame
file). Frame `i` of frame file `k` holds collision `i` of simulation file `k`.

## Software

| Item | Version |
| --- | --- |
| Image | `eicdev/eic-full:2026-12` (the image of [campaign 2026-12](/ai-epic-background/campaign_2026-12/)) |
| Geometry | `epic_craterlake_no_zdc_lyso_<beams>.xml`, gold beams `<beams>_Au197` |
| Generator inputs | the official afterburned files under `/cache/eic/EPIC/EVGEN` as they are: the newest generator version per process, the 9 GeV-electron sample where one exists, high-divergence optics where both exist |
| Simulation | `npsim`, particle handler `Geant4TVUserParticleHandler` |
| Frames | TimeframeBuilder; EIC bunch pattern with the abort gap; 18 GeV electrons fill every fourth crossing |
| Reconstruction | EICrecon of the image, with the per-event time limit switched off (`-Pjana:timeout=0`) |
| CSV | eic2ai, the 2026-12 build |

The pipeline config is `configs/config-sro-26-12.yaml` in the simulation pipeline.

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

## All datasets

State at 2026-12-08 12:25 ET. A dataset is complete when every stage of its three forms
has all its files. The background-only datasets (`bkg_empty`) have no
collision, so only frames, their reconstruction and their CSV.

### Background of 9x100 (56 datasets, 51 complete)

| Slug | System | Beams (GeV) | Cut | Collisions | Files per form | State |
| --- | --- | --- | --- | ---: | ---: | --- |
| [`bkg_empty`](./slugs#bkg-empty) | ep | 9x100 | `all` | frames only | 40 | complete |
| [`dis_beagle`](./slugs#dis-beagle) | eAu | 9x100 | `q2_1to10` | 6,750 | 27 | complete |
| [`dis_beagle`](./slugs#dis-beagle) | eAu | 9x100 | `q2_10to100` | 6,750 | 27 | complete |
| [`dis_beagle`](./slugs#dis-beagle) | eAu | 9x100 | `q2_100to10000` | 6,750 | 27 | complete |
| [`sidis_py6_lhapdf`](./slugs#sidis-py6-lhapdf) | eAu | 9x100 | `x_1e-4to1e-3` | 7,000 | 14 | complete |
| [`sidis_py6_lhapdf`](./slugs#sidis-py6-lhapdf) | eAu | 9x100 | `x_1e-3to1e-2` | 7,000 | 14 | complete |
| [`sidis_py6_lhapdf`](./slugs#sidis-py6-lhapdf) | eAu | 9x100 | `x_1e-2to1e-1` | 7,000 | 14 | complete |
| [`sidis_d0_beagle`](./slugs#sidis-d0-beagle) | eAu | 9x100 | `q2_1` | 20,000 | 80 | in production |
| [`sidis_ds_beagle`](./slugs#sidis-ds-beagle) | eAu | 9x100 | `q2_1` | 20,000 | 80 | in production |
| [`sidis_lamc_beagle`](./slugs#sidis-lamc-beagle) | eAu | 9x100 | `q2_1` | 20,000 | 80 | in production |
| [`diff_phi_sartre`](./slugs#diff-phi-sartre) | eAu | 9x100 | `q2_1to10` | 20,000 | 40 | complete |
| [`diff_rho_sartre`](./slugs#diff-rho-sartre) | eAu | 9x100 | `q2_1to10` | 20,000 | 40 | complete |
| [`diff_phi_beagle`](./slugs#diff-phi-beagle) | eAu | 9x100 | `q2_1to10000` | 20,000 | 80 | in production |
| [`dis_nc_py8`](./slugs#dis-nc-py8) | ep | 10x100 | `minq2_1` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./slugs#dis-nc-py8) | ep | 10x100 | `minq2_10` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./slugs#dis-nc-py8) | ep | 10x100 | `minq2_100` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./slugs#dis-nc-py8) | ep | 10x100 | `minq2_1000` | 5,000 | 10 | complete |
| [`dis_cc_py8`](./slugs#dis-cc-py8) | ep | 10x100 | `minq2_100` | 10,000 | 20 | complete |
| [`dis_cc_py8`](./slugs#dis-cc-py8) | ep | 10x100 | `minq2_1000` | 10,000 | 20 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | ep | 10x100 | `q2_0to1` | 4,000 | 8 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | ep | 10x100 | `q2_1to10` | 4,000 | 8 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | ep | 10x100 | `q2_10to100` | 4,000 | 8 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | ep | 10x100 | `q2_100to1000` | 4,000 | 8 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | ep | 10x100 | `q2_1000to100000` | 4,000 | 8 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | en | 10x100 | `q2_1to10` | 5,000 | 10 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | en | 10x100 | `q2_10to100` | 5,000 | 10 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | en | 10x100 | `q2_100to1000` | 5,000 | 10 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | en | 10x100 | `q2_1000to100000` | 5,000 | 10 | complete |
| [`sidis_py6ip6`](./slugs#sidis-py6ip6) | ep | 10x100 | `q2_1to10` | 5,000 | 10 | complete |
| [`sidis_py6ip6`](./slugs#sidis-py6ip6) | ep | 10x100 | `q2_10to100` | 5,000 | 10 | complete |
| [`sidis_py6ip6`](./slugs#sidis-py6ip6) | ep | 10x100 | `q2_100to1000` | 5,000 | 10 | complete |
| [`sidis_py6ip6`](./slugs#sidis-py6ip6) | ep | 10x100 | `q2_1000to100000` | 5,000 | 10 | complete |
| [`sidis_d0_py8`](./slugs#sidis-d0-py8) | ep | 10x100 | `q2_1` | 10,000 | 20 | complete |
| [`sidis_d0_py8`](./slugs#sidis-d0-py8) | ep | 10x100 | `q2_100` | 10,000 | 20 | complete |
| [`sidis_lamc_py8`](./slugs#sidis-lamc-py8) | ep | 10x100 | `q2_1to10000` | 20,000 | 80 | in production |
| [`ddis_rapgap`](./slugs#ddis-rapgap) | ep | 10x100 | `norad` | 20,000 | 40 | complete |
| [`demp_pip_dempgen`](./slugs#demp-pip-dempgen) | ep | 10x100 | `q2_3_10` | 7,000 | 14 | complete |
| [`demp_pip_dempgen`](./slugs#demp-pip-dempgen) | ep | 10x100 | `q2_10_20` | 7,000 | 14 | complete |
| [`demp_pip_dempgen`](./slugs#demp-pip-dempgen) | ep | 10x100 | `q2_20_35` | 7,000 | 14 | complete |
| [`demp_klam_dempgen`](./slugs#demp-klam-dempgen) | ep | 10x100 | `all` | 20,000 | 40 | complete |
| [`demp_ksig0_dempgen`](./slugs#demp-ksig0-dempgen) | ep | 10x100 | `all` | 20,000 | 40 | complete |
| [`dvcs_legacy`](./slugs#dvcs-legacy) | ep | 10x100 | `all` | 20,000 | 40 | complete |
| [`dvcs_epic116`](./slugs#dvcs-epic116) | ep | 10x100 | `q2_1_100_minus` | 10,000 | 20 | complete |
| [`dvcs_epic116`](./slugs#dvcs-epic116) | ep | 10x100 | `q2_1_100_plus` | 10,000 | 20 | complete |
| [`dvcs_epic`](./slugs#dvcs-epic) | eD | 10x100 | `all` | 20,000 | 40 | complete |
| [`dvmp_lager_legacy`](./slugs#dvmp-lager-legacy) | ep | 10x100 | `electron` | 10,000 | 20 | complete |
| [`dvmp_lager_legacy`](./slugs#dvmp-lager-legacy) | ep | 10x100 | `muon` | 10,000 | 20 | complete |
| [`dvmp_pi0_epic`](./slugs#dvmp-pi0-epic) | ep | 10x100 | `all` | 20,000 | 40 | complete |
| [`tcs_bh_tcsgen`](./slugs#tcs-bh-tcsgen) | ep | 10x100 | `hel_minus` | 10,000 | 20 | complete |
| [`tcs_bh_tcsgen`](./slugs#tcs-bh-tcsgen) | ep | 10x100 | `hel_plus` | 10,000 | 20 | complete |
| [`diff_jpsi_lager`](./slugs#diff-jpsi-lager) | ep | 10x100 | `all` | 20,000 | 40 | complete |
| [`excl_rho_slight`](./slugs#excl-rho-slight) | ep | 10x100 | `q2_0to1` | 20,000 | 40 | complete |
| [`uch_rho_slight`](./slugs#uch-rho-slight) | ep | 10x100 | `q2_0to10` | 20,000 | 40 | complete |
| [`spectro_psi2s`](./slugs#spectro-psi2s) | ep | 10x100 | `all` | 20,000 | 40 | complete |
| [`spectro_x`](./slugs#spectro-x) | ep | 10x100 | `all` | 20,000 | 40 | complete |
| [`spectro_y`](./slugs#spectro-y) | ep | 10x100 | `all` | 20,000 | 40 | complete |
### Background of 9x130 (50 datasets, 49 complete)

| Slug | System | Beams (GeV) | Cut | Collisions | Files per form | State |
| --- | --- | --- | --- | ---: | ---: | --- |
| [`bkg_empty`](./slugs#bkg-empty) | ep | 9x130 | `all` | frames only | 40 | complete |
| [`dis_nc_py8`](./slugs#dis-nc-py8) | ep | 9x130 | `q2_1to10` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./slugs#dis-nc-py8) | ep | 9x130 | `q2_10to100` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./slugs#dis-nc-py8) | ep | 9x130 | `q2_100to1000` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./slugs#dis-nc-py8) | ep | 9x130 | `q2_1000toINF` | 5,000 | 10 | complete |
| [`dis_nc_py6`](./slugs#dis-nc-py6) | ep | 10x130 | `q2_1to10` | 5,000 | 10 | complete |
| [`dis_nc_py6`](./slugs#dis-nc-py6) | ep | 10x130 | `q2_10to100` | 5,000 | 10 | complete |
| [`dis_nc_py6`](./slugs#dis-nc-py6) | ep | 10x130 | `q2_100to1000` | 5,000 | 10 | complete |
| [`dis_nc_py6`](./slugs#dis-nc-py6) | ep | 10x130 | `q2_1000to10000` | 5,000 | 10 | complete |
| [`dis_beagle`](./slugs#dis-beagle) | eH2 | 9x130 | `en_q2_1to1000` | 10,000 | 20 | complete |
| [`dis_beagle`](./slugs#dis-beagle) | eH2 | 9x130 | `ep_q2_1to1000` | 10,000 | 20 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | ep | 9x130 | `q2_0to1` | 4,000 | 8 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | ep | 9x130 | `q2_1to10` | 4,000 | 8 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | ep | 9x130 | `q2_10to100` | 4,000 | 8 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | ep | 9x130 | `q2_100to1000` | 4,000 | 8 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | ep | 9x130 | `q2_1000to100000` | 4,000 | 8 | complete |
| [`sidis_py6_lhapdf`](./slugs#sidis-py6-lhapdf) | ep | 9x130 | `x_1e-4to1e-3` | 7,000 | 14 | complete |
| [`sidis_py6_lhapdf`](./slugs#sidis-py6-lhapdf) | ep | 9x130 | `x_1e-3to1e-2` | 7,000 | 14 | complete |
| [`sidis_py6_lhapdf`](./slugs#sidis-py6-lhapdf) | ep | 9x130 | `x_1e-2to1e-1` | 7,000 | 14 | complete |
| [`sidis_d0_py8`](./slugs#sidis-d0-py8) | ep | 9x130 | `q2_1` | 20,000 | 40 | in production |
| [`ddis_rapgap`](./slugs#ddis-rapgap) | ep | 9x130 | `norad_q2_5to1e8` | 10,000 | 20 | complete |
| [`ddis_rapgap`](./slugs#ddis-rapgap) | ep | 9x130 | `ewrad_q2_5to1e8` | 10,000 | 20 | complete |
| [`demp_pip_dempgen`](./slugs#demp-pip-dempgen) | ep | 9x130 | `q2_3_10` | 7,000 | 14 | complete |
| [`demp_pip_dempgen`](./slugs#demp-pip-dempgen) | ep | 9x130 | `q2_10_20` | 7,000 | 14 | complete |
| [`demp_pip_dempgen`](./slugs#demp-pip-dempgen) | ep | 9x130 | `q2_20_35` | 7,000 | 14 | complete |
| [`demp_klam_dempgen`](./slugs#demp-klam-dempgen) | ep | 10x130 | `q2_3_10` | 7,000 | 14 | complete |
| [`demp_klam_dempgen`](./slugs#demp-klam-dempgen) | ep | 10x130 | `q2_10_20` | 7,000 | 14 | complete |
| [`demp_klam_dempgen`](./slugs#demp-klam-dempgen) | ep | 10x130 | `q2_20_35` | 7,000 | 14 | complete |
| [`dvcs_epic118_dvcs`](./slugs#dvcs-epic118-dvcs) | ep | 9x130 | `q2_1_100_emhLm` | 10,000 | 20 | complete |
| [`dvcs_epic118_dvcs`](./slugs#dvcs-epic118-dvcs) | ep | 9x130 | `q2_1_100_emhTm` | 10,000 | 20 | complete |
| [`dvcs_epic118_bh`](./slugs#dvcs-epic118-bh) | ep | 9x130 | `q2_1_100_emhLm` | 10,000 | 20 | complete |
| [`dvcs_epic118_bh`](./slugs#dvcs-epic118-bh) | ep | 9x130 | `q2_1_100_emhTm` | 10,000 | 20 | complete |
| [`dvcs_epic118_int`](./slugs#dvcs-epic118-int) | ep | 9x130 | `q2_1_100_emhLm` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./slugs#dvcs-epic118-int) | ep | 9x130 | `q2_1_100_emhLp` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./slugs#dvcs-epic118-int) | ep | 9x130 | `q2_1_100_emhTm` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./slugs#dvcs-epic118-int) | ep | 9x130 | `q2_1_100_emhTp` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./slugs#dvcs-epic118-int) | ep | 9x130 | `q2_1_100_ephLm` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./slugs#dvcs-epic118-int) | ep | 9x130 | `q2_1_100_ephLp` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./slugs#dvcs-epic118-int) | ep | 9x130 | `q2_1_100_ephTm` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./slugs#dvcs-epic118-int) | ep | 9x130 | `q2_1_100_ephTp` | 2,500 | 5 | complete |
| [`dvcs_epic116`](./slugs#dvcs-epic116) | ep | 10x130 | `q2_1_100_minus` | 10,000 | 20 | complete |
| [`dvcs_epic116`](./slugs#dvcs-epic116) | ep | 10x130 | `q2_1_100_plus` | 10,000 | 20 | complete |
| [`ddvcs_epic`](./slugs#ddvcs-epic) | ep | 10x130 | `q2_0_10_hminus` | 10,000 | 20 | complete |
| [`ddvcs_epic`](./slugs#ddvcs-epic) | ep | 10x130 | `q2_0_10_hplus` | 10,000 | 20 | complete |
| [`dvmp_pi0_epic`](./slugs#dvmp-pi0-epic) | ep | 9x130 | `q2_1_1000` | 20,000 | 40 | complete |
| [`dvmp_jpsi_mumu_lager`](./slugs#dvmp-jpsi-mumu-lager) | ep | 9x130 | `q2_1to50` | 20,000 | 40 | complete |
| [`diff_jpsi_lager`](./slugs#diff-jpsi-lager) | ep | 9x130 | `all` | 20,000 | 40 | complete |
| [`photo_upsilon1s_estarlight`](./slugs#photo-upsilon1s-estarlight) | ep | 9x130 | `q2_0to0p01` | 20,000 | 40 | complete |
| [`photo_upsilon2s_estarlight`](./slugs#photo-upsilon2s-estarlight) | ep | 9x130 | `q2_0to0p01` | 20,000 | 40 | complete |
| [`photo_upsilon3s_estarlight`](./slugs#photo-upsilon3s-estarlight) | ep | 9x130 | `q2_0to0p01` | 20,000 | 40 | complete |
### Background of 9x275 (49 datasets, 45 complete)

| Slug | System | Beams (GeV) | Cut | Collisions | Files per form | State |
| --- | --- | --- | --- | ---: | ---: | --- |
| [`bkg_empty`](./slugs#bkg-empty) | ep | 9x275 | `all` | frames only | 40 | complete |
| [`dis_nc_py8`](./slugs#dis-nc-py8) | ep | 9x275 | `q2_1to10` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./slugs#dis-nc-py8) | ep | 9x275 | `q2_10to100` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./slugs#dis-nc-py8) | ep | 9x275 | `q2_100to1000` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./slugs#dis-nc-py8) | ep | 9x275 | `q2_1000toINF` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./slugs#dis-nc-py8) | ep | 10x275 | `minq2_1` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./slugs#dis-nc-py8) | ep | 10x275 | `minq2_10` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./slugs#dis-nc-py8) | ep | 10x275 | `minq2_100` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./slugs#dis-nc-py8) | ep | 10x275 | `minq2_1000` | 5,000 | 10 | complete |
| [`dis_cc_py8`](./slugs#dis-cc-py8) | ep | 10x275 | `minq2_100` | 10,000 | 20 | complete |
| [`dis_cc_py8`](./slugs#dis-cc-py8) | ep | 10x275 | `minq2_1000` | 10,000 | 20 | complete |
| [`dis_cc_djangoh_rad`](./slugs#dis-cc-djangoh-rad) | ep | 9x275 | `pminus_q2_100to1000` | 3,500 | 7 | complete |
| [`dis_cc_djangoh_rad`](./slugs#dis-cc-djangoh-rad) | ep | 9x275 | `pminus_q2_1000to3000` | 3,500 | 7 | complete |
| [`dis_cc_djangoh_rad`](./slugs#dis-cc-djangoh-rad) | ep | 9x275 | `pminus_q2_3000to9000` | 3,500 | 7 | complete |
| [`dis_cc_djangoh_rad`](./slugs#dis-cc-djangoh-rad) | ep | 9x275 | `pplus_q2_100to1000` | 3,500 | 7 | complete |
| [`dis_cc_djangoh_rad`](./slugs#dis-cc-djangoh-rad) | ep | 9x275 | `pplus_q2_1000to3000` | 3,500 | 7 | complete |
| [`dis_cc_djangoh_rad`](./slugs#dis-cc-djangoh-rad) | ep | 9x275 | `pplus_q2_3000to9000` | 3,500 | 7 | complete |
| [`dis_nc_py8_eeemcal`](./slugs#dis-nc-py8-eeemcal) | ep | 9x275 | `q2_1toINF` | 20,000 | 40 | in production |
| [`sidis_py6`](./slugs#sidis-py6) | ep | 9x275 | `q2_0to1` | 4,000 | 8 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | ep | 9x275 | `q2_1to10` | 4,000 | 8 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | ep | 9x275 | `q2_10to100` | 4,000 | 8 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | ep | 9x275 | `q2_100to1000` | 4,000 | 8 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | ep | 9x275 | `q2_1000to100000` | 4,000 | 8 | complete |
| [`sidis_d0_py8`](./slugs#sidis-d0-py8) | ep | 9x275 | `q2_1` | 20,000 | 40 | in production |
| [`sidis_ds_py8`](./slugs#sidis-ds-py8) | ep | 9x275 | `q2_1` | 20,000 | 40 | in production |
| [`sidis_lamc_py8`](./slugs#sidis-lamc-py8) | ep | 9x275 | `q2_1` | 20,000 | 40 | in production |
| [`ddis_rapgap`](./slugs#ddis-rapgap) | ep | 9x275 | `norad_q2_5to1e8` | 10,000 | 20 | complete |
| [`ddis_rapgap`](./slugs#ddis-rapgap) | ep | 9x275 | `ewrad_q2_5to1e8` | 10,000 | 20 | complete |
| [`demp_pip_dempgen`](./slugs#demp-pip-dempgen) | ep | 9x275 | `q2_3_10` | 7,000 | 14 | complete |
| [`demp_pip_dempgen`](./slugs#demp-pip-dempgen) | ep | 9x275 | `q2_10_20` | 7,000 | 14 | complete |
| [`demp_pip_dempgen`](./slugs#demp-pip-dempgen) | ep | 9x275 | `q2_20_35` | 7,000 | 14 | complete |
| [`dvcs_epic118_dvcs`](./slugs#dvcs-epic118-dvcs) | ep | 9x275 | `q2_1_100_emhLm` | 10,000 | 20 | complete |
| [`dvcs_epic118_dvcs`](./slugs#dvcs-epic118-dvcs) | ep | 9x275 | `q2_1_100_emhTm` | 10,000 | 20 | complete |
| [`dvcs_epic118_bh`](./slugs#dvcs-epic118-bh) | ep | 9x275 | `q2_1_100_emhLm` | 10,000 | 20 | complete |
| [`dvcs_epic118_bh`](./slugs#dvcs-epic118-bh) | ep | 9x275 | `q2_1_100_emhTm` | 10,000 | 20 | complete |
| [`dvcs_epic118_int`](./slugs#dvcs-epic118-int) | ep | 9x275 | `q2_1_100_emhLm` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./slugs#dvcs-epic118-int) | ep | 9x275 | `q2_1_100_emhLp` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./slugs#dvcs-epic118-int) | ep | 9x275 | `q2_1_100_emhTm` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./slugs#dvcs-epic118-int) | ep | 9x275 | `q2_1_100_emhTp` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./slugs#dvcs-epic118-int) | ep | 9x275 | `q2_1_100_ephLm` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./slugs#dvcs-epic118-int) | ep | 9x275 | `q2_1_100_ephLp` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./slugs#dvcs-epic118-int) | ep | 9x275 | `q2_1_100_ephTm` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./slugs#dvcs-epic118-int) | ep | 9x275 | `q2_1_100_ephTp` | 2,500 | 5 | complete |
| [`dvmp_pi0_epic`](./slugs#dvmp-pi0-epic) | ep | 9x275 | `q2_1_1000` | 20,000 | 40 | complete |
| [`dvmp_jpsi_mumu_lager`](./slugs#dvmp-jpsi-mumu-lager) | ep | 9x275 | `q2_1to50` | 20,000 | 40 | complete |
| [`diff_jpsi_lager`](./slugs#diff-jpsi-lager) | ep | 9x275 | `all` | 20,000 | 40 | complete |
| [`photo_upsilon1s_estarlight`](./slugs#photo-upsilon1s-estarlight) | ep | 9x275 | `q2_0to0p01` | 20,000 | 40 | complete |
| [`photo_upsilon2s_estarlight`](./slugs#photo-upsilon2s-estarlight) | ep | 9x275 | `q2_0to0p01` | 20,000 | 40 | complete |
| [`photo_upsilon3s_estarlight`](./slugs#photo-upsilon3s-estarlight) | ep | 9x275 | `q2_0to0p01` | 20,000 | 40 | complete |
### Background of 18x275 (63 datasets, 60 complete)

| Slug | System | Beams (GeV) | Cut | Collisions | Files per form | State |
| --- | --- | --- | --- | ---: | ---: | --- |
| [`bkg_empty`](./slugs#bkg-empty) | ep | 18x275 | `all` | frames only | 40 | complete |
| [`dis_nc_py8`](./slugs#dis-nc-py8) | ep | 18x275 | `q2_1to10` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./slugs#dis-nc-py8) | ep | 18x275 | `q2_10to100` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./slugs#dis-nc-py8) | ep | 18x275 | `q2_100to1000` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./slugs#dis-nc-py8) | ep | 18x275 | `q2_1000toINF` | 5,000 | 10 | complete |
| [`dis_nc_djangoh`](./slugs#dis-nc-djangoh) | ep | 18x275 | `norad_q2_1to10` | 2,500 | 5 | complete |
| [`dis_nc_djangoh`](./slugs#dis-nc-djangoh) | ep | 18x275 | `norad_q2_10to100` | 2,500 | 5 | complete |
| [`dis_nc_djangoh`](./slugs#dis-nc-djangoh) | ep | 18x275 | `norad_q2_100to1000` | 2,500 | 5 | complete |
| [`dis_nc_djangoh`](./slugs#dis-nc-djangoh) | ep | 18x275 | `norad_q2_1000to10000` | 2,500 | 5 | complete |
| [`dis_nc_djangoh`](./slugs#dis-nc-djangoh) | ep | 18x275 | `rad_q2_1to10` | 2,500 | 5 | complete |
| [`dis_nc_djangoh`](./slugs#dis-nc-djangoh) | ep | 18x275 | `rad_q2_10to100` | 2,500 | 5 | complete |
| [`dis_nc_djangoh`](./slugs#dis-nc-djangoh) | ep | 18x275 | `rad_q2_100to1000` | 2,500 | 5 | complete |
| [`dis_nc_djangoh`](./slugs#dis-nc-djangoh) | ep | 18x275 | `rad_q2_1000to10000` | 2,500 | 5 | complete |
| [`dis_cc_py8`](./slugs#dis-cc-py8) | ep | 18x275 | `minq2_100` | 10,000 | 20 | complete |
| [`dis_cc_py8`](./slugs#dis-cc-py8) | ep | 18x275 | `minq2_1000` | 10,000 | 20 | complete |
| [`dis_cc_djangoh_rad`](./slugs#dis-cc-djangoh-rad) | ep | 18x275 | `pminus_q2_100to1000` | 3,500 | 7 | complete |
| [`dis_cc_djangoh_rad`](./slugs#dis-cc-djangoh-rad) | ep | 18x275 | `pminus_q2_1000to10000` | 3,500 | 7 | complete |
| [`dis_cc_djangoh_rad`](./slugs#dis-cc-djangoh-rad) | ep | 18x275 | `pminus_q2_10000to100000` | 3,500 | 7 | complete |
| [`dis_cc_djangoh_rad`](./slugs#dis-cc-djangoh-rad) | ep | 18x275 | `pplus_q2_100to1000` | 3,500 | 7 | complete |
| [`dis_cc_djangoh_rad`](./slugs#dis-cc-djangoh-rad) | ep | 18x275 | `pplus_q2_1000to10000` | 3,500 | 7 | complete |
| [`dis_cc_djangoh_rad`](./slugs#dis-cc-djangoh-rad) | ep | 18x275 | `pplus_q2_10000to100000` | 3,500 | 7 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | ep | 18x275 | `q2_0to1` | 4,000 | 8 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | ep | 18x275 | `q2_1to10` | 4,000 | 8 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | ep | 18x275 | `q2_10to100` | 4,000 | 8 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | ep | 18x275 | `q2_100to1000` | 4,000 | 8 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | ep | 18x275 | `q2_1000to100000` | 4,000 | 8 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | en | 18x275 | `q2_1to10` | 5,000 | 10 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | en | 18x275 | `q2_10to100` | 5,000 | 10 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | en | 18x275 | `q2_100to1000` | 5,000 | 10 | complete |
| [`sidis_py6`](./slugs#sidis-py6) | en | 18x275 | `q2_1000to100000` | 5,000 | 10 | complete |
| [`sidis_py6ip6`](./slugs#sidis-py6ip6) | ep | 18x275 | `q2_0to1` | 4,000 | 8 | complete |
| [`sidis_py6ip6`](./slugs#sidis-py6ip6) | ep | 18x275 | `q2_1to10` | 4,000 | 8 | complete |
| [`sidis_py6ip6`](./slugs#sidis-py6ip6) | ep | 18x275 | `q2_10to100` | 4,000 | 8 | complete |
| [`sidis_py6ip6`](./slugs#sidis-py6ip6) | ep | 18x275 | `q2_100to1000` | 4,000 | 8 | complete |
| [`sidis_py6ip6`](./slugs#sidis-py6ip6) | ep | 18x275 | `q2_1000to100000` | 4,000 | 8 | complete |
| [`sidis_d0_py8`](./slugs#sidis-d0-py8) | ep | 18x275 | `all` | 20,000 | 40 | in production |
| [`sidis_lam_py8`](./slugs#sidis-lam-py8) | ep | 18x275 | `all` | 20,000 | 40 | in production |
| [`sidis_dijet_py6`](./slugs#sidis-dijet-py6) | ep | 18x275 | `pgf_q2_1to20000` | 20,000 | 40 | in production |
| [`demp_pip_dempgen`](./slugs#demp-pip-dempgen) | ep | 18x275 | `q2_10_20` | 7,000 | 14 | complete |
| [`demp_pip_dempgen`](./slugs#demp-pip-dempgen) | ep | 18x275 | `q2_20_35` | 7,000 | 14 | complete |
| [`demp_klam_dempgen`](./slugs#demp-klam-dempgen) | ep | 18x275 | `all` | 20,000 | 40 | complete |
| [`demp_ksig0_dempgen`](./slugs#demp-ksig0-dempgen) | ep | 18x275 | `all` | 20,000 | 40 | complete |
| [`msf_klam`](./slugs#msf-klam) | ep | 18x275 | `all` | 20,000 | 40 | complete |
| [`dvcs_legacy`](./slugs#dvcs-legacy) | ep | 18x275 | `all` | 20,000 | 40 | complete |
| [`dvcs_epic116`](./slugs#dvcs-epic116) | ep | 18x275 | `q2_1_100_minus` | 10,000 | 20 | complete |
| [`dvcs_epic116`](./slugs#dvcs-epic116) | ep | 18x275 | `q2_1_100_plus` | 10,000 | 20 | complete |
| [`ddvcs_epic`](./slugs#ddvcs-epic) | ep | 18x275 | `q2_0_10_hminus` | 10,000 | 20 | complete |
| [`ddvcs_epic`](./slugs#ddvcs-epic) | ep | 18x275 | `q2_0_10_hplus` | 10,000 | 20 | complete |
| [`dvmp_pi0_epic`](./slugs#dvmp-pi0-epic) | ep | 18x275 | `q2_1_1000` | 20,000 | 40 | complete |
| [`dvmp_jpsi_mumu_lager`](./slugs#dvmp-jpsi-mumu-lager) | ep | 18x275 | `q2_1to50` | 20,000 | 40 | complete |
| [`dvmp_lager_legacy`](./slugs#dvmp-lager-legacy) | ep | 18x275 | `electron` | 10,000 | 20 | complete |
| [`dvmp_lager_legacy`](./slugs#dvmp-lager-legacy) | ep | 18x275 | `muon` | 10,000 | 20 | complete |
| [`diff_jpsi_lager`](./slugs#diff-jpsi-lager) | ep | 18x275 | `all` | 20,000 | 40 | complete |
| [`photo_jpsi_estarlight`](./slugs#photo-jpsi-estarlight) | ep | 18x275 | `edecay` | 10,000 | 20 | complete |
| [`photo_jpsi_estarlight`](./slugs#photo-jpsi-estarlight) | ep | 18x275 | `mudecay` | 10,000 | 20 | complete |
| [`photo_upsilon1s_estarlight`](./slugs#photo-upsilon1s-estarlight) | ep | 18x275 | `all` | 10,000 | 20 | complete |
| [`photo_upsilon2s_estarlight`](./slugs#photo-upsilon2s-estarlight) | ep | 18x275 | `all` | 10,000 | 20 | complete |
| [`photo_upsilon3s_estarlight`](./slugs#photo-upsilon3s-estarlight) | ep | 18x275 | `all` | 5,000 | 10 | complete |
| [`excl_omega_slight`](./slugs#excl-omega-slight) | ep | 18x275 | `q2_0to1` | 10,000 | 20 | complete |
| [`excl_omega_slight`](./slugs#excl-omega-slight) | ep | 18x275 | `q2_1to5` | 10,000 | 20 | complete |
| [`tcs_bh_tcsgen`](./slugs#tcs-bh-tcsgen) | ep | 18x275 | `hel_minus` | 10,000 | 20 | complete |
| [`tcs_bh_tcsgen`](./slugs#tcs-bh-tcsgen) | ep | 18x275 | `hel_plus` | 10,000 | 20 | complete |
| [`uch_pi0_slight`](./slugs#uch-pi0-slight) | ep | 18x275 | `q2_0to10` | 20,000 | 40 | complete |
