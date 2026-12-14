# EIC AI Background

Full-simulation pipeline, background mixing and CSV datasets for machine learning with
the ePIC detector at the Electron-Ion Collider.

## Scope

The project produces background-mixed ePIC simulations and converts them to flat CSV for
ML training and detector-occupancy studies. It has three parts:

1. **Simulation pipeline** —
   [JeffersonLab/msf-simulation-pipeline](https://github.com/JeffersonLab/msf-simulation-pipeline).
   Python scripts that generate SLURM job arrays for each stage of the ePIC chain
   (afterburner `abconv` → optional signal + background merge → `npsim` → `EICrecon` → CSV)
   on the JLab farm. Stages from the afterburner onward read dataset cards: YAML file lists
   made from a farm directory or, for official campaigns, from Rucio. One self-contained YAML config per
   campaign sets inputs, outputs, container image and converter roles.
2. **CSV conversion** — [sroai/eic2ai](https://github.com/sroai/eic2ai), a single-pass C++
   program (submodule of the pipeline). It reads each input once — the `.edm4eic.root` file
   and, for roles that need simulation hits, its paired `.edm4hep.root` — and writes every
   requested role
   (tracker hits, calorimeter hits, reco particles, DIS kinematics, …) as
   `<stem>.<role>.csv.zip`. It supersedes the per-role ROOT macros in the pipeline's
   `csv_convert/`: same rows, unified column names. `40_csv_convert.py` runs either one;
   a config selects eic2ai with `converter: eic2ai`, and the macros stay the default
   otherwise.
3. **Analyses** — earlier Python analyses on the CSVs, kept in the archived
   [eic/ai-epic-background](https://github.com/eic/ai-epic-background/tree/main/analyses)
   repository.

## Pipeline at a glance

```
generator HepMC
  → abconv (afterburner)        *.hepmc3.tree.root       stage 10
  → SignalBackgroundMerger      *.bg.hepmc3.tree.root    stage 11 (earlier background campaigns)
  → npsim                       *.edm4hep.root           stage 20 / 22
  → TimeframeBuilder frames     *.edm4hep.root           stage 13, pools from stage 23 (since 2026-11)
  → EICrecon                    *.edm4eic.root           stage 30
  → eic2ai or csv_convert       <stem>.<role>.csv(.zip)  40_csv_convert.py
```

Stage 11 mixes each signal event with the official ePIC background cocktails
(synchrotron radiation; electron-beam bremsstrahlung, Coulomb and Touschek; proton beam
gas) into a 2 µs timeframe with the
`SignalBackgroundMerger` binary from [eic/HEPMC_Merger](https://github.com/eic/HEPMC_Merger).
Its successor, [eic/TimeframeBuilder](https://github.com/eic/TimeframeBuilder), is being prepared
for ePIC production. The meson-structure campaigns since 2026-11 use it: stage 23 simulates
each background source alone, and stage 13 mixes those pools with the simulated signal into
frames after Geant4. The newest production is
[campaign 2026-12](/ai-epic-background/campaign_2026-12/): 100,000 K⁺Λ events per beam,
alone and in 200 ns and 2 µs frames, reconstructed and converted to CSV by eic2ai.
Details on the [Backgrounds](/ai-epic-background/background) page.

::: warning XRootD needs a 5.9+ client with TLS
JLab XRootD (`root://dtn2304.jlab.org:8443`) accepts only XRootD clients 5.9 and newer,
and the login runs over TLS, so the client needs a CA directory.
Check with `xrdcp --version`. `eic_xl` 26.06-stable and later work as shipped (5.9.1+,
`X509_CERT_DIR=/opt/local/certificates`; 26.10.0-stable: 5.9.2).
Both problems show as `Login failed: Got invalid login response`: an older client, or a
5.9 client without CA certificates (`XRD_LOGLEVEL=Debug` then prints
`Failed to initialize TLS context: CA directory does not exist`). For the second, set
`export X509_CERT_DIR=/etc/ssl/certs`. The old host `dtn-eic.jlab.org` is retired.
:::

## Pages

- [Full-Sim Pipeline](/ai-epic-background/full-sim-pipeline) — stages, job creator and
  campaign configs.
- [Backgrounds](/ai-epic-background/background) — the merge step, cocktails and
  generator-status offsets.
- [CSV Convert](/ai-epic-background/csv-convert) — eic2ai and the ROOT macros, roles and
  how to run them.
- [Data Format](/ai-epic-background/data-format) — column layout of every CSV role.
- [Available Datasets](/ai-epic-background/available-datasets) — our datasets for machine learning (SRO 26-12, meson structure K⁺Λ).
- [ePIC Official](/ai-epic-background/data) — official background-mixed datasets on Rucio.
- [CSV Datasets](/ai-epic-background/csv-datasets) — where the converted CSVs are,
  which converter wrote them and which roles each directory holds.
- [Campaign 2026-12](/ai-epic-background/campaign_2026-12/) — K⁺Λ signal, 200 ns and
  2 µs TimeframeBuilder frames: contents, paths, background pools, known gaps.
- [Generator Data Survey](/ai-epic-background/evgen-survey) — which process exists at
  which beam energy, with event counts and crossing-angle state.
- [AI / ML Datasets](/ai-epic-background/ai-datasets) — loading the CSVs in pandas, numpy
  and PyTorch.

## Repositories

| What | Repository |
| ---- | ---------- |
| Simulation pipeline, campaign configs, background cocktails, ROOT macros | [JeffersonLab/msf-simulation-pipeline](https://github.com/JeffersonLab/msf-simulation-pipeline) |
| `eic2ai` converter (submodule of the pipeline) | [sroai/eic2ai](https://github.com/sroai/eic2ai) |
| This website | [sroai/sroai.github.io](https://github.com/sroai/sroai.github.io) |
| Earlier analyses and documentation (archived) | [eic/ai-epic-background](https://github.com/eic/ai-epic-background) |
