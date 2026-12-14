---
aside: false
---

<script setup>
import { data as res } from './eicrecon-resolutions.data.mts'
</script>

# EICrecon Resolutions

Simulation (Geant4) gives every hit its exact time, position and deposited energy. EICrecon then **digitizes**
the hits: it smears them and applies thresholds the way the electronics would. Finally it **reconstructs** them,
attaching an uncertainty to each hit. This page lists the resolutions and thresholds that EICrecon
{{ res.eicrecon }} assumes for each detector. These are the values behind every CSV made from the
{{ res.image }} campaigns. Checked {{ res.checked }}.

The same content, with one entry per detector and the numbers as separate fields for scripts and AI tools, is in
[`eicrecon-resolutions.yaml`](https://github.com/sroai/sroai.github.io/blob/main/ai-epic-background/eicrecon-resolutions.yaml).

<div class="res-about">{{ res.about }}</div>

## How to read the tables

- **σ** is the Gaussian standard deviation that EICrecon draws the smearing from, unless the note says
  otherwise.
- **Time** is the smearing added to the Geant4 time of a hit.
- **Position**:
  - for trackers, the uncertainty stored with the hit, pitch/√12 of the readout cell (the hit sits at the cell
    centre);
  - for calorimeters, the cell itself.
- **Energy**:
  - for calorimeters, the relative resolution of one cell: σ/E = a/√E ⊕ b ⊕ c/E, terms added in quadrature, E in
    GeV;
  - for silicon, the deposit is summed per cell without smearing.
- **CSV** names the values to look for:
  - `trk_hit_system_name` in `trk_hits`;
  - `cal_hit_collection` in `cal_hits`.
- **Stored** shows what the CSV error columns actually hold, measured on the 2026-12 campaign files.
- The link under each detector name goes to the line in EICrecon {{ res.eicrecon }} that sets the value.

<template v-for="group in res.groups" :key="group.id">
  <h2 :id="group.id">{{ group.title }}</h2>
  <p v-if="group.text">{{ group.text }}</p>
  <div class="res-table">
  <table>
    <thead>
      <tr><th>Detector</th><th>Time σ</th><th>Position σ</th><th>Energy</th><th>Threshold</th></tr>
    </thead>
    <tbody>
      <template v-for="d in group.detectors" :key="d.name">
        <tr class="res-main">
          <td><strong>{{ d.name }}</strong>
            <div class="res-small">{{ d.algorithm }}</div>
            <div v-if="d.csv" class="res-small">CSV: <code>{{ d.csv }}</code></div>
            <div><a :href="d.source" target="_blank" class="res-small">{{ d.sourceLabel }}</a></div></td>
          <td>{{ d.time.text }}<div v-if="d.time.note" class="res-small">{{ d.time.note }}</div></td>
          <td>{{ d.position.text }}<div v-if="d.position.note" class="res-small">{{ d.position.note }}</div></td>
          <td>{{ d.energy.text }}<div v-if="d.energy.note" class="res-small">{{ d.energy.note }}</div></td>
          <td>{{ d.threshold.text }}<div v-if="d.threshold.note" class="res-small">{{ d.threshold.note }}</div></td>
        </tr>
        <tr v-if="d.other.length || d.stored || d.changed" class="res-sub">
          <td colspan="5" class="res-notes">
            <span v-for="o in d.other" :key="o">{{ o }}. </span>
            <span v-if="d.stored"><em>Stored:</em> {{ d.stored }}. </span>
            <span v-if="d.changed"><em>Changed:</em> {{ d.changed }}.</span>
          </td>
        </tr>
      </template>
    </tbody>
  </table>
  </div>
</template>

## How each algorithm applies its settings

<dl class="res-algos">
  <template v-for="a in res.algorithms" :key="a.name">
    <dt><code>{{ a.name }}</code> <a :href="a.source" target="_blank" class="res-small">{{ a.sourceLabel }}</a></dt>
    <dd>{{ a.text }}</dd>
  </template>
</dl>

<style>
.res-table { overflow-x: auto; }
.res-table table { font-size: 0.82em; }
.res-table td { vertical-align: top; }
.res-small { font-size: 0.85em; color: var(--vp-c-text-2); }
.res-table td { min-width: 7em; }
.res-table td:first-child { min-width: 12em; }
.res-sub td { border-top: none; padding-top: 0; font-size: 0.92em; color: var(--vp-c-text-2); }
.res-main td { border-bottom: none; }
.res-about { white-space: pre-line; }
.res-algos dd { margin: 0.2em 0 0.9em 1.2em; }
</style>
