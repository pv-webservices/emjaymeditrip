#!/usr/bin/env node
/**
 * Server-side image generation + optimisation.
 *   npm run images            -> generate missing images, then optimise
 *   npm run images -- --only=hero-welcome --force
 *   npm run images -- --optimize-only
 *   npm run images -- --escalate=coordinator   (re-run a task on the premium model)
 * Requires OPENAI_API_KEY in the environment or in a local .env (never committed, never sent to the browser).
 */
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { imageConfig, routeImageTask } from './config.mjs';
import { imageTasks } from './manifest.mjs';

const args = new Map(process.argv.slice(2).map((arg) => {
  const [key, value = 'true'] = arg.replace(/^--/, '').split('=');
  return [key, value];
}));
const only = args.get('only')?.split(',');
const escalate = new Set(args.get('escalate')?.split(',') ?? []);
const force = args.has('force');
const optimizeOnly = args.has('optimize-only');

if (existsSync('.env') && typeof process.loadEnvFile === 'function') process.loadEnvFile('.env');

async function generate(task) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error('OPENAI_API_KEY is not set.');
  const route = routeImageTask({ ...task, escalate: escalate.has(task.name) });
  console.log(`→ ${task.name}: ${route.model} · ${route.quality} · ${route.size}`);
  const response = await fetch(imageConfig.endpoint, {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: route.model, prompt: task.prompt, size: route.size, quality: route.quality, n: 1 }),
    signal: AbortSignal.timeout(imageConfig.timeoutMs),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(`${task.name}: HTTP ${response.status} ${body?.error?.message ?? ''}`.trim());
  const b64 = body?.data?.[0]?.b64_json;
  if (!b64) throw new Error(`${task.name}: no image data returned`);
  const file = join(imageConfig.cacheDir, task.name + '.png');
  await writeFile(file, Buffer.from(b64, 'base64'));
  await writeFile(join(imageConfig.cacheDir, task.name + '.json'), JSON.stringify({ ...route, generatedAt: new Date().toISOString() }, null, 2));
  return file;
}

async function optimize(task) {
  const source = join(imageConfig.cacheDir, task.name + '.png');
  if (!existsSync(source)) return console.warn(`  skip optimise: ${source} missing`);
  const input = await readFile(source);
  for (const width of task.widths) {
    const out = join(imageConfig.outputDir, `${task.name}-${width}.webp`);
    const info = await sharp(input).resize({ width, withoutEnlargement: true }).webp({ quality: imageConfig.webpQuality, effort: 6 }).toFile(out);
    console.log(`  ✓ ${out} (${info.width}×${info.height}, ${Math.round(info.size / 1024)} KB)`);
  }
}

await mkdir(imageConfig.cacheDir, { recursive: true });
const tasks = imageTasks.filter((task) => !only || only.includes(task.name));
let failed = 0;
for (const task of tasks) {
  try {
    const cached = existsSync(join(imageConfig.cacheDir, task.name + '.png'));
    if (!optimizeOnly && (force || !cached || escalate.has(task.name))) await generate(task);
    await optimize(task);
  } catch (error) {
    failed++;
    console.error(`✗ ${error.message}`);
  }
}
process.exitCode = failed ? 1 : 0;
