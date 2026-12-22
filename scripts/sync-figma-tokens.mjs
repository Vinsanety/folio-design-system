#!/usr/bin/env node
/**
 * Sync Folio CSS tokens from Figma Variables.
 *
 * Requires:
 *   FIGMA_ACCESS_TOKEN  Personal access token with file Variables read access
 *
 * Optional:
 *   FIGMA_FILE_KEY      Defaults to FOLIO DS (4B8z2kPPKpDzyjZ9tv5zfI)
 *
 * Usage:
 *   FIGMA_ACCESS_TOKEN=... npm run tokens
 *
 * For a full visual/token pull via MCP, authenticate the Figma MCP server in Cursor
 * and ask the agent to refresh tokens from node 14:709.
 */

import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const FILE_KEY = process.env.FIGMA_FILE_KEY ?? '4B8z2kPPKpDzyjZ9tv5zfI';
const TOKEN = process.env.FIGMA_ACCESS_TOKEN;
const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '../src/tokens/figma-variables.json');

if (!TOKEN) {
  console.error('Missing FIGMA_ACCESS_TOKEN. Set it and re-run npm run tokens.');
  console.error('Meanwhile Storybook uses src/tokens/tokens.css (seeded for Folio).');
  process.exit(1);
}

const res = await fetch(
  `https://api.figma.com/v1/files/${FILE_KEY}/variables/local`,
  {
    headers: { 'X-Figma-Token': TOKEN },
  },
);

if (!res.ok) {
  const body = await res.text();
  console.error(`Figma API ${res.status}: ${body}`);
  process.exit(1);
}

const data = await res.json();
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Wrote ${OUT}`);
console.log('Map collection values into tokens.css (or extend this script to emit CSS).');
