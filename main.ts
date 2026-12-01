// Donut Duel: The 1 kg High-Protein Recipe — make.fun program/v1 entry.
// Writes one complete donut recipe for 1 kg of high-protein flour to
// /output/entry.txt (the grader reads exactly that file, 1-1000 chars).
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const RECIPE = [
  '1kg High-Protein Donuts (24 rings)',
  '',
  'Dough: 1kg high-protein flour, 12g instant yeast, 100g sugar, 4 eggs (200g), 400ml warm milk, 80g soft butter, 12g salt.',
  '',
  'Mix flour, yeast, sugar. Add eggs and milk; knead 10 minutes until smooth. Work in butter and salt; knead 8 minutes more until elastic and paper-thin.',
  '',
  'Cover, proof 60 minutes at 28°C until doubled. Roll 1.5cm thick, cut 8cm rings, proof 30 minutes more until puffy.',
  '',
  'Fry at 175°C, 60-90 seconds a side, until deep golden. Drain on a rack, never paper: crisp outside, soft inside.',
  '',
  'Glaze 1 — Vanilla: 200g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip while warm.',
  'Glaze 2 — Chocolate crunch: 150g dark chocolate melted with 30g butter; dip, scatter toasted hazelnuts.',
  '',
  'Three fail-proof tips: 1) Hold oil at 170-180°C: cooler oil soaks in grease, hotter burns outside, raw inside. 2) Never over-proof: if a ring collapses when lifted, fry at once. 3) Eat within 6 hours, or freeze; 10 seconds microwaved revives next-day softness.',
].join('\n');

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), RECIPE + '\n', 'utf8');
