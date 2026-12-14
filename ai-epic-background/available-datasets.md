# Available Datasets

Datasets produced by the SRO AI group on the JLab farm for machine learning on the
ePIC streaming readout. They are not on Rucio. The official ePIC productions on
Rucio are listed on [ePIC Official](/ai-epic-background/data). How each campaign
was produced is on its campaign page.

## SRO 26-12: one dataset per physics process

Every physics process of the ePIC generator catalogue with afterburned
(crossing-angle) generator files, simulated once per beam energy, each in three
forms:

- **collision alone**: each generated collision through Geant4 and EICrecon;
- **200 ns frames**: the same collision with machine background over 20 bunch
  crossings (203 ns), the collision in crossing 1;
- **2 µs frames**: the same collision with machine background over 2 µs, the
  collision on a random filled crossing.

How it was produced, the software and the known limits are on the
[campaign page](/ai-epic-background/campaign_sro_2026-12/).

### Contents

| | |
| --- | --- |
| Datasets | 218 (50 process names, 218 complete at 2026-12-09 17:48 ET) |
| Collisions | 2,027,250 in 4,295 files per form; 500 collisions or frames per file (250 for the BeAGLE gold samples) |
| Collisions per dataset | 20,000 per (process, collision system, beam energy), divided over the generator's sub-samples and rounded up to whole files; fewer where the generator files hold fewer |
| Forms | collision alone, 200 ns frames, 2 µs frames |
| Size on the farm | 39.8 TB (measured 2026-12-09): 2.54 TB simulation, 13.1 TB frames, 14.0 TB reconstruction, 10.2 TB CSV (zip) |
| Beam energies | 9x100, 9x130, 9x275 and 18x275 background; 10 GeV-electron samples (10x100, 10x130, 10x275) use their own geometry and the 9 GeV background of the same hadron energy |

### Dataset names

A dataset is named `<slug>.<system>_<beams>.<cut>`, for example
`dis_nc_py8.ep_10x100.minq2_10`: neutral-current DIS from Pythia 8,
electron-proton at 10×100 GeV, Q² above 10 GeV². The **slug** names the process
and its generator, the **system** the colliding particles, **beams** the beam
energies in GeV (electron × hadron per nucleon), and the **cut** the
generator's own sub-sample. [Dataset names](./campaign_sro_2026-12/slugs) explains every part.

### Where the files are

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

### All datasets

State at 2026-12-09 17:48 ET. A dataset is complete when every stage of its three forms
has all its files. The background-only datasets (`bkg_empty`) have no
collision, so only frames, their reconstruction and their CSV.

#### Background of 9x100 (56 datasets, 56 complete)

