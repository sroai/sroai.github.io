# Dataset names of campaign SRO 26-12

Every dataset of [campaign SRO 26-12](./) has a name of three parts,

```
<slug>.<system>_<beams>.<cut>          dis_nc_py8.ep_10x100.minq2_10
```

and the same parts make its directory under every stage:
`<stage>/<slug>/<system>_<beams>/<cut>/`.

## The parts

**Slug**: the physics process and the generator that made it, in lower case,
joined by underscores: `<process>[_<particle>]_<generator>`. The process comes
first, so all datasets of one process sort together:

| Prefix | Process family |
| --- | --- |
| `dis_nc`, `dis_cc` | inclusive deep inelastic scattering, neutral or charged current |
| `dis_` + generator | inclusive DIS on nuclei (`dis_beagle`) |
| `sidis` | semi-inclusive DIS: inclusive final states, open charm (`d0`, `ds`, `lamc`), Λ (`lam`), dijets |
| `ddis` | diffractive DIS |
| `diff` | diffractive vector-meson production (J/ψ, φ, ρ) |
| `demp` | deep exclusive meson production (π⁺, K⁺Λ, K⁺Σ⁰) |
| `dvcs`, `ddvcs` | deeply virtual Compton scattering, double DVCS |
| `dvmp` | deeply virtual meson production (π⁰, J/ψ, Υ) |
| `tcs` | timelike Compton scattering |
| `excl`, `uch` | exclusive and u-channel meson production |
| `photo` | photoproduction (J/ψ, Υ) |
| `spectro` | spectroscopy of charmonium-like states |
| `msf` | meson structure function (Sullivan process) |
| `bkg_empty` | no collision: background-only frames |

The generator suffix: `py6` and `py8` Pythia 6 and 8, `py6ip6` the IP6-era
Pythia 6 files, `py6_lhapdf` Pythia 6 with LHAPDF parton densities, `beagle`
BeAGLE, `sartre` Sartre, `lager` lAger, `estarlight` eSTARlight, `slight`
SLIGHT, `dempgen` DEMPgen, `rapgap` RAPGAP, `djangoh` DJANGOH, `epic` EpIC
(`epic116`, `epic118`: versions 1.1.6 and 1.1.8), `tcsgen` the TCS generator,
`legacy` the older files of a generator. A trailing word narrows the sample:
`_rad` with QED radiation, `_eeemcal` the backward-calorimeter filter,
`_dvcs` / `_bh` / `_int` DVCS alone, Bethe-Heitler alone, or both with their
interference.

**System**: the colliding particles of the generator sample.

| System | Collision |
| --- | --- |
| `ep` | electron-proton |
| `en` | electron-neutron |
| `eD` | electron-deuteron |
| `eAu` | electron-gold |
| `eH2` | electron-deuteron beam (BeAGLE eH2) |

**Beams**: electron energy × hadron energy per nucleon in GeV, as generated.
It selects the detector geometry (the beam-pipe magnets differ per energy). A
10 GeV-electron sample (10x100, 10x130, 10x275) is mixed with the 9 GeV
background of the same hadron energy; 18x275 has its own background.

**Cut**: the generator's own sub-sample, written as in its directory names:

| Cut | Meaning |
| --- | --- |
| `all` | the generator made one sample |
| `q2_A_B`, `q2_AtoB` | Q² from A to B GeV² (`INF`: no upper limit; `p` = decimal point, `0p01` = 0.01) |
| `minq2_N` | Q² above N GeV² (the official Q² threshold samples) |
| `x_AtoB` | Bjorken x from A to B |
| `norad`, `rad`, `ewrad` | without QED radiation, with it, with electroweak radiation |
| `hel_minus`, `hel_plus`, `_hminus`, `_hplus`, `_minus`, `_plus` | electron beam helicity |
| `emh…`, `eph…` | EpIC 1.1.8 beam polarisations: electron helicity (`em` −, `ep` +), hadron polarisation (`hL` longitudinal, `hT` transverse) and its sign (`m`, `p`) |
| `pminus_`, `pplus_` | proton helicity (DJANGOH charged current) |
| `en_`, `ep_` | struck nucleon of the deuteron beam (neutron, proton) |
| `edecay`, `mudecay`, `electron`, `muon` | decay channel of the produced meson |
| `pgf_` | photon-gluon fusion |

## All slugs

