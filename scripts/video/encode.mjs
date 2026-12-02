#!/usr/bin/env node
/**
 * Encode the hero background video for the web (requires ffmpeg with libsvtav1 + libx264 on PATH).
 *   npm run video
 * Source: media-source/hero-source.mp4 (kept outside public/ so it is never deployed).
 * Output: public/video/hero-{desktop,mobile}.{av1.mp4,mp4} + public/images/hero-poster-*.webp
 *  - audio stripped (muted background loop), +faststart for instant playback
 *  - desktop = full 16:9 frame at source resolution (never upscaled)
 *  - mobile  = pre-cropped to the people (≈4:3.3) so phones download fewer pixels
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import sharp from 'sharp';

const SOURCE = 'media-source/hero-source.mp4';
const OUT = 'public/video';
const POSTERS = 'public/images';
/** Mobile crop: 872×720 window starting at 26% of the width (keeps all four people). */
const MOBILE_CROP = 'crop=872:720:(in_w-872)*0.78:0';

const variants = [
  { name: 'hero-desktop', filter: 'scale=1280:-2', av1Crf: 46, h264Crf: 29 },
  { name: 'hero-mobile', filter: MOBILE_CROP, av1Crf: 47, h264Crf: 30 },
];

const ffmpeg = (args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });

mkdirSync(OUT, { recursive: true });
for (const v of variants) {
  const common = ['-i', SOURCE, '-an', '-vf', `${v.filter},fps=30,format=yuv420p`, '-movflags', '+faststart'];
  ffmpeg([...common, '-c:v', 'libsvtav1', '-preset', '6', '-crf', String(v.av1Crf), '-g', '60', `${OUT}/${v.name}.av1.mp4`]);
  ffmpeg([...common, '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', String(v.h264Crf), '-g', '60', `${OUT}/${v.name}.mp4`]);
  // Poster = first frame, so the swap from image to video is seamless.
  const frame = execFileSync('ffmpeg', ['-v', 'error', '-i', SOURCE, '-vf', v.filter, '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-']);
  for (const width of v.name === 'hero-desktop' ? [640, 1280] : [480, 872]) {
    await sharp(frame).resize({ width }).webp({ quality: 74, effort: 6 }).toFile(`${POSTERS}/${v.name.replace('hero-', 'hero-poster-')}-${width}.webp`);
  }
  console.log('✓', v.name);
}
