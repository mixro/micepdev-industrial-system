// Builds src/data/landDots.json for the animated globe in the hero:
// an evenly spaced grid of dots over land, stored as run-length rows.
// Run: node scripts/generate-land-dots.mjs
//
// Output: { step, rows: [[lat, lonStep, [startCell, length, ...]], ...], tz: [[lat, lon], ...] }
// A row's dots sit at lon = -180 + (cell + 0.5) * lonStep.
import { readFileSync, writeFileSync } from 'node:fs';
import { feature } from 'topojson-client';
import { geoContains } from 'd3-geo';

const topo = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/countries-110m.json', import.meta.url)));
const land = feature(topo, topo.objects.land);
const tanzania = feature(topo, topo.objects.countries).features.find((c) => c.id === '834');

const STEP = 0.7; // degrees between rows
const rows = [];
const tz = [];
let count = 0;
for (let lat = -56; lat <= 78; lat += STEP) {
  const la = Math.round(lat * 100) / 100;
  const cells = Math.floor(360 / (STEP / Math.max(Math.cos((la * Math.PI) / 180), 0.15)));
  const lonStep = 360 / cells;
  const runs = [];
  let runStart = -1;
  for (let c = 0; c <= cells; c++) {
    const lon = -180 + (c + 0.5) * lonStep;
    const on = c < cells && geoContains(land, [lon, la]);
    if (on) {
      count++;
      if (runStart < 0) runStart = c;
      if (geoContains(tanzania, [lon, la])) tz.push([la, Math.round(lon * 100) / 100]);
    } else if (runStart >= 0) {
      runs.push(runStart, c - runStart);
      runStart = -1;
    }
  }
  if (runs.length) rows.push([la, Math.round(lonStep * 1e5) / 1e5, runs]);
}
writeFileSync(new URL('../src/data/landDots.json', import.meta.url), JSON.stringify({ step: STEP, rows, tz }));
console.log(`${count} land dots in ${rows.length} rows, ${tz.length} in Tanzania`);