| Slug | Process | Generator | Systems and beams |
| --- | --- | --- | --- |
| [`bkg_empty`](#bkg-empty) | Machine background only, no collision | none | ep 9x100; ep 9x130; ep 9x275; ep 18x275 |
| [`dis_nc_py8`](#dis-nc-py8) | Neutral-current DIS | Pythia 8 | ep 10x100; ep 9x130; ep 9x275; ep 10x275; ep 18x275 |
| [`dis_nc_py6`](#dis-nc-py6) | Neutral-current DIS | Pythia 6.428 | ep 10x130 |
| [`dis_nc_py8_eeemcal`](#dis-nc-py8-eeemcal) | Neutral-current DIS for the backward electromagnetic calorimeter | Pythia 8.315 | ep 9x275 |
| [`dis_nc_djangoh`](#dis-nc-djangoh) | Neutral-current DIS with and without QED radiation | DJANGOH 4.6.21 | ep 18x275 |
| [`dis_cc_py8`](#dis-cc-py8) | Charged-current DIS | Pythia 8 | ep 10x100; ep 10x275; ep 18x275 |
| [`dis_cc_djangoh_rad`](#dis-cc-djangoh-rad) | Charged-current DIS with QED radiation, polarised proton | DJANGOH 4.6.10 | ep 9x275; ep 18x275 |
| [`dis_beagle`](#dis-beagle) | Inclusive DIS on nuclei | BeAGLE 1.03.02 | eAu 9x100; eH2 9x130 |
| [`sidis_py6`](#sidis-py6) | Semi-inclusive DIS and minimum-bias photoproduction | Pythia 6 (pythia6-eic) | ep 10x100; en 10x100; ep 9x130; ep 9x275; ep 18x275; en 18x275 |
| [`sidis_py6ip6`](#sidis-py6ip6) | Semi-inclusive DIS, the older Q²-binned set | Pythia 6 (IP6-era files) | ep 10x100; ep 18x275 |
| [`sidis_py6_lhapdf`](#sidis-py6-lhapdf) | Semi-inclusive DIS with LHAPDF parton densities | Pythia 6 + LHAPDF | eAu 9x100; ep 9x130 |
| [`sidis_d0_py8`](#sidis-d0-py8) | Open charm: D⁰ production | Pythia 8 (HFsim at 9x130 and 9x275) | ep 10x100; ep 9x130; ep 9x275; ep 18x275 |
| [`sidis_d0_beagle`](#sidis-d0-beagle) | Open charm in nuclei: D⁰ production | BeAGLE (HFsim) | eAu 9x100 |
| [`sidis_ds_py8`](#sidis-ds-py8) | Open charm: D_s production | Pythia 8 (HFsim) | ep 9x275 |
| [`sidis_ds_beagle`](#sidis-ds-beagle) | Open charm in nuclei: D_s production | BeAGLE (HFsim) | eAu 9x100 |
| [`sidis_lamc_py8`](#sidis-lamc-py8) | Charmed baryon: Λ_c production | Pythia 8 (HFsim) | ep 10x100; ep 9x275 |
| [`sidis_lamc_beagle`](#sidis-lamc-beagle) | Charmed baryon in nuclei: Λ_c production | BeAGLE (HFsim) | eAu 9x100 |
| [`sidis_lam_py8`](#sidis-lam-py8) | Λ hyperon production | Pythia 8.306 | ep 18x275 |
| [`sidis_dijet_py6`](#sidis-dijet-py6) | Dijets from photon-gluon fusion | Pythia 6.428 (dijet) | ep 18x275 |
| [`ddis_rapgap`](#ddis-rapgap) | Diffractive DIS | RAPGAP 3.310 | ep 10x100; ep 9x130; ep 9x275 |
| [`diff_jpsi_lager`](#diff-jpsi-lager) | Diffractive J/ψ production on the proton | lAger | ep 10x100; ep 9x130; ep 9x275; ep 18x275 |
| [`diff_phi_sartre`](#diff-phi-sartre) | Coherent φ → K⁺K⁻ on gold | Sartre 1.39 | eAu 9x100 |
| [`diff_rho_sartre`](#diff-rho-sartre) | Coherent ρ on gold | Sartre 1.39 | eAu 9x100 |
| [`diff_phi_beagle`](#diff-phi-beagle) | Diffractive φ on gold | BeAGLE 1.03.02 | eAu 9x100 |
| [`demp_pip_dempgen`](#demp-pip-dempgen) | Deep exclusive π⁺ production: e p → e′ π⁺ n | DEMPgen | ep 10x100; ep 9x130; ep 9x275; ep 18x275 |
| [`demp_klam_dempgen`](#demp-klam-dempgen) | Deep exclusive K⁺Λ production | DEMPgen | ep 10x100; ep 10x130; ep 18x275 |
| [`demp_ksig0_dempgen`](#demp-ksig0-dempgen) | Deep exclusive K⁺Σ⁰ production | DEMPgen | ep 10x100; ep 18x275 |
| [`msf_klam`](#msf-klam) | Meson structure: K⁺Λ by the Sullivan process | eicMesonSFGen 1.0.0 | ep 18x275 |
| [`dvcs_legacy`](#dvcs-legacy) | Deeply virtual Compton scattering (DVCS) | the legacy DVCS generator | ep 10x100; ep 18x275 |
| [`dvcs_epic116`](#dvcs-epic116) | DVCS with Bethe-Heitler and their interference | EpIC 1.1.6 | ep 10x100; ep 10x130; ep 18x275 |
| [`dvcs_epic118_dvcs`](#dvcs-epic118-dvcs) | DVCS alone | EpIC 1.1.8 | ep 9x130; ep 9x275 |
| [`dvcs_epic118_bh`](#dvcs-epic118-bh) | Bethe-Heitler alone | EpIC 1.1.8 | ep 9x130; ep 9x275 |
| [`dvcs_epic118_int`](#dvcs-epic118-int) | DVCS with Bethe-Heitler and their interference | EpIC 1.1.8 | ep 9x130; ep 9x275 |
| [`dvcs_epic`](#dvcs-epic) | DVCS on the deuteron | EpIC | eD 10x100 |
| [`ddvcs_epic`](#ddvcs-epic) | Double DVCS, lepton pair decaying to e⁺e⁻ | EpIC 1.1.6 | ep 10x130; ep 18x275 |
| [`dvmp_pi0_epic`](#dvmp-pi0-epic) | Deeply virtual π⁰ production | EpIC | ep 10x100; ep 9x130; ep 9x275; ep 18x275 |
| [`dvmp_jpsi_mumu_lager`](#dvmp-jpsi-mumu-lager) | Exclusive J/ψ → μ⁺μ⁻ | lAger 3.6.1 | ep 9x130; ep 9x275; ep 18x275 |
| [`dvmp_lager_legacy`](#dvmp-lager-legacy) | Exclusive Υ production | lAger (legacy files) | ep 10x100; ep 18x275 |
| [`tcs_bh_tcsgen`](#tcs-bh-tcsgen) | Timelike Compton scattering with Bethe-Heitler | TCS generator | ep 10x100; ep 18x275 |
| [`excl_rho_slight`](#excl-rho-slight) | Exclusive ρ → π⁺π⁻ | SLIGHT | ep 10x100 |
| [`excl_omega_slight`](#excl-omega-slight) | Exclusive ω photoproduction | SLIGHT | ep 18x275 |
| [`uch_rho_slight`](#uch-rho-slight) | u-channel ρ production | SLIGHT / GENEX | ep 10x100 |
| [`uch_pi0_slight`](#uch-pi0-slight) | u-channel π⁰ production | SLIGHT | ep 18x275 |
| [`photo_jpsi_estarlight`](#photo-jpsi-estarlight) | Coherent J/ψ photoproduction | eSTARlight 1.3.0 | ep 18x275 |
| [`photo_upsilon1s_estarlight`](#photo-upsilon1s-estarlight) | Υ(1S) photoproduction near threshold | eSTARlight 1.3.0 | ep 9x130; ep 9x275; ep 18x275 |
| [`photo_upsilon2s_estarlight`](#photo-upsilon2s-estarlight) | Υ(2S) photoproduction near threshold | eSTARlight 1.3.0 | ep 9x130; ep 9x275; ep 18x275 |
| [`photo_upsilon3s_estarlight`](#photo-upsilon3s-estarlight) | Υ(3S) photoproduction near threshold | eSTARlight 1.3.0 | ep 9x130; ep 9x275; ep 18x275 |
| [`spectro_psi2s`](#spectro-psi2s) | Spectroscopy: ψ(2S) | dedicated generator | ep 10x100 |
| [`spectro_x`](#spectro-x) | Spectroscopy: the X state of the spectroscopy sample | dedicated generator | ep 10x100 |
| [`spectro_y`](#spectro-y) | Spectroscopy: the Y state of the spectroscopy sample | dedicated generator | ep 10x100 |

## Each slug


### bkg_empty

Machine background only, no collision. Generator: none.

Frames that hold only beam background: the reference for what the background alone looks like

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 9x100 | `all` | frames only | `—` |
| ep | 9x130 | `all` | frames only | `—` |
| ep | 9x275 | `all` | frames only | `—` |
| ep | 18x275 | `all` | frames only | `—` |

### dis_nc_py8

Neutral-current DIS. Generator: Pythia 8.

At 10x100 and 10x275 the official Q² threshold samples (`minq2_N`: Q² > N GeV²); at 9x130, 9x275 and 18x275 Pythia 8.316 in Q² ranges

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 10x100 | `minq2_1` | 5,000 | `DIS/NC/10x100/minQ2=1` |
| ep | 10x100 | `minq2_10` | 5,000 | `DIS/NC/10x100/minQ2=10` |
| ep | 10x100 | `minq2_100` | 5,000 | `DIS/NC/10x100/minQ2=100` |
| ep | 10x100 | `minq2_1000` | 5,000 | `DIS/NC/10x100/minQ2=1000` |
| ep | 9x130 | `q2_1to10` | 5,000 | `DIS/pythia8.316-1.0/NC/noRad/ep/9x130/q2_1to10` |
| ep | 9x130 | `q2_10to100` | 5,000 | `DIS/pythia8.316-1.0/NC/noRad/ep/9x130/q2_10to100` |
| ep | 9x130 | `q2_100to1000` | 5,000 | `DIS/pythia8.316-1.0/NC/noRad/ep/9x130/q2_100to1000` |
| ep | 9x130 | `q2_1000toINF` | 5,000 | `DIS/pythia8.316-1.0/NC/noRad/ep/9x130/q2_1000toINF` |
| ep | 9x275 | `q2_1to10` | 5,000 | `DIS/pythia8.316-1.0/NC/noRad/ep/9x275/q2_1to10` |
| ep | 9x275 | `q2_10to100` | 5,000 | `DIS/pythia8.316-1.0/NC/noRad/ep/9x275/q2_10to100` |
| ep | 9x275 | `q2_100to1000` | 5,000 | `DIS/pythia8.316-1.0/NC/noRad/ep/9x275/q2_100to1000` |
| ep | 9x275 | `q2_1000toINF` | 5,000 | `DIS/pythia8.316-1.0/NC/noRad/ep/9x275/q2_1000toINF` |
| ep | 10x275 | `minq2_1` | 5,000 | `DIS/NC/10x275/minQ2=1` |
| ep | 10x275 | `minq2_10` | 5,000 | `DIS/NC/10x275/minQ2=10` |
| ep | 10x275 | `minq2_100` | 5,000 | `DIS/NC/10x275/minQ2=100` |
| ep | 10x275 | `minq2_1000` | 5,000 | `DIS/NC/10x275/minQ2=1000` |
| ep | 18x275 | `q2_1to10` | 5,000 | `DIS/pythia8.316-1.0/NC/noRad/ep/18x275/q2_1to10` |
| ep | 18x275 | `q2_10to100` | 5,000 | `DIS/pythia8.316-1.0/NC/noRad/ep/18x275/q2_10to100` |
| ep | 18x275 | `q2_100to1000` | 5,000 | `DIS/pythia8.316-1.0/NC/noRad/ep/18x275/q2_100to1000` |
| ep | 18x275 | `q2_1000toINF` | 5,000 | `DIS/pythia8.316-1.0/NC/noRad/ep/18x275/q2_1000toINF` |

### dis_nc_py6

Neutral-current DIS. Generator: Pythia 6.428.

Q² ranges, no QED radiation

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 10x130 | `q2_1to10` | 5,000 | `DIS/pythia6.428-1.0/NC/noRad/ep/10x130/q2_1to10` |
| ep | 10x130 | `q2_10to100` | 5,000 | `DIS/pythia6.428-1.0/NC/noRad/ep/10x130/q2_10to100` |
| ep | 10x130 | `q2_100to1000` | 5,000 | `DIS/pythia6.428-1.0/NC/noRad/ep/10x130/q2_100to1000` |
| ep | 10x130 | `q2_1000to10000` | 5,000 | `DIS/pythia6.428-1.0/NC/noRad/ep/10x130/q2_1000to10000` |

### dis_nc_py8_eeemcal

Neutral-current DIS for the backward electromagnetic calorimeter. Generator: Pythia 8.315.

Generated with a filter for the electron endcap calorimeter (EEEMCal)

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 9x275 | `q2_1toINF` | 20,000 | `DIS/pythia8.315-1.2/EEEMCal/NC/noRad/ep/9x275/q2_1toINF` |

### dis_nc_djangoh

Neutral-current DIS with and without QED radiation. Generator: DJANGOH 4.6.21.

`norad_` without, `rad_` with QED radiation, then the Q² range

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 18x275 | `norad_q2_1to10` | 2,500 | `DIS/DJANGOH4.6.21-1.0/NC/noRad/ep/18x275/q2_1to10` |
| ep | 18x275 | `norad_q2_10to100` | 2,500 | `DIS/DJANGOH4.6.21-1.0/NC/noRad/ep/18x275/q2_10to100` |
| ep | 18x275 | `norad_q2_100to1000` | 2,500 | `DIS/DJANGOH4.6.21-1.0/NC/noRad/ep/18x275/q2_100to1000` |
| ep | 18x275 | `norad_q2_1000to10000` | 2,500 | `DIS/DJANGOH4.6.21-1.0/NC/noRad/ep/18x275/q2_1000to10000` |
| ep | 18x275 | `rad_q2_1to10` | 2,500 | `DIS/DJANGOH4.6.21-1.0/NC/Rad/ep/18x275/q2_1to10` |
| ep | 18x275 | `rad_q2_10to100` | 2,500 | `DIS/DJANGOH4.6.21-1.0/NC/Rad/ep/18x275/q2_10to100` |
| ep | 18x275 | `rad_q2_100to1000` | 2,500 | `DIS/DJANGOH4.6.21-1.0/NC/Rad/ep/18x275/q2_100to1000` |
| ep | 18x275 | `rad_q2_1000to10000` | 2,500 | `DIS/DJANGOH4.6.21-1.0/NC/Rad/ep/18x275/q2_1000to10000` |

### dis_cc_py8

Charged-current DIS. Generator: Pythia 8.

Q² threshold samples (`minq2_N`: Q² > N GeV²)

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 10x100 | `minq2_100` | 10,000 | `DIS/CC/10x100/minQ2=100` |
| ep | 10x100 | `minq2_1000` | 10,000 | `DIS/CC/10x100/minQ2=1000` |
| ep | 10x275 | `minq2_100` | 10,000 | `DIS/CC/10x275/minQ2=100` |
| ep | 10x275 | `minq2_1000` | 10,000 | `DIS/CC/10x275/minQ2=1000` |
| ep | 18x275 | `minq2_100` | 10,000 | `DIS/CC/18x275/minQ2=100` |
| ep | 18x275 | `minq2_1000` | 10,000 | `DIS/CC/18x275/minQ2=1000` |

### dis_cc_djangoh_rad

Charged-current DIS with QED radiation, polarised proton. Generator: DJANGOH 4.6.10.

`pminus_` / `pplus_`: proton helicity, then the Q² range

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 9x275 | `pminus_q2_100to1000` | 3,500 | `DIS/DJANGOH4.6.10-4.0/CC/Rad/eMinus-pMinus/9x275/q2_100to1000` |
| ep | 9x275 | `pminus_q2_1000to3000` | 3,500 | `DIS/DJANGOH4.6.10-4.0/CC/Rad/eMinus-pMinus/9x275/q2_1000to3000` |
| ep | 9x275 | `pminus_q2_3000to9000` | 3,500 | `DIS/DJANGOH4.6.10-4.0/CC/Rad/eMinus-pMinus/9x275/q2_3000to9000` |
| ep | 9x275 | `pplus_q2_100to1000` | 3,500 | `DIS/DJANGOH4.6.10-4.0/CC/Rad/eMinus-pPlus/9x275/q2_100to1000` |
| ep | 9x275 | `pplus_q2_1000to3000` | 3,500 | `DIS/DJANGOH4.6.10-4.0/CC/Rad/eMinus-pPlus/9x275/q2_1000to3000` |
| ep | 9x275 | `pplus_q2_3000to9000` | 3,500 | `DIS/DJANGOH4.6.10-4.0/CC/Rad/eMinus-pPlus/9x275/q2_3000to9000` |
| ep | 18x275 | `pminus_q2_100to1000` | 3,500 | `DIS/DJANGOH4.6.10-4.0/CC/Rad/eMinus-pMinus/18x275/q2_100to1000` |
| ep | 18x275 | `pminus_q2_1000to10000` | 3,500 | `DIS/DJANGOH4.6.10-4.0/CC/Rad/eMinus-pMinus/18x275/q2_1000to10000` |
| ep | 18x275 | `pminus_q2_10000to100000` | 3,500 | `DIS/DJANGOH4.6.10-4.0/CC/Rad/eMinus-pMinus/18x275/q2_10000to100000` |
| ep | 18x275 | `pplus_q2_100to1000` | 3,500 | `DIS/DJANGOH4.6.10-4.0/CC/Rad/eMinus-pPlus/18x275/q2_100to1000` |
| ep | 18x275 | `pplus_q2_1000to10000` | 3,500 | `DIS/DJANGOH4.6.10-4.0/CC/Rad/eMinus-pPlus/18x275/q2_1000to10000` |
| ep | 18x275 | `pplus_q2_10000to100000` | 3,500 | `DIS/DJANGOH4.6.10-4.0/CC/Rad/eMinus-pPlus/18x275/q2_10000to100000` |

### dis_beagle

Inclusive DIS on nuclei. Generator: BeAGLE 1.03.02.

eAu in Q² ranges; eH2 (deuteron beam) with the struck nucleon in the cut name (`en_` neutron, `ep_` proton)

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| eAu | 9x100 | `q2_1to10` | 6,750 | `DIS/BeAGLE1.03.02-3.1/eAu/9x100/q2_1to10` |
| eAu | 9x100 | `q2_10to100` | 6,750 | `DIS/BeAGLE1.03.02-3.1/eAu/9x100/q2_10to100` |
| eAu | 9x100 | `q2_100to10000` | 6,750 | `DIS/BeAGLE1.03.02-3.1/eAu/9x100/q2_100to10000` |
| eH2 | 9x130 | `en_q2_1to1000` | 10,000 | `DIS/BeAGLE1.03.02-3.1/eH2/en/9x130/q2_1to1000` |
| eH2 | 9x130 | `ep_q2_1to1000` | 10,000 | `DIS/BeAGLE1.03.02-3.1/eH2/ep/9x130/q2_1to1000` |

### sidis_py6

Semi-inclusive DIS and minimum-bias photoproduction. Generator: Pythia 6 (pythia6-eic).

`q2_0to1` is minimum-bias photoproduction; ep and en (electron-neutron) samples

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 10x100 | `q2_0to1` | 4,000 | `SIDIS/pythia6-eic/1.0.0/10x100/q2_0to1` |
| ep | 10x100 | `q2_1to10` | 4,000 | `SIDIS/pythia6-eic/1.2.0/ep_noradcor/10x100/q2_1to10` |
| ep | 10x100 | `q2_10to100` | 4,000 | `SIDIS/pythia6-eic/1.2.0/ep_noradcor/10x100/q2_10to100` |
| ep | 10x100 | `q2_100to1000` | 4,000 | `SIDIS/pythia6-eic/1.2.0/ep_noradcor/10x100/q2_100to1000` |
| ep | 10x100 | `q2_1000to100000` | 4,000 | `SIDIS/pythia6-eic/1.2.0/ep_noradcor/10x100/q2_1000to100000` |
| en | 10x100 | `q2_1to10` | 5,000 | `SIDIS/pythia6-eic/1.1.0/en_noradcor/10x100/q2_1to10` |
| en | 10x100 | `q2_10to100` | 5,000 | `SIDIS/pythia6-eic/1.1.0/en_noradcor/10x100/q2_10to100` |
| en | 10x100 | `q2_100to1000` | 5,000 | `SIDIS/pythia6-eic/1.1.0/en_noradcor/10x100/q2_100to1000` |
| en | 10x100 | `q2_1000to100000` | 5,000 | `SIDIS/pythia6-eic/1.1.0/en_noradcor/10x100/q2_1000to100000` |
| ep | 9x130 | `q2_0to1` | 4,000 | `SIDIS/pythia6-eic/1.3.0/ep_noradcor/9x130/q2_0to1` |
| ep | 9x130 | `q2_1to10` | 4,000 | `SIDIS/pythia6-eic/1.3.0/ep_noradcor/9x130/q2_1to10` |
| ep | 9x130 | `q2_10to100` | 4,000 | `SIDIS/pythia6-eic/1.3.0/ep_noradcor/9x130/q2_10to100` |
| ep | 9x130 | `q2_100to1000` | 4,000 | `SIDIS/pythia6-eic/1.3.0/ep_noradcor/9x130/q2_100to1000` |
| ep | 9x130 | `q2_1000to100000` | 4,000 | `SIDIS/pythia6-eic/1.3.0/ep_noradcor/9x130/q2_1000to100000` |
| ep | 9x275 | `q2_0to1` | 4,000 | `SIDIS/pythia6-eic/1.3.0/ep_noradcor/9x275/q2_0to1` |
| ep | 9x275 | `q2_1to10` | 4,000 | `SIDIS/pythia6-eic/1.3.0/ep_noradcor/9x275/q2_1to10` |
| ep | 9x275 | `q2_10to100` | 4,000 | `SIDIS/pythia6-eic/1.3.0/ep_noradcor/9x275/q2_10to100` |
| ep | 9x275 | `q2_100to1000` | 4,000 | `SIDIS/pythia6-eic/1.3.0/ep_noradcor/9x275/q2_100to1000` |
| ep | 9x275 | `q2_1000to100000` | 4,000 | `SIDIS/pythia6-eic/1.3.0/ep_noradcor/9x275/q2_1000to100000` |
| ep | 18x275 | `q2_0to1` | 4,000 | `SIDIS/pythia6-eic/1.2.0/ep_noradcor/18x275/q2_0to1` |
| ep | 18x275 | `q2_1to10` | 4,000 | `SIDIS/pythia6-eic/1.2.0/ep_noradcor/18x275/q2_1to10` |
| ep | 18x275 | `q2_10to100` | 4,000 | `SIDIS/pythia6-eic/1.2.0/ep_noradcor/18x275/q2_10to100` |
| ep | 18x275 | `q2_100to1000` | 4,000 | `SIDIS/pythia6-eic/1.2.0/ep_noradcor/18x275/q2_100to1000` |
| ep | 18x275 | `q2_1000to100000` | 4,000 | `SIDIS/pythia6-eic/1.2.0/ep_noradcor/18x275/q2_1000to100000` |
| en | 18x275 | `q2_1to10` | 5,000 | `SIDIS/pythia6-eic/1.1.0/en_noradcor/18x275/q2_1to10` |
| en | 18x275 | `q2_10to100` | 5,000 | `SIDIS/pythia6-eic/1.1.0/en_noradcor/18x275/q2_10to100` |
| en | 18x275 | `q2_100to1000` | 5,000 | `SIDIS/pythia6-eic/1.1.0/en_noradcor/18x275/q2_100to1000` |
| en | 18x275 | `q2_1000to100000` | 5,000 | `SIDIS/pythia6-eic/1.1.0/en_noradcor/18x275/q2_1000to100000` |

### sidis_py6ip6

Semi-inclusive DIS, the older Q²-binned set. Generator: Pythia 6 (IP6-era files).

The Q² range is taken from the generator file name

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 10x100 | `q2_1to10` | 5,000 | `SIDIS/pythia6/ep_10x100/hepmc_ip6/noradcor/ep_noradcor.10x100_q2_1_10_run*.hepmc3.tree.root` |
| ep | 10x100 | `q2_10to100` | 5,000 | `SIDIS/pythia6/ep_10x100/hepmc_ip6/noradcor/ep_noradcor.10x100_q2_10_100_run*.hepmc3.tree.root` |
| ep | 10x100 | `q2_100to1000` | 5,000 | `SIDIS/pythia6/ep_10x100/hepmc_ip6/noradcor/ep_noradcor.10x100_q2_100_1000_run*.hepmc3.tree.root` |
| ep | 10x100 | `q2_1000to100000` | 5,000 | `SIDIS/pythia6/ep_10x100/hepmc_ip6/noradcor/ep_noradcor.10x100_q2_1000_100000_run*.hepmc3.tree.root` |
| ep | 18x275 | `q2_0to1` | 4,000 | `SIDIS/pythia6/ep_18x275/hepmc_ip6/noradcor/ep_noradcor.18x275_q2_0_1_run*.hepmc3.tree.root` |
| ep | 18x275 | `q2_1to10` | 4,000 | `SIDIS/pythia6/ep_18x275/hepmc_ip6/noradcor/ep_noradcor.18x275_q2_1_10_run*.hepmc3.tree.root` |
| ep | 18x275 | `q2_10to100` | 4,000 | `SIDIS/pythia6/ep_18x275/hepmc_ip6/noradcor/ep_noradcor.18x275_q2_10_100_run*.hepmc3.tree.root` |
| ep | 18x275 | `q2_100to1000` | 4,000 | `SIDIS/pythia6/ep_18x275/hepmc_ip6/noradcor/ep_noradcor.18x275_q2_100_1000_run*.hepmc3.tree.root` |
| ep | 18x275 | `q2_1000to100000` | 4,000 | `SIDIS/pythia6/ep_18x275/hepmc_ip6/noradcor/ep_noradcor.18x275_q2_1000_100000_run*.hepmc3.tree.root` |

### sidis_py6_lhapdf

Semi-inclusive DIS with LHAPDF parton densities. Generator: Pythia 6 + LHAPDF.

eAu with EPPS16 nuclear parton densities; cuts are Bjorken-x ranges

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| eAu | 9x100 | `x_1e-4to1e-3` | 7,000 | `SIDIS/pythia6-lhapdf/1.1.0/eAu_EPPS16_noradcor/9x100/x_1e-4to1e-3` |
| eAu | 9x100 | `x_1e-3to1e-2` | 7,000 | `SIDIS/pythia6-lhapdf/1.1.0/eAu_EPPS16_noradcor/9x100/x_1e-3to1e-2` |
| eAu | 9x100 | `x_1e-2to1e-1` | 7,000 | `SIDIS/pythia6-lhapdf/1.1.0/eAu_EPPS16_noradcor/9x100/x_1e-2to1e-1` |
| ep | 9x130 | `x_1e-4to1e-3` | 7,000 | `SIDIS/pythia6-lhapdf/1.1.0/ep_noradcor/9x130/x_1e-4to1e-3` |
| ep | 9x130 | `x_1e-3to1e-2` | 7,000 | `SIDIS/pythia6-lhapdf/1.1.0/ep_noradcor/9x130/x_1e-3to1e-2` |
| ep | 9x130 | `x_1e-2to1e-1` | 7,000 | `SIDIS/pythia6-lhapdf/1.1.0/ep_noradcor/9x130/x_1e-2to1e-1` |

### sidis_d0_py8

Open charm: D⁰ production. Generator: Pythia 8 (HFsim at 9x130 and 9x275).

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 10x100 | `q2_1` | 10,000 | `SIDIS/D0_ABCONV/pythia8.306-1.1/10x100/q2_1/hiDiv` |
| ep | 10x100 | `q2_100` | 10,000 | `SIDIS/D0_ABCONV/pythia8.306-1.1/10x100/q2_100/hiDiv` |
| ep | 9x130 | `q2_1` | 20,000 | `SIDIS/D0_ABCONV/HFsim-PYTHIA/pythia8.316-1.0/ep/9x130/q2_1` |
| ep | 9x275 | `q2_1` | 20,000 | `SIDIS/D0_ABCONV/HFsim-PYTHIA/pythia8.316-1.0/ep/9x275/q2_1` |
| ep | 18x275 | `all` | 20,000 | `SIDIS/D0_ABCONV/pythia8.306-1.0/18x275/hiDiv` |

### sidis_d0_beagle

Open charm in nuclei: D⁰ production. Generator: BeAGLE (HFsim).

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| eAu | 9x100 | `q2_1` | 20,000 | `SIDIS/D0_ABCONV/HFsim-BeAGLE/BeAGLE1.03.02-1.0/eAu/9x100/q2_1` |

### sidis_ds_py8

Open charm: D_s production. Generator: Pythia 8 (HFsim).

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 9x275 | `q2_1` | 20,000 | `SIDIS/Ds_ABCONV/HFsim-PYTHIA/pythia8.316-1.1/ep/9x275/q2_1` |

### sidis_ds_beagle

Open charm in nuclei: D_s production. Generator: BeAGLE (HFsim).

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| eAu | 9x100 | `q2_1` | 20,000 | `SIDIS/Ds_ABCONV/HFsim-BeAGLE/BeAGLE1.03.02-1.0/eAu/9x100/q2_1` |

### sidis_lamc_py8

Charmed baryon: Λ_c production. Generator: Pythia 8 (HFsim).

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 10x100 | `q2_1to10000` | 20,000 | `SIDIS/Lc_ABCONV/HFsim-PYTHIA/pythia8.306-1.2/ep/10x100/q2_1to10000/hiDiv` |
| ep | 9x275 | `q2_1` | 20,000 | `SIDIS/Lc_ABCONV/HFsim-PYTHIA/pythia8.316-1.0/ep/9x275/q2_1` |

### sidis_lamc_beagle

Charmed baryon in nuclei: Λ_c production. Generator: BeAGLE (HFsim).

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| eAu | 9x100 | `q2_1` | 20,000 | `SIDIS/Lc_ABCONV/HFsim-BeAGLE/BeAGLE1.03.02-1.0/eAu/9x100/q2_1` |

### sidis_lam_py8

Λ hyperon production. Generator: Pythia 8.306.

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 18x275 | `all` | 20,000 | `SIDIS/Lambda_ABCONV/pythia8.306-1.0/18x275/hiDiv` |

### sidis_dijet_py6

Dijets from photon-gluon fusion. Generator: Pythia 6.428 (dijet).

`pgf_`: photon-gluon fusion, without radiative corrections

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 18x275 | `pgf_q2_1to20000` | 20,000 | `SIDIS/DIJET_ABCONV/pythia6.428-dijet-v1.0/PGF/noRC/ep/18x275/q2_1to20000` |

### ddis_rapgap

Diffractive DIS. Generator: RAPGAP 3.310.

`norad` without QED radiation, `ewrad` with electroweak radiation

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 10x100 | `norad` | 20,000 | `DDIS/rapgap3.310-1.0/noRad/ep/10x100` |
| ep | 9x130 | `norad_q2_5to1e8` | 10,000 | `DDIS/rapgap3.310-2.0/noRad/ep/9x130/q2_5to1e8` |
| ep | 9x130 | `ewrad_q2_5to1e8` | 10,000 | `DDIS/rapgap3.310-2.0/ewRad/ep/9x130/q2_5to1e8` |
| ep | 9x275 | `norad_q2_5to1e8` | 10,000 | `DDIS/rapgap3.310-2.0/noRad/ep/9x275/q2_5to1e8` |
| ep | 9x275 | `ewrad_q2_5to1e8` | 10,000 | `DDIS/rapgap3.310-2.0/ewRad/ep/9x275/q2_5to1e8` |

### diff_jpsi_lager

Diffractive J/ψ production on the proton. Generator: lAger.

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 10x100 | `all` | 20,000 | `EXCLUSIVE/DIFFRACTIVE_JPSI_ABCONV/lAger3.6.1-1.0/10x100/hiAcc` |
| ep | 9x130 | `all` | 20,000 | `EXCLUSIVE/DIFFRACTIVE_JPSI_ABCONV/lAger3.7.0-1.1/9x130/hiAcc` |
| ep | 9x275 | `all` | 20,000 | `EXCLUSIVE/DIFFRACTIVE_JPSI_ABCONV/lAger3.7.0-1.1/9x275/hiAcc` |
| ep | 18x275 | `all` | 20,000 | `EXCLUSIVE/DIFFRACTIVE_JPSI_ABCONV/lAger3.6.1-1.0/18x275/hiAcc` |

### diff_phi_sartre

Coherent φ → K⁺K⁻ on gold. Generator: Sartre 1.39.

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| eAu | 9x100 | `q2_1to10` | 20,000 | `EXCLUSIVE/DIFFRACTIVE_PHI_ABCONV/sartre1.39-1.3/eAu/coherent/bsat/9x100/q2_1to10` |

### diff_rho_sartre

Coherent ρ on gold. Generator: Sartre 1.39.

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| eAu | 9x100 | `q2_1to10` | 20,000 | `EXCLUSIVE/DIFFRACTIVE_RHO_ABCONV/sartre1.39-1.4/eAu/coherent/bsat/9x100/q2_1to10` |

### diff_phi_beagle

Diffractive φ on gold. Generator: BeAGLE 1.03.02.

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| eAu | 9x100 | `q2_1to10000` | 20,000 | `EXCLUSIVE/DIFFRACTIVE_PHI_ABCONV/BeAGLE1.03.02-3.1/eAu/9x100/q2_1to10000` |

### demp_pip_dempgen

Deep exclusive π⁺ production: e p → e′ π⁺ n. Generator: DEMPgen.

Cuts are Q² ranges in GeV² (`q2_3_10` = 3 to 10)

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 10x100 | `q2_3_10` | 7,000 | `EXCLUSIVE/DEMP/DEMPgen-1.2.2/10x100/q2_3_10/pi+` |
| ep | 10x100 | `q2_10_20` | 7,000 | `EXCLUSIVE/DEMP/DEMPgen-1.2.2/10x100/q2_10_20/pi+` |
| ep | 10x100 | `q2_20_35` | 7,000 | `EXCLUSIVE/DEMP/DEMPgen-1.2.2/10x100/q2_20_35/pi+` |
| ep | 9x130 | `q2_3_10` | 7,000 | `EXCLUSIVE/DEMP/DEMPgen-1.2.5/9x130/q2_3_10/pi+` |
| ep | 9x130 | `q2_10_20` | 7,000 | `EXCLUSIVE/DEMP/DEMPgen-1.2.5/9x130/q2_10_20/pi+` |
| ep | 9x130 | `q2_20_35` | 7,000 | `EXCLUSIVE/DEMP/DEMPgen-1.2.5/9x130/q2_20_35/pi+` |
| ep | 9x275 | `q2_3_10` | 7,000 | `EXCLUSIVE/DEMP/DEMPgen-1.2.5/9x275/q2_3_10/pi+` |
| ep | 9x275 | `q2_10_20` | 7,000 | `EXCLUSIVE/DEMP/DEMPgen-1.2.5/9x275/q2_10_20/pi+` |
| ep | 9x275 | `q2_20_35` | 7,000 | `EXCLUSIVE/DEMP/DEMPgen-1.2.5/9x275/q2_20_35/pi+` |
| ep | 18x275 | `q2_10_20` | 7,000 | `EXCLUSIVE/DEMP/DEMPgen-1.2.2/18x275/q2_10_20/pi+` |
| ep | 18x275 | `q2_20_35` | 7,000 | `EXCLUSIVE/DEMP/DEMPgen-1.2.2/18x275/q2_20_35/pi+` |

### demp_klam_dempgen

Deep exclusive K⁺Λ production. Generator: DEMPgen.

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 10x100 | `all` | 20,000 | `EXCLUSIVE/DEMP/DEMPgen-1.2.0/10x100/K+Lambda` |
| ep | 10x130 | `q2_3_10` | 7,000 | `EXCLUSIVE/DEMP/DEMPgen-1.2.3/10x130/q2_3_10/K+Lambda` |
| ep | 10x130 | `q2_10_20` | 7,000 | `EXCLUSIVE/DEMP/DEMPgen-1.2.3/10x130/q2_10_20/K+Lambda` |
| ep | 10x130 | `q2_20_35` | 7,000 | `EXCLUSIVE/DEMP/DEMPgen-1.2.3/10x130/q2_20_35/K+Lambda` |
| ep | 18x275 | `all` | 20,000 | `EXCLUSIVE/DEMP/DEMPgen-1.2.0/18x275/K+Lambda` |

### demp_ksig0_dempgen

Deep exclusive K⁺Σ⁰ production. Generator: DEMPgen.

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 10x100 | `all` | 20,000 | `EXCLUSIVE/DEMP/DEMPgen-1.2.0/10x100/K+Sigma0` |
| ep | 18x275 | `all` | 20,000 | `EXCLUSIVE/DEMP/DEMPgen-1.2.0/18x275/K+Sigma0` |

### msf_klam

Meson structure: K⁺Λ by the Sullivan process. Generator: eicMesonSFGen 1.0.0.

Only at 18x275 here; the other energies are in [campaign 2026-12](/ai-epic-background/campaign_2026-12/)

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 18x275 | `all` | 20,000 | `EXCLUSIVE/MESON_SF_ABCONV/eicMesonSFGen-1.0.0/ep/18x275` |

### dvcs_legacy

Deeply virtual Compton scattering (DVCS). Generator: the legacy DVCS generator.

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 10x100 | `all` | 20,000 | `EXCLUSIVE/DVCS_ABCONV/10x100/DVCS.1.ab.hiDiv.10x100.hepmc3.tree.root` |
| ep | 18x275 | `all` | 20,000 | `EXCLUSIVE/DVCS_ABCONV/18x275/DVCS.3.ab.hiDiv.18x275.hepmc3.tree.root` |

### dvcs_epic116

DVCS with Bethe-Heitler and their interference. Generator: EpIC 1.1.6.

`_minus` / `_plus`: beam helicity

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 10x100 | `q2_1_100_minus` | 10,000 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.6-1.2/10x100/q2_1_100/*_minus_abconv_*.hepmc3.tree.root` |
| ep | 10x100 | `q2_1_100_plus` | 10,000 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.6-1.2/10x100/q2_1_100/*_plus_abconv_*.hepmc3.tree.root` |
| ep | 10x130 | `q2_1_100_minus` | 10,000 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.6-1.2/10x130/q2_1_100/*_minus_abconv_*.hepmc3.tree.root` |
| ep | 10x130 | `q2_1_100_plus` | 10,000 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.6-1.2/10x130/q2_1_100/*_plus_abconv_*.hepmc3.tree.root` |
| ep | 18x275 | `q2_1_100_minus` | 10,000 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.6-1.2/18x275/q2_1_100/*_minus_abconv_*.hepmc3.tree.root` |
| ep | 18x275 | `q2_1_100_plus` | 10,000 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.6-1.2/18x275/q2_1_100/*_plus_abconv_*.hepmc3.tree.root` |

### dvcs_epic118_dvcs

DVCS alone. Generator: EpIC 1.1.8.

Cut suffix: beam polarisations, explained in [The parts](#the-parts)

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 9x130 | `q2_1_100_emhLm` | 10,000 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.8-1.4/DVCS_ONLY/9x130/q2_1_100/emhLm` |
| ep | 9x130 | `q2_1_100_emhTm` | 10,000 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.8-1.4/DVCS_ONLY/9x130/q2_1_100/emhTm` |
| ep | 9x275 | `q2_1_100_emhLm` | 10,000 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.8-1.4/DVCS_ONLY/9x275/q2_1_100/emhLm` |
| ep | 9x275 | `q2_1_100_emhTm` | 10,000 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.8-1.4/DVCS_ONLY/9x275/q2_1_100/emhTm` |

### dvcs_epic118_bh

Bethe-Heitler alone. Generator: EpIC 1.1.8.

Cut suffix: beam polarisations, explained in [The parts](#the-parts)

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 9x130 | `q2_1_100_emhLm` | 10,000 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.8-1.4/BH_ONLY/9x130/q2_1_100/emhLm` |
| ep | 9x130 | `q2_1_100_emhTm` | 10,000 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.8-1.4/BH_ONLY/9x130/q2_1_100/emhTm` |
| ep | 9x275 | `q2_1_100_emhLm` | 10,000 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.8-1.4/BH_ONLY/9x275/q2_1_100/emhLm` |
| ep | 9x275 | `q2_1_100_emhTm` | 10,000 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.8-1.4/BH_ONLY/9x275/q2_1_100/emhTm` |

### dvcs_epic118_int

DVCS with Bethe-Heitler and their interference. Generator: EpIC 1.1.8.

Cut suffix: beam polarisations, explained in [The parts](#the-parts)

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 9x130 | `q2_1_100_emhLm` | 2,500 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.8-1.4/DVCS_BH/9x130/q2_1_100/emhLm` |
| ep | 9x130 | `q2_1_100_emhLp` | 2,500 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.8-1.4/DVCS_BH/9x130/q2_1_100/emhLp` |
| ep | 9x130 | `q2_1_100_emhTm` | 2,500 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.8-1.4/DVCS_BH/9x130/q2_1_100/emhTm` |
| ep | 9x130 | `q2_1_100_emhTp` | 2,500 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.8-1.4/DVCS_BH/9x130/q2_1_100/emhTp` |
| ep | 9x130 | `q2_1_100_ephLm` | 2,500 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.8-1.4/DVCS_BH/9x130/q2_1_100/ephLm` |
| ep | 9x130 | `q2_1_100_ephLp` | 2,500 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.8-1.4/DVCS_BH/9x130/q2_1_100/ephLp` |
| ep | 9x130 | `q2_1_100_ephTm` | 2,500 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.8-1.4/DVCS_BH/9x130/q2_1_100/ephTm` |
| ep | 9x130 | `q2_1_100_ephTp` | 2,500 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.8-1.4/DVCS_BH/9x130/q2_1_100/ephTp` |
| ep | 9x275 | `q2_1_100_emhLm` | 2,500 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.8-1.4/DVCS_BH/9x275/q2_1_100/emhLm` |
| ep | 9x275 | `q2_1_100_emhLp` | 2,500 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.8-1.4/DVCS_BH/9x275/q2_1_100/emhLp` |
| ep | 9x275 | `q2_1_100_emhTm` | 2,500 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.8-1.4/DVCS_BH/9x275/q2_1_100/emhTm` |
| ep | 9x275 | `q2_1_100_emhTp` | 2,500 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.8-1.4/DVCS_BH/9x275/q2_1_100/emhTp` |
| ep | 9x275 | `q2_1_100_ephLm` | 2,500 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.8-1.4/DVCS_BH/9x275/q2_1_100/ephLm` |
| ep | 9x275 | `q2_1_100_ephLp` | 2,500 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.8-1.4/DVCS_BH/9x275/q2_1_100/ephLp` |
| ep | 9x275 | `q2_1_100_ephTm` | 2,500 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.8-1.4/DVCS_BH/9x275/q2_1_100/ephTm` |
| ep | 9x275 | `q2_1_100_ephTp` | 2,500 | `EXCLUSIVE/DVCS_ABCONV/EpIC_v1.1.8-1.4/DVCS_BH/9x275/q2_1_100/ephTp` |

### dvcs_epic

DVCS on the deuteron. Generator: EpIC.

eD; text files with undefined momenta in 5 of 20,000 events, removed before simulation

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| eD | 10x100 | `all` | 20,000 | `(cleaned copy of) EXCLUSIVE/DVCSD_ABCONV/10x100/DVCS-eD-ab-hiDiv-10x100.hepmc` |

### ddvcs_epic

Double DVCS, lepton pair decaying to e⁺e⁻. Generator: EpIC 1.1.6.

`_hminus` / `_hplus`: beam helicity

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 10x130 | `q2_0_10_hminus` | 10,000 | `EXCLUSIVE/DDVCS_ABCONV/EpIC1.1.6-1.1/10x130/q2_0_10/edecay/hminus` |
| ep | 10x130 | `q2_0_10_hplus` | 10,000 | `EXCLUSIVE/DDVCS_ABCONV/EpIC1.1.6-1.1/10x130/q2_0_10/edecay/hplus` |
| ep | 18x275 | `q2_0_10_hminus` | 10,000 | `EXCLUSIVE/DDVCS_ABCONV/EpIC1.1.6-1.0/18x275/q2_0_10/edecay/hminus` |
| ep | 18x275 | `q2_0_10_hplus` | 10,000 | `EXCLUSIVE/DDVCS_ABCONV/EpIC1.1.6-1.0/18x275/q2_0_10/edecay/hplus` |

### dvmp_pi0_epic

Deeply virtual π⁰ production. Generator: EpIC.

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 10x100 | `all` | 20,000 | `EXCLUSIVE/DVMP/EpIC1.0.0-1.1` |
| ep | 9x130 | `q2_1_1000` | 20,000 | `EXCLUSIVE/DVMP/EpIC1.1.8-1.0/unpolarised/9x130/q2_1_1000` |
| ep | 9x275 | `q2_1_1000` | 20,000 | `EXCLUSIVE/DVMP/EpIC1.1.8-1.0/unpolarised/9x275/hiDiv/q2_1_1000` |
| ep | 18x275 | `q2_1_1000` | 20,000 | `EXCLUSIVE/DVMP/EpIC1.1.6-1.1/unpolarised/18x275/q2_1_1000` |

### dvmp_jpsi_mumu_lager

Exclusive J/ψ → μ⁺μ⁻. Generator: lAger 3.6.1.

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 9x130 | `q2_1to50` | 20,000 | `EXCLUSIVE/DVMP/JPsi_MuMu_ABCONV/lAger3.6.1-1.1/9x130/q2_1to50` |
| ep | 9x275 | `q2_1to50` | 20,000 | `EXCLUSIVE/DVMP/JPsi_MuMu_ABCONV/lAger3.6.1-1.1/9x275/q2_1to50` |
| ep | 18x275 | `q2_1to50` | 20,000 | `EXCLUSIVE/DVMP/JPsi_MuMu_ABCONV/lAger3.6.1-1.0/18x275/q2_1to50` |

### dvmp_lager_legacy

Exclusive Υ production. Generator: lAger (legacy files).

Cut = decay channel: `electron` (e⁺e⁻) or `muon` (μ⁺μ⁻)

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 10x100 | `electron` | 10,000 | `EXCLUSIVE/DVMP/lAger/lager-vmp-25mrad.upsilon-10on100.4pi.disp-ups-87-electron.run00001-lumi1000.hepmc` |
| ep | 10x100 | `muon` | 10,000 | `EXCLUSIVE/DVMP/lAger/lager-vmp-25mrad.upsilon-10on100.4pi.disp-ups-87-muon.run00001-lumi1000.hepmc` |
| ep | 18x275 | `electron` | 10,000 | `EXCLUSIVE/DVMP/lAger/lager-vmp-25mrad.upsilon-18on275.4pi.disp-ups-87-electron.run00001-lumi1000.hepmc` |
| ep | 18x275 | `muon` | 10,000 | `EXCLUSIVE/DVMP/lAger/lager-vmp-25mrad.upsilon-18on275.4pi.disp-ups-87-muon.run00001-lumi1000.hepmc` |

### tcs_bh_tcsgen

Timelike Compton scattering with Bethe-Heitler. Generator: TCS generator.

`hel_minus` / `hel_plus`: beam helicity

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 10x100 | `hel_minus` | 10,000 | `EXCLUSIVE/TCS_ABCONV/10x100/hel_minus/tcs_bh_int_ab_hiAcc_10x100_hel_minus_[0-9].hepmc3.tree.root` |
| ep | 10x100 | `hel_plus` | 10,000 | `EXCLUSIVE/TCS_ABCONV/10x100/hel_plus/tcs_bh_int_ab_hiAcc_10x100_hel_plus_[0-9].hepmc3.tree.root` |
| ep | 18x275 | `hel_minus` | 10,000 | `EXCLUSIVE/TCS_ABCONV/18x275/hel_minus/tcs_bh_int_ab_hiDiv_18x275_hel_minus_[0-9].hepmc3.tree.root` |
| ep | 18x275 | `hel_plus` | 10,000 | `EXCLUSIVE/TCS_ABCONV/18x275/hel_plus/tcs_bh_int_ab_hiDiv_18x275_hel_plus_[0-9].hepmc3.tree.root` |

### excl_rho_slight

Exclusive ρ → π⁺π⁻. Generator: SLIGHT.

Text files; 2.3—2.6 % of the events had undefined momenta and were removed

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 10x100 | `q2_0to1` | 20,000 | `(cleaned copy of) EXCLUSIVE/RHO_ABCONV/slight_10x100_Q2of0to1_rho2Pions_ab_hiAcc_*.hepmc` |

### excl_omega_slight

Exclusive ω photoproduction. Generator: SLIGHT.

Text files; up to 1.9 % of the events had undefined momenta and were removed

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 18x275 | `q2_0to1` | 10,000 | `(cleaned copy of) EXCLUSIVE/OMEGA_ABCONV/slight_18x275_Q2of0to1_omegaNeutralDecay_ab_hiDiv_[0-9][0-9].hepmc` |
| ep | 18x275 | `q2_1to5` | 10,000 | `(cleaned copy of) EXCLUSIVE/OMEGA_ABCONV/slight_18x275_Q2of1to5_omegaNeutralDecay_ab_hiDiv_[0-9][0-9].hepmc` |

### uch_rho_slight

u-channel ρ production. Generator: SLIGHT / GENEX.

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 10x100 | `q2_0to10` | 20,000 | `EXCLUSIVE/UCHANNEL_RHO/10x100` |

### uch_pi0_slight

u-channel π⁰ production. Generator: SLIGHT.

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 18x275 | `q2_0to10` | 20,000 | `EXCLUSIVE/UCHANNEL_PI0/18x275` |

### photo_jpsi_estarlight

Coherent J/ψ photoproduction. Generator: eSTARlight 1.3.0.

Cut = decay channel: `edecay` (e⁺e⁻) or `mudecay` (μ⁺μ⁻)

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 18x275 | `edecay` | 10,000 | `EXCLUSIVE/PHOTOPRODUCTION_JPSI_ABCONV/coherent_ep/eSTARlight1.3.0-1.0/18x275/q2_nocut/edecay` |
| ep | 18x275 | `mudecay` | 10,000 | `EXCLUSIVE/PHOTOPRODUCTION_JPSI_ABCONV/coherent_ep/eSTARlight1.3.0-1.0/18x275/q2_nocut/mudecay` |

### photo_upsilon1s_estarlight

Υ(1S) photoproduction near threshold. Generator: eSTARlight 1.3.0.

`q2_0to0p01`: Q² below 0.01 GeV²

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 9x130 | `q2_0to0p01` | 20,000 | `EXCLUSIVE/UPSILON_ABCONV/eSTARlight1.3.0-1.0/Upsilon1S/9x130/q2_0to0.01/hiAcc` |
| ep | 9x275 | `q2_0to0p01` | 20,000 | `EXCLUSIVE/UPSILON_ABCONV/eSTARlight1.3.0-1.0/Upsilon1S/9x275/q2_0to0.01/hiDiv` |
| ep | 18x275 | `all` | 10,000 | `EXCLUSIVE/UPSILON_ABCONV/upsilon1sphoto_ab_hiDiv_18x275_NEW.hepmc3.tree.root` |

### photo_upsilon2s_estarlight

Υ(2S) photoproduction near threshold. Generator: eSTARlight 1.3.0.

`q2_0to0p01`: Q² below 0.01 GeV²

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 9x130 | `q2_0to0p01` | 20,000 | `EXCLUSIVE/UPSILON_ABCONV/eSTARlight1.3.0-1.0/Upsilon2S/9x130/q2_0to0.01/hiAcc` |
| ep | 9x275 | `q2_0to0p01` | 20,000 | `EXCLUSIVE/UPSILON_ABCONV/eSTARlight1.3.0-1.0/Upsilon2S/9x275/q2_0to0.01/hiDiv` |
| ep | 18x275 | `all` | 10,000 | `EXCLUSIVE/UPSILON_ABCONV/upsilon2sphoto_ab_hiDiv_18x275_NEW.hepmc3.tree.root` |

### photo_upsilon3s_estarlight

Υ(3S) photoproduction near threshold. Generator: eSTARlight 1.3.0.

`q2_0to0p01`: Q² below 0.01 GeV²

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 9x130 | `q2_0to0p01` | 20,000 | `EXCLUSIVE/UPSILON_ABCONV/eSTARlight1.3.0-1.0/Upsilon3S/9x130/q2_0to0.01/hiAcc` |
| ep | 9x275 | `q2_0to0p01` | 20,000 | `EXCLUSIVE/UPSILON_ABCONV/eSTARlight1.3.0-1.0/Upsilon3S/9x275/q2_0to0.01/hiDiv` |
| ep | 18x275 | `all` | 5,000 | `EXCLUSIVE/UPSILON_ABCONV/upsilon3sphoto_ab_hiDiv_18x275_NEW.hepmc3.tree.root` |

### spectro_psi2s

Spectroscopy: ψ(2S). Generator: dedicated generator.

File `psi2s_ab_hiDiv_10_100.hepmc`

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 10x100 | `all` | 20,000 | `EXCLUSIVE/SPECTROSCOPY_ABCONV/psi2s_ab_hiDiv_10_100.hepmc` |

### spectro_x

Spectroscopy: the X state of the spectroscopy sample. Generator: dedicated generator.

File `x_ab_hiDiv_10_100.hepmc`

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 10x100 | `all` | 20,000 | `EXCLUSIVE/SPECTROSCOPY_ABCONV/x_ab_hiDiv_10_100.hepmc` |

### spectro_y

Spectroscopy: the Y state of the spectroscopy sample. Generator: dedicated generator.

File `y_ab_hiDiv_10_100.hepmc`

| System | Beams | Cut | Collisions | Generator files (under `/cache/eic/EPIC/EVGEN/`) |
| --- | --- | --- | ---: | --- |
| ep | 10x100 | `all` | 20,000 | `EXCLUSIVE/SPECTROSCOPY_ABCONV/y_ab_hiDiv_10_100.hepmc` |
