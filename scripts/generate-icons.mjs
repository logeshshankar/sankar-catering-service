// Renders the PWA icon set from the brand mark so every home-screen icon stays in sync.
// Run with: npm.cmd run icons
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public', 'icons');

function iconSvg({ maskable = false } = {}) {
  const background = maskable
    ? '<rect width="512" height="512" fill="#1E3B2B"/>'
    : '<rect width="512" height="512" rx="112" fill="#1E3B2B"/>';
  const mark = maskable
    ? '<path d="M136 288a120 120 0 0 1 240 0z" fill="#C9992F"/><rect x="126" y="302" width="260" height="26" rx="13" fill="#B4502C"/><circle cx="256" cy="200" r="24" fill="#F6EEDC"/>'
    : '<path d="M112 300a144 144 0 0 1 288 0z" fill="#C9992F"/><rect x="100" y="316" width="312" height="30" rx="15" fill="#B4502C"/><circle cx="256" cy="188" r="30" fill="#F6EEDC"/>';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${background}${mark}</svg>`;
}

const shots = [
  { file: 'icon-192.png', size: 192, maskable: false },
  { file: 'icon-512.png', size: 512, maskable: false },
  { file: 'maskable-192.png', size: 192, maskable: true },
  { file: 'maskable-512.png', size: 512, maskable: true },
  { file: 'apple-touch-icon.png', size: 180, maskable: true },
];

await mkdir(outDir, { recursive: true });
await writeFile(path.join(outDir, 'icon.svg'), iconSvg(), 'utf8');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: 1 });

for (const shot of shots) {
  await page.setViewportSize({ width: shot.size, height: shot.size });
  await page.setContent(
    `<!doctype html><html><head><style>html,body{margin:0;height:100%;background:transparent}svg{display:block;width:100%;height:100%}</style></head><body>${iconSvg({ maskable: shot.maskable })}</body></html>`,
    { waitUntil: 'load' },
  );
  await page.screenshot({
    path: path.join(outDir, shot.file),
    omitBackground: !shot.maskable,
  });
}

await browser.close();
console.log(`Wrote ${shots.length + 1} icons to ${path.relative(root, outDir)}`);