| Slug | System | Beams (GeV) | Cut | Collisions | Files per form | State |
| --- | --- | --- | --- | ---: | ---: | --- |
| [`bkg_empty`](./campaign_sro_2026-12/slugs#bkg-empty) | ep | 9x100 | `all` | frames only | 40 | complete |
| [`dis_beagle`](./campaign_sro_2026-12/slugs#dis-beagle) | eAu | 9x100 | `q2_1to10` | 6,750 | 27 | complete |
| [`dis_beagle`](./campaign_sro_2026-12/slugs#dis-beagle) | eAu | 9x100 | `q2_10to100` | 6,750 | 27 | complete |
| [`dis_beagle`](./campaign_sro_2026-12/slugs#dis-beagle) | eAu | 9x100 | `q2_100to10000` | 6,750 | 27 | complete |
| [`sidis_py6_lhapdf`](./campaign_sro_2026-12/slugs#sidis-py6-lhapdf) | eAu | 9x100 | `x_1e-4to1e-3` | 7,000 | 14 | complete |
| [`sidis_py6_lhapdf`](./campaign_sro_2026-12/slugs#sidis-py6-lhapdf) | eAu | 9x100 | `x_1e-3to1e-2` | 7,000 | 14 | complete |
| [`sidis_py6_lhapdf`](./campaign_sro_2026-12/slugs#sidis-py6-lhapdf) | eAu | 9x100 | `x_1e-2to1e-1` | 7,000 | 14 | complete |
| [`sidis_d0_beagle`](./campaign_sro_2026-12/slugs#sidis-d0-beagle) | eAu | 9x100 | `q2_1` | 20,000 | 80 | complete |
| [`sidis_ds_beagle`](./campaign_sro_2026-12/slugs#sidis-ds-beagle) | eAu | 9x100 | `q2_1` | 20,000 | 80 | complete |
| [`sidis_lamc_beagle`](./campaign_sro_2026-12/slugs#sidis-lamc-beagle) | eAu | 9x100 | `q2_1` | 20,000 | 80 | complete |
| [`diff_phi_sartre`](./campaign_sro_2026-12/slugs#diff-phi-sartre) | eAu | 9x100 | `q2_1to10` | 20,000 | 40 | complete |
| [`diff_rho_sartre`](./campaign_sro_2026-12/slugs#diff-rho-sartre) | eAu | 9x100 | `q2_1to10` | 20,000 | 40 | complete |
| [`diff_phi_beagle`](./campaign_sro_2026-12/slugs#diff-phi-beagle) | eAu | 9x100 | `q2_1to10000` | 20,000 | 80 | complete |
| [`dis_nc_py8`](./campaign_sro_2026-12/slugs#dis-nc-py8) | ep | 10x100 | `minq2_1` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./campaign_sro_2026-12/slugs#dis-nc-py8) | ep | 10x100 | `minq2_10` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./campaign_sro_2026-12/slugs#dis-nc-py8) | ep | 10x100 | `minq2_100` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./campaign_sro_2026-12/slugs#dis-nc-py8) | ep | 10x100 | `minq2_1000` | 5,000 | 10 | complete |
| [`dis_cc_py8`](./campaign_sro_2026-12/slugs#dis-cc-py8) | ep | 10x100 | `minq2_100` | 10,000 | 20 | complete |
| [`dis_cc_py8`](./campaign_sro_2026-12/slugs#dis-cc-py8) | ep | 10x100 | `minq2_1000` | 10,000 | 20 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | ep | 10x100 | `q2_0to1` | 4,000 | 8 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | ep | 10x100 | `q2_1to10` | 4,000 | 8 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | ep | 10x100 | `q2_10to100` | 4,000 | 8 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | ep | 10x100 | `q2_100to1000` | 4,000 | 8 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | ep | 10x100 | `q2_1000to100000` | 4,000 | 8 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | en | 10x100 | `q2_1to10` | 5,000 | 10 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | en | 10x100 | `q2_10to100` | 5,000 | 10 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | en | 10x100 | `q2_100to1000` | 5,000 | 10 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | en | 10x100 | `q2_1000to100000` | 5,000 | 10 | complete |
| [`sidis_py6ip6`](./campaign_sro_2026-12/slugs#sidis-py6ip6) | ep | 10x100 | `q2_1to10` | 5,000 | 10 | complete |
| [`sidis_py6ip6`](./campaign_sro_2026-12/slugs#sidis-py6ip6) | ep | 10x100 | `q2_10to100` | 5,000 | 10 | complete |
| [`sidis_py6ip6`](./campaign_sro_2026-12/slugs#sidis-py6ip6) | ep | 10x100 | `q2_100to1000` | 5,000 | 10 | complete |
| [`sidis_py6ip6`](./campaign_sro_2026-12/slugs#sidis-py6ip6) | ep | 10x100 | `q2_1000to100000` | 5,000 | 10 | complete |
| [`sidis_d0_py8`](./campaign_sro_2026-12/slugs#sidis-d0-py8) | ep | 10x100 | `q2_1` | 10,000 | 20 | complete |
| [`sidis_d0_py8`](./campaign_sro_2026-12/slugs#sidis-d0-py8) | ep | 10x100 | `q2_100` | 10,000 | 20 | complete |
| [`sidis_lamc_py8`](./campaign_sro_2026-12/slugs#sidis-lamc-py8) | ep | 10x100 | `q2_1to10000` | 20,000 | 80 | complete |
| [`ddis_rapgap`](./campaign_sro_2026-12/slugs#ddis-rapgap) | ep | 10x100 | `norad` | 20,000 | 40 | complete |
| [`demp_pip_dempgen`](./campaign_sro_2026-12/slugs#demp-pip-dempgen) | ep | 10x100 | `q2_3_10` | 7,000 | 14 | complete |
| [`demp_pip_dempgen`](./campaign_sro_2026-12/slugs#demp-pip-dempgen) | ep | 10x100 | `q2_10_20` | 7,000 | 14 | complete |
| [`demp_pip_dempgen`](./campaign_sro_2026-12/slugs#demp-pip-dempgen) | ep | 10x100 | `q2_20_35` | 7,000 | 14 | complete |
| [`demp_klam_dempgen`](./campaign_sro_2026-12/slugs#demp-klam-dempgen) | ep | 10x100 | `all` | 20,000 | 40 | complete |
| [`demp_ksig0_dempgen`](./campaign_sro_2026-12/slugs#demp-ksig0-dempgen) | ep | 10x100 | `all` | 20,000 | 40 | complete |
| [`dvcs_legacy`](./campaign_sro_2026-12/slugs#dvcs-legacy) | ep | 10x100 | `all` | 20,000 | 40 | complete |
| [`dvcs_epic116`](./campaign_sro_2026-12/slugs#dvcs-epic116) | ep | 10x100 | `q2_1_100_minus` | 10,000 | 20 | complete |
| [`dvcs_epic116`](./campaign_sro_2026-12/slugs#dvcs-epic116) | ep | 10x100 | `q2_1_100_plus` | 10,000 | 20 | complete |
| [`dvcs_epic`](./campaign_sro_2026-12/slugs#dvcs-epic) | eD | 10x100 | `all` | 20,000 | 40 | complete |
| [`dvmp_lager_legacy`](./campaign_sro_2026-12/slugs#dvmp-lager-legacy) | ep | 10x100 | `electron` | 10,000 | 20 | complete |
| [`dvmp_lager_legacy`](./campaign_sro_2026-12/slugs#dvmp-lager-legacy) | ep | 10x100 | `muon` | 10,000 | 20 | complete |
| [`dvmp_pi0_epic`](./campaign_sro_2026-12/slugs#dvmp-pi0-epic) | ep | 10x100 | `all` | 20,000 | 40 | complete |
| [`tcs_bh_tcsgen`](./campaign_sro_2026-12/slugs#tcs-bh-tcsgen) | ep | 10x100 | `hel_minus` | 10,000 | 20 | complete |
| [`tcs_bh_tcsgen`](./campaign_sro_2026-12/slugs#tcs-bh-tcsgen) | ep | 10x100 | `hel_plus` | 10,000 | 20 | complete |
| [`diff_jpsi_lager`](./campaign_sro_2026-12/slugs#diff-jpsi-lager) | ep | 10x100 | `all` | 20,000 | 40 | complete |
| [`excl_rho_slight`](./campaign_sro_2026-12/slugs#excl-rho-slight) | ep | 10x100 | `q2_0to1` | 20,000 | 40 | complete |
| [`uch_rho_slight`](./campaign_sro_2026-12/slugs#uch-rho-slight) | ep | 10x100 | `q2_0to10` | 20,000 | 40 | complete |
| [`spectro_psi2s`](./campaign_sro_2026-12/slugs#spectro-psi2s) | ep | 10x100 | `all` | 20,000 | 40 | complete |
| [`spectro_x`](./campaign_sro_2026-12/slugs#spectro-x) | ep | 10x100 | `all` | 20,000 | 40 | complete |
| [`spectro_y`](./campaign_sro_2026-12/slugs#spectro-y) | ep | 10x100 | `all` | 20,000 | 40 | complete |
#### Background of 9x130 (50 datasets, 50 complete)

| Slug | System | Beams (GeV) | Cut | Collisions | Files per form | State |
| --- | --- | --- | --- | ---: | ---: | --- |
| [`bkg_empty`](./campaign_sro_2026-12/slugs#bkg-empty) | ep | 9x130 | `all` | frames only | 40 | complete |
| [`dis_nc_py8`](./campaign_sro_2026-12/slugs#dis-nc-py8) | ep | 9x130 | `q2_1to10` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./campaign_sro_2026-12/slugs#dis-nc-py8) | ep | 9x130 | `q2_10to100` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./campaign_sro_2026-12/slugs#dis-nc-py8) | ep | 9x130 | `q2_100to1000` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./campaign_sro_2026-12/slugs#dis-nc-py8) | ep | 9x130 | `q2_1000toINF` | 5,000 | 10 | complete |
| [`dis_nc_py6`](./campaign_sro_2026-12/slugs#dis-nc-py6) | ep | 10x130 | `q2_1to10` | 5,000 | 10 | complete |
| [`dis_nc_py6`](./campaign_sro_2026-12/slugs#dis-nc-py6) | ep | 10x130 | `q2_10to100` | 5,000 | 10 | complete |
| [`dis_nc_py6`](./campaign_sro_2026-12/slugs#dis-nc-py6) | ep | 10x130 | `q2_100to1000` | 5,000 | 10 | complete |
| [`dis_nc_py6`](./campaign_sro_2026-12/slugs#dis-nc-py6) | ep | 10x130 | `q2_1000to10000` | 5,000 | 10 | complete |
| [`dis_beagle`](./campaign_sro_2026-12/slugs#dis-beagle) | eH2 | 9x130 | `en_q2_1to1000` | 10,000 | 20 | complete |
| [`dis_beagle`](./campaign_sro_2026-12/slugs#dis-beagle) | eH2 | 9x130 | `ep_q2_1to1000` | 10,000 | 20 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | ep | 9x130 | `q2_0to1` | 4,000 | 8 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | ep | 9x130 | `q2_1to10` | 4,000 | 8 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | ep | 9x130 | `q2_10to100` | 4,000 | 8 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | ep | 9x130 | `q2_100to1000` | 4,000 | 8 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | ep | 9x130 | `q2_1000to100000` | 4,000 | 8 | complete |
| [`sidis_py6_lhapdf`](./campaign_sro_2026-12/slugs#sidis-py6-lhapdf) | ep | 9x130 | `x_1e-4to1e-3` | 7,000 | 14 | complete |
| [`sidis_py6_lhapdf`](./campaign_sro_2026-12/slugs#sidis-py6-lhapdf) | ep | 9x130 | `x_1e-3to1e-2` | 7,000 | 14 | complete |
| [`sidis_py6_lhapdf`](./campaign_sro_2026-12/slugs#sidis-py6-lhapdf) | ep | 9x130 | `x_1e-2to1e-1` | 7,000 | 14 | complete |
| [`sidis_d0_py8`](./campaign_sro_2026-12/slugs#sidis-d0-py8) | ep | 9x130 | `q2_1` | 20,000 | 40 | complete |
| [`ddis_rapgap`](./campaign_sro_2026-12/slugs#ddis-rapgap) | ep | 9x130 | `norad_q2_5to1e8` | 10,000 | 20 | complete |
| [`ddis_rapgap`](./campaign_sro_2026-12/slugs#ddis-rapgap) | ep | 9x130 | `ewrad_q2_5to1e8` | 10,000 | 20 | complete |
| [`demp_pip_dempgen`](./campaign_sro_2026-12/slugs#demp-pip-dempgen) | ep | 9x130 | `q2_3_10` | 7,000 | 14 | complete |
| [`demp_pip_dempgen`](./campaign_sro_2026-12/slugs#demp-pip-dempgen) | ep | 9x130 | `q2_10_20` | 7,000 | 14 | complete |
| [`demp_pip_dempgen`](./campaign_sro_2026-12/slugs#demp-pip-dempgen) | ep | 9x130 | `q2_20_35` | 7,000 | 14 | complete |
| [`demp_klam_dempgen`](./campaign_sro_2026-12/slugs#demp-klam-dempgen) | ep | 10x130 | `q2_3_10` | 7,000 | 14 | complete |
| [`demp_klam_dempgen`](./campaign_sro_2026-12/slugs#demp-klam-dempgen) | ep | 10x130 | `q2_10_20` | 7,000 | 14 | complete |
| [`demp_klam_dempgen`](./campaign_sro_2026-12/slugs#demp-klam-dempgen) | ep | 10x130 | `q2_20_35` | 7,000 | 14 | complete |
| [`dvcs_epic118_dvcs`](./campaign_sro_2026-12/slugs#dvcs-epic118-dvcs) | ep | 9x130 | `q2_1_100_emhLm` | 10,000 | 20 | complete |
| [`dvcs_epic118_dvcs`](./campaign_sro_2026-12/slugs#dvcs-epic118-dvcs) | ep | 9x130 | `q2_1_100_emhTm` | 10,000 | 20 | complete |
| [`dvcs_epic118_bh`](./campaign_sro_2026-12/slugs#dvcs-epic118-bh) | ep | 9x130 | `q2_1_100_emhLm` | 10,000 | 20 | complete |
| [`dvcs_epic118_bh`](./campaign_sro_2026-12/slugs#dvcs-epic118-bh) | ep | 9x130 | `q2_1_100_emhTm` | 10,000 | 20 | complete |
| [`dvcs_epic118_int`](./campaign_sro_2026-12/slugs#dvcs-epic118-int) | ep | 9x130 | `q2_1_100_emhLm` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./campaign_sro_2026-12/slugs#dvcs-epic118-int) | ep | 9x130 | `q2_1_100_emhLp` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./campaign_sro_2026-12/slugs#dvcs-epic118-int) | ep | 9x130 | `q2_1_100_emhTm` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./campaign_sro_2026-12/slugs#dvcs-epic118-int) | ep | 9x130 | `q2_1_100_emhTp` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./campaign_sro_2026-12/slugs#dvcs-epic118-int) | ep | 9x130 | `q2_1_100_ephLm` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./campaign_sro_2026-12/slugs#dvcs-epic118-int) | ep | 9x130 | `q2_1_100_ephLp` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./campaign_sro_2026-12/slugs#dvcs-epic118-int) | ep | 9x130 | `q2_1_100_ephTm` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./campaign_sro_2026-12/slugs#dvcs-epic118-int) | ep | 9x130 | `q2_1_100_ephTp` | 2,500 | 5 | complete |
| [`dvcs_epic116`](./campaign_sro_2026-12/slugs#dvcs-epic116) | ep | 10x130 | `q2_1_100_minus` | 10,000 | 20 | complete |
| [`dvcs_epic116`](./campaign_sro_2026-12/slugs#dvcs-epic116) | ep | 10x130 | `q2_1_100_plus` | 10,000 | 20 | complete |
| [`ddvcs_epic`](./campaign_sro_2026-12/slugs#ddvcs-epic) | ep | 10x130 | `q2_0_10_hminus` | 10,000 | 20 | complete |
| [`ddvcs_epic`](./campaign_sro_2026-12/slugs#ddvcs-epic) | ep | 10x130 | `q2_0_10_hplus` | 10,000 | 20 | complete |
| [`dvmp_pi0_epic`](./campaign_sro_2026-12/slugs#dvmp-pi0-epic) | ep | 9x130 | `q2_1_1000` | 20,000 | 40 | complete |
| [`dvmp_jpsi_mumu_lager`](./campaign_sro_2026-12/slugs#dvmp-jpsi-mumu-lager) | ep | 9x130 | `q2_1to50` | 20,000 | 40 | complete |
| [`diff_jpsi_lager`](./campaign_sro_2026-12/slugs#diff-jpsi-lager) | ep | 9x130 | `all` | 20,000 | 40 | complete |
| [`photo_upsilon1s_estarlight`](./campaign_sro_2026-12/slugs#photo-upsilon1s-estarlight) | ep | 9x130 | `q2_0to0p01` | 20,000 | 40 | complete |
| [`photo_upsilon2s_estarlight`](./campaign_sro_2026-12/slugs#photo-upsilon2s-estarlight) | ep | 9x130 | `q2_0to0p01` | 20,000 | 40 | complete |
| [`photo_upsilon3s_estarlight`](./campaign_sro_2026-12/slugs#photo-upsilon3s-estarlight) | ep | 9x130 | `q2_0to0p01` | 20,000 | 40 | complete |
#### Background of 9x275 (49 datasets, 49 complete)

| Slug | System | Beams (GeV) | Cut | Collisions | Files per form | State |
| --- | --- | --- | --- | ---: | ---: | --- |
| [`bkg_empty`](./campaign_sro_2026-12/slugs#bkg-empty) | ep | 9x275 | `all` | frames only | 40 | complete |
| [`dis_nc_py8`](./campaign_sro_2026-12/slugs#dis-nc-py8) | ep | 9x275 | `q2_1to10` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./campaign_sro_2026-12/slugs#dis-nc-py8) | ep | 9x275 | `q2_10to100` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./campaign_sro_2026-12/slugs#dis-nc-py8) | ep | 9x275 | `q2_100to1000` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./campaign_sro_2026-12/slugs#dis-nc-py8) | ep | 9x275 | `q2_1000toINF` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./campaign_sro_2026-12/slugs#dis-nc-py8) | ep | 10x275 | `minq2_1` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./campaign_sro_2026-12/slugs#dis-nc-py8) | ep | 10x275 | `minq2_10` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./campaign_sro_2026-12/slugs#dis-nc-py8) | ep | 10x275 | `minq2_100` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./campaign_sro_2026-12/slugs#dis-nc-py8) | ep | 10x275 | `minq2_1000` | 5,000 | 10 | complete |
| [`dis_cc_py8`](./campaign_sro_2026-12/slugs#dis-cc-py8) | ep | 10x275 | `minq2_100` | 10,000 | 20 | complete |
| [`dis_cc_py8`](./campaign_sro_2026-12/slugs#dis-cc-py8) | ep | 10x275 | `minq2_1000` | 10,000 | 20 | complete |
| [`dis_cc_djangoh_rad`](./campaign_sro_2026-12/slugs#dis-cc-djangoh-rad) | ep | 9x275 | `pminus_q2_100to1000` | 3,500 | 7 | complete |
| [`dis_cc_djangoh_rad`](./campaign_sro_2026-12/slugs#dis-cc-djangoh-rad) | ep | 9x275 | `pminus_q2_1000to3000` | 3,500 | 7 | complete |
| [`dis_cc_djangoh_rad`](./campaign_sro_2026-12/slugs#dis-cc-djangoh-rad) | ep | 9x275 | `pminus_q2_3000to9000` | 3,500 | 7 | complete |
| [`dis_cc_djangoh_rad`](./campaign_sro_2026-12/slugs#dis-cc-djangoh-rad) | ep | 9x275 | `pplus_q2_100to1000` | 3,500 | 7 | complete |
| [`dis_cc_djangoh_rad`](./campaign_sro_2026-12/slugs#dis-cc-djangoh-rad) | ep | 9x275 | `pplus_q2_1000to3000` | 3,500 | 7 | complete |
| [`dis_cc_djangoh_rad`](./campaign_sro_2026-12/slugs#dis-cc-djangoh-rad) | ep | 9x275 | `pplus_q2_3000to9000` | 3,500 | 7 | complete |
| [`dis_nc_py8_eeemcal`](./campaign_sro_2026-12/slugs#dis-nc-py8-eeemcal) | ep | 9x275 | `q2_1toINF` | 20,000 | 40 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | ep | 9x275 | `q2_0to1` | 4,000 | 8 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | ep | 9x275 | `q2_1to10` | 4,000 | 8 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | ep | 9x275 | `q2_10to100` | 4,000 | 8 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | ep | 9x275 | `q2_100to1000` | 4,000 | 8 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | ep | 9x275 | `q2_1000to100000` | 4,000 | 8 | complete |
| [`sidis_d0_py8`](./campaign_sro_2026-12/slugs#sidis-d0-py8) | ep | 9x275 | `q2_1` | 20,000 | 40 | complete |
| [`sidis_ds_py8`](./campaign_sro_2026-12/slugs#sidis-ds-py8) | ep | 9x275 | `q2_1` | 20,000 | 40 | complete |
| [`sidis_lamc_py8`](./campaign_sro_2026-12/slugs#sidis-lamc-py8) | ep | 9x275 | `q2_1` | 20,000 | 40 | complete |
| [`ddis_rapgap`](./campaign_sro_2026-12/slugs#ddis-rapgap) | ep | 9x275 | `norad_q2_5to1e8` | 10,000 | 20 | complete |
| [`ddis_rapgap`](./campaign_sro_2026-12/slugs#ddis-rapgap) | ep | 9x275 | `ewrad_q2_5to1e8` | 10,000 | 20 | complete |
| [`demp_pip_dempgen`](./campaign_sro_2026-12/slugs#demp-pip-dempgen) | ep | 9x275 | `q2_3_10` | 7,000 | 14 | complete |
| [`demp_pip_dempgen`](./campaign_sro_2026-12/slugs#demp-pip-dempgen) | ep | 9x275 | `q2_10_20` | 7,000 | 14 | complete |
| [`demp_pip_dempgen`](./campaign_sro_2026-12/slugs#demp-pip-dempgen) | ep | 9x275 | `q2_20_35` | 7,000 | 14 | complete |
| [`dvcs_epic118_dvcs`](./campaign_sro_2026-12/slugs#dvcs-epic118-dvcs) | ep | 9x275 | `q2_1_100_emhLm` | 10,000 | 20 | complete |
| [`dvcs_epic118_dvcs`](./campaign_sro_2026-12/slugs#dvcs-epic118-dvcs) | ep | 9x275 | `q2_1_100_emhTm` | 10,000 | 20 | complete |
| [`dvcs_epic118_bh`](./campaign_sro_2026-12/slugs#dvcs-epic118-bh) | ep | 9x275 | `q2_1_100_emhLm` | 10,000 | 20 | complete |
| [`dvcs_epic118_bh`](./campaign_sro_2026-12/slugs#dvcs-epic118-bh) | ep | 9x275 | `q2_1_100_emhTm` | 10,000 | 20 | complete |
| [`dvcs_epic118_int`](./campaign_sro_2026-12/slugs#dvcs-epic118-int) | ep | 9x275 | `q2_1_100_emhLm` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./campaign_sro_2026-12/slugs#dvcs-epic118-int) | ep | 9x275 | `q2_1_100_emhLp` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./campaign_sro_2026-12/slugs#dvcs-epic118-int) | ep | 9x275 | `q2_1_100_emhTm` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./campaign_sro_2026-12/slugs#dvcs-epic118-int) | ep | 9x275 | `q2_1_100_emhTp` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./campaign_sro_2026-12/slugs#dvcs-epic118-int) | ep | 9x275 | `q2_1_100_ephLm` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./campaign_sro_2026-12/slugs#dvcs-epic118-int) | ep | 9x275 | `q2_1_100_ephLp` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./campaign_sro_2026-12/slugs#dvcs-epic118-int) | ep | 9x275 | `q2_1_100_ephTm` | 2,500 | 5 | complete |
| [`dvcs_epic118_int`](./campaign_sro_2026-12/slugs#dvcs-epic118-int) | ep | 9x275 | `q2_1_100_ephTp` | 2,500 | 5 | complete |
| [`dvmp_pi0_epic`](./campaign_sro_2026-12/slugs#dvmp-pi0-epic) | ep | 9x275 | `q2_1_1000` | 20,000 | 40 | complete |
| [`dvmp_jpsi_mumu_lager`](./campaign_sro_2026-12/slugs#dvmp-jpsi-mumu-lager) | ep | 9x275 | `q2_1to50` | 20,000 | 40 | complete |
| [`diff_jpsi_lager`](./campaign_sro_2026-12/slugs#diff-jpsi-lager) | ep | 9x275 | `all` | 20,000 | 40 | complete |
| [`photo_upsilon1s_estarlight`](./campaign_sro_2026-12/slugs#photo-upsilon1s-estarlight) | ep | 9x275 | `q2_0to0p01` | 20,000 | 40 | complete |
| [`photo_upsilon2s_estarlight`](./campaign_sro_2026-12/slugs#photo-upsilon2s-estarlight) | ep | 9x275 | `q2_0to0p01` | 20,000 | 40 | complete |
| [`photo_upsilon3s_estarlight`](./campaign_sro_2026-12/slugs#photo-upsilon3s-estarlight) | ep | 9x275 | `q2_0to0p01` | 20,000 | 40 | complete |
#### Background of 18x275 (63 datasets, 63 complete)

| Slug | System | Beams (GeV) | Cut | Collisions | Files per form | State |
| --- | --- | --- | --- | ---: | ---: | --- |
| [`bkg_empty`](./campaign_sro_2026-12/slugs#bkg-empty) | ep | 18x275 | `all` | frames only | 40 | complete |
| [`dis_nc_py8`](./campaign_sro_2026-12/slugs#dis-nc-py8) | ep | 18x275 | `q2_1to10` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./campaign_sro_2026-12/slugs#dis-nc-py8) | ep | 18x275 | `q2_10to100` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./campaign_sro_2026-12/slugs#dis-nc-py8) | ep | 18x275 | `q2_100to1000` | 5,000 | 10 | complete |
| [`dis_nc_py8`](./campaign_sro_2026-12/slugs#dis-nc-py8) | ep | 18x275 | `q2_1000toINF` | 5,000 | 10 | complete |
| [`dis_nc_djangoh`](./campaign_sro_2026-12/slugs#dis-nc-djangoh) | ep | 18x275 | `norad_q2_1to10` | 2,500 | 5 | complete |
| [`dis_nc_djangoh`](./campaign_sro_2026-12/slugs#dis-nc-djangoh) | ep | 18x275 | `norad_q2_10to100` | 2,500 | 5 | complete |
| [`dis_nc_djangoh`](./campaign_sro_2026-12/slugs#dis-nc-djangoh) | ep | 18x275 | `norad_q2_100to1000` | 2,500 | 5 | complete |
| [`dis_nc_djangoh`](./campaign_sro_2026-12/slugs#dis-nc-djangoh) | ep | 18x275 | `norad_q2_1000to10000` | 2,500 | 5 | complete |
| [`dis_nc_djangoh`](./campaign_sro_2026-12/slugs#dis-nc-djangoh) | ep | 18x275 | `rad_q2_1to10` | 2,500 | 5 | complete |
| [`dis_nc_djangoh`](./campaign_sro_2026-12/slugs#dis-nc-djangoh) | ep | 18x275 | `rad_q2_10to100` | 2,500 | 5 | complete |
| [`dis_nc_djangoh`](./campaign_sro_2026-12/slugs#dis-nc-djangoh) | ep | 18x275 | `rad_q2_100to1000` | 2,500 | 5 | complete |
| [`dis_nc_djangoh`](./campaign_sro_2026-12/slugs#dis-nc-djangoh) | ep | 18x275 | `rad_q2_1000to10000` | 2,500 | 5 | complete |
| [`dis_cc_py8`](./campaign_sro_2026-12/slugs#dis-cc-py8) | ep | 18x275 | `minq2_100` | 10,000 | 20 | complete |
| [`dis_cc_py8`](./campaign_sro_2026-12/slugs#dis-cc-py8) | ep | 18x275 | `minq2_1000` | 10,000 | 20 | complete |
| [`dis_cc_djangoh_rad`](./campaign_sro_2026-12/slugs#dis-cc-djangoh-rad) | ep | 18x275 | `pminus_q2_100to1000` | 3,500 | 7 | complete |
| [`dis_cc_djangoh_rad`](./campaign_sro_2026-12/slugs#dis-cc-djangoh-rad) | ep | 18x275 | `pminus_q2_1000to10000` | 3,500 | 7 | complete |
| [`dis_cc_djangoh_rad`](./campaign_sro_2026-12/slugs#dis-cc-djangoh-rad) | ep | 18x275 | `pminus_q2_10000to100000` | 3,500 | 7 | complete |
| [`dis_cc_djangoh_rad`](./campaign_sro_2026-12/slugs#dis-cc-djangoh-rad) | ep | 18x275 | `pplus_q2_100to1000` | 3,500 | 7 | complete |
| [`dis_cc_djangoh_rad`](./campaign_sro_2026-12/slugs#dis-cc-djangoh-rad) | ep | 18x275 | `pplus_q2_1000to10000` | 3,500 | 7 | complete |
| [`dis_cc_djangoh_rad`](./campaign_sro_2026-12/slugs#dis-cc-djangoh-rad) | ep | 18x275 | `pplus_q2_10000to100000` | 3,500 | 7 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | ep | 18x275 | `q2_0to1` | 4,000 | 8 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | ep | 18x275 | `q2_1to10` | 4,000 | 8 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | ep | 18x275 | `q2_10to100` | 4,000 | 8 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | ep | 18x275 | `q2_100to1000` | 4,000 | 8 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | ep | 18x275 | `q2_1000to100000` | 4,000 | 8 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | en | 18x275 | `q2_1to10` | 5,000 | 10 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | en | 18x275 | `q2_10to100` | 5,000 | 10 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | en | 18x275 | `q2_100to1000` | 5,000 | 10 | complete |
| [`sidis_py6`](./campaign_sro_2026-12/slugs#sidis-py6) | en | 18x275 | `q2_1000to100000` | 5,000 | 10 | complete |
| [`sidis_py6ip6`](./campaign_sro_2026-12/slugs#sidis-py6ip6) | ep | 18x275 | `q2_0to1` | 4,000 | 8 | complete |
| [`sidis_py6ip6`](./campaign_sro_2026-12/slugs#sidis-py6ip6) | ep | 18x275 | `q2_1to10` | 4,000 | 8 | complete |
| [`sidis_py6ip6`](./campaign_sro_2026-12/slugs#sidis-py6ip6) | ep | 18x275 | `q2_10to100` | 4,000 | 8 | complete |
| [`sidis_py6ip6`](./campaign_sro_2026-12/slugs#sidis-py6ip6) | ep | 18x275 | `q2_100to1000` | 4,000 | 8 | complete |
| [`sidis_py6ip6`](./campaign_sro_2026-12/slugs#sidis-py6ip6) | ep | 18x275 | `q2_1000to100000` | 4,000 | 8 | complete |
| [`sidis_d0_py8`](./campaign_sro_2026-12/slugs#sidis-d0-py8) | ep | 18x275 | `all` | 20,000 | 40 | complete |
| [`sidis_lam_py8`](./campaign_sro_2026-12/slugs#sidis-lam-py8) | ep | 18x275 | `all` | 20,000 | 40 | complete |
| [`sidis_dijet_py6`](./campaign_sro_2026-12/slugs#sidis-dijet-py6) | ep | 18x275 | `pgf_q2_1to20000` | 20,000 | 40 | complete |
| [`demp_pip_dempgen`](./campaign_sro_2026-12/slugs#demp-pip-dempgen) | ep | 18x275 | `q2_10_20` | 7,000 | 14 | complete |
| [`demp_pip_dempgen`](./campaign_sro_2026-12/slugs#demp-pip-dempgen) | ep | 18x275 | `q2_20_35` | 7,000 | 14 | complete |
| [`demp_klam_dempgen`](./campaign_sro_2026-12/slugs#demp-klam-dempgen) | ep | 18x275 | `all` | 20,000 | 40 | complete |
| [`demp_ksig0_dempgen`](./campaign_sro_2026-12/slugs#demp-ksig0-dempgen) | ep | 18x275 | `all` | 20,000 | 40 | complete |
| [`msf_klam`](./campaign_sro_2026-12/slugs#msf-klam) | ep | 18x275 | `all` | 20,000 | 40 | complete |
| [`dvcs_legacy`](./campaign_sro_2026-12/slugs#dvcs-legacy) | ep | 18x275 | `all` | 20,000 | 40 | complete |
| [`dvcs_epic116`](./campaign_sro_2026-12/slugs#dvcs-epic116) | ep | 18x275 | `q2_1_100_minus` | 10,000 | 20 | complete |
| [`dvcs_epic116`](./campaign_sro_2026-12/slugs#dvcs-epic116) | ep | 18x275 | `q2_1_100_plus` | 10,000 | 20 | complete |
| [`ddvcs_epic`](./campaign_sro_2026-12/slugs#ddvcs-epic) | ep | 18x275 | `q2_0_10_hminus` | 10,000 | 20 | complete |
| [`ddvcs_epic`](./campaign_sro_2026-12/slugs#ddvcs-epic) | ep | 18x275 | `q2_0_10_hplus` | 10,000 | 20 | complete |
| [`dvmp_pi0_epic`](./campaign_sro_2026-12/slugs#dvmp-pi0-epic) | ep | 18x275 | `q2_1_1000` | 20,000 | 40 | complete |
| [`dvmp_jpsi_mumu_lager`](./campaign_sro_2026-12/slugs#dvmp-jpsi-mumu-lager) | ep | 18x275 | `q2_1to50` | 20,000 | 40 | complete |
| [`dvmp_lager_legacy`](./campaign_sro_2026-12/slugs#dvmp-lager-legacy) | ep | 18x275 | `electron` | 10,000 | 20 | complete |
| [`dvmp_lager_legacy`](./campaign_sro_2026-12/slugs#dvmp-lager-legacy) | ep | 18x275 | `muon` | 10,000 | 20 | complete |
| [`diff_jpsi_lager`](./campaign_sro_2026-12/slugs#diff-jpsi-lager) | ep | 18x275 | `all` | 20,000 | 40 | complete |
| [`photo_jpsi_estarlight`](./campaign_sro_2026-12/slugs#photo-jpsi-estarlight) | ep | 18x275 | `edecay` | 10,000 | 20 | complete |
| [`photo_jpsi_estarlight`](./campaign_sro_2026-12/slugs#photo-jpsi-estarlight) | ep | 18x275 | `mudecay` | 10,000 | 20 | complete |
| [`photo_upsilon1s_estarlight`](./campaign_sro_2026-12/slugs#photo-upsilon1s-estarlight) | ep | 18x275 | `all` | 10,000 | 20 | complete |
| [`photo_upsilon2s_estarlight`](./campaign_sro_2026-12/slugs#photo-upsilon2s-estarlight) | ep | 18x275 | `all` | 10,000 | 20 | complete |
| [`photo_upsilon3s_estarlight`](./campaign_sro_2026-12/slugs#photo-upsilon3s-estarlight) | ep | 18x275 | `all` | 5,000 | 10 | complete |
| [`excl_omega_slight`](./campaign_sro_2026-12/slugs#excl-omega-slight) | ep | 18x275 | `q2_0to1` | 10,000 | 20 | complete |
| [`excl_omega_slight`](./campaign_sro_2026-12/slugs#excl-omega-slight) | ep | 18x275 | `q2_1to5` | 10,000 | 20 | complete |
| [`tcs_bh_tcsgen`](./campaign_sro_2026-12/slugs#tcs-bh-tcsgen) | ep | 18x275 | `hel_minus` | 10,000 | 20 | complete |
| [`tcs_bh_tcsgen`](./campaign_sro_2026-12/slugs#tcs-bh-tcsgen) | ep | 18x275 | `hel_plus` | 10,000 | 20 | complete |
| [`uch_pi0_slight`](./campaign_sro_2026-12/slugs#uch-pi0-slight) | ep | 18x275 | `q2_0to10` | 20,000 | 40 | complete |

## Meson structure K⁺Λ: campaign 2026-12

**Meson-structure K⁺Λ in TimeframeBuilder frames**

<DidStrips
  didpath="/work/eic3/users/romanov/meson-structure-2026-12/"
  version="2026-12"
  name="reco-tfb200ns, reco-tfb2us, reco"
>
  <Tags color="violet" desc="Signal physics process">
    <Tag desc="Meson structure function, K⁺Λ Sullivan process (eic_mesonsf_generator), generator files of campaign 2026-07">K⁺Λ</Tag>
  </Tags>
  <Tags color="sky" desc="Beam energy (e × p, GeV)">
    <Tag desc="e 5 × p 41 GeV — signal only, 200 files × 500 events">5x41</Tag>
    <Tag desc="e 9 × p 100 GeV — signal, 200 ns and 2 µs frames, 200 files × 500 each">9x100</Tag>
    <Tag desc="e 9 × p 130 GeV — signal, 200 ns and 2 µs frames, 200 files × 500 each">9x130</Tag>
    <Tag desc="e 9 × p 275 GeV — signal and 200 ns frames 200 files, 2 µs frames 199 files × 500 each">9x275</Tag>
  </Tags>
  <Tags color="orange" desc="Background">
    <Tag desc="20 crossings (203 ns), signal pinned to crossing 1; per-source Geant4 pools mixed by TimeframeBuilder">200 ns frames</Tag>
    <Tag desc="2 µs (197 crossings), signal on a random filled crossing">2 µs frames</Tag>
    <Tag desc="The K⁺Λ event alone, no background">signal only</Tag>
  </Tags>
  <More color="slate">
    <Tag desc="epic 26.12.0, epic_craterlake_no_zdc_lyso geometry per beam energy (no ZDC LYSO crystals)">epic_craterlake_no_zdc_lyso</Tag>
    <Tag desc="EICrecon 1.44.0 in eicdev/eic-full:2026-12">EICrecon 1.44.0</Tag>
    <Tag desc="npsim particle handler of the whole campaign">Geant4TVUserParticleHandler</Tag>
    <Tag desc="CSV by eic2ai: csv-reco, csv-tfb200ns, csv-tfb2us next to each reco directory">eic2ai CSV</Tag>
  </More>
  <Dids>
/work/eic3/users/romanov/meson-structure-2026-12/reco/5x41
/work/eic3/users/romanov/meson-structure-2026-12/reco/9x100
/work/eic3/users/romanov/meson-structure-2026-12/reco/9x130
/work/eic3/users/romanov/meson-structure-2026-12/reco/9x275
/work/eic3/users/romanov/meson-structure-2026-12/reco-tfb200ns/9x100
/work/eic3/users/romanov/meson-structure-2026-12/reco-tfb200ns/9x130
/work/eic3/users/romanov/meson-structure-2026-12/reco-tfb200ns/9x275
/work/eic3/users/romanov/meson-structure-2026-12/reco-tfb2us/9x100
/work/eic3/users/romanov/meson-structure-2026-12/reco-tfb2us/9x130
/work/eic3/users/romanov/meson-structure-2026-12/reco-tfb2us/9x275
  </Dids>
</DidStrips>

Our production on the JLab work disk, not on Rucio: 100,000 K⁺Λ events per
beam, alone and in 200 ns and 2 µs frames with machine background. Every
`reco*` directory has its simulation (`dd4hep*`) and eic2ai CSVs (`csv-reco`,
`csv-tfb200ns`, `csv-tfb2us`) beside it. Layout, roles, background pools and
known gaps are on the [campaign page](/ai-epic-background/campaign_2026-12/).

## Meson structure K⁺Λ: campaign 2026-06

**Meson-structure k-Λ background**

<DidStrips
  didpath="/work/eic3/users/romanov/meson-structure-2026-06/reco-background/"
  version="2026-06"
  name="reco-background"
>
  <Tags color="violet" desc="Signal physics process">
    <Tag desc="Meson structure function, exclusive K⁺Λ (eic_mesonsf_generator)">k-Λ</Tag>
  </Tags>
  <Tags color="sky" desc="Beam energy (e × p, GeV)">
    <Tag desc="e 10 × p 100 GeV — 68 files × 5000 evt">10x100</Tag>
    <Tag desc="e 10 × p 130 GeV — 43 files × 5000 evt">10x130</Tag>
    <Tag desc="e 18 × p 275 GeV — 107 files × 5000 evt">18x275</Tag>
  </Tags>
  <Tags color="orange" desc="Background">
    <Tag desc="Background mixed in (has_background=true) with beam effects / afterburner applied">background + beam-effects</Tag>
  </Tags>
  <More color="slate">
    <Tag desc="Detector: ePIC craterlake">epic_craterlake</Tag>
    <Tag desc="Reconstructed (EICrecon) edm4eic output">RECO</Tag>
    <Tag desc="Generator: eic_mesonsf_generator">eic_mesonsf_generator</Tag>
    <Tag desc="Software release: eicdev-eic-full-2026-06-01.sif">eicdev 2026-06-01</Tag>
    <Tag desc="5000 events per file">5000 evt/file</Tag>
  </More>
  <Dids>
/work/eic3/users/romanov/meson-structure-2026-06/reco-background/10x100
/work/eic3/users/romanov/meson-structure-2026-06/reco-background/10x130
/work/eic3/users/romanov/meson-structure-2026-06/reco-background/18x275
  </Dids>
</DidStrips>

k-Λ signal reconstructed with background + beam effects — not on Rucio, on the
JLab work disk (farm paths; the `csvpath` XRootD host does not answer from outside
JLab, see [CSV Datasets](/ai-epic-background/csv-datasets)). One leaf per beam energy
of `k_lambda_<beam>_5000evt_*.edm4eic.root`; file counts are in the beam-energy
tooltips above. The matching simulation files are in `dd4hep-background/<beam>`
next to `reco-background/`.

CSVs (simulation-pipeline configs, all under
`/work/eic3/users/romanov/meson-structure-2026-06/`):

| Directory | Config | Converter, roles |
| --- | --- | --- |
| `csv-2026-09-background/<beam>` | `config-msf-26-06-background.yaml` | macros: `mc_dis`, `mcpart_lambda`, `reco_particles`, `calo_clusters`, `trk_hits`, `cal_hits` |
| `csv-2026-09-bkg-phase10/<beam>` | `config-phase10-cal.yaml`, `config-phase10-cal-18x275.yaml` | eic2ai: `trk_hits`, `cal_hits`, `reco_dis`, `event_index`; 10x100 and 10x130 8 files each, 18x275 100 of the 107 (7 RECO files damaged at the source) |
