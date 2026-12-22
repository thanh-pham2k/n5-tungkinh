import { defineConfig } from 'vite';
import mc from '@motion-canvas/vite-plugin';
import ffmpeg from '@motion-canvas/ffmpeg';
export default defineConfig({
  plugins: [
    (mc as any).default?.() ?? (mc as any)(),
    (ffmpeg as any).default?.() ?? (ffmpeg as any)(),
  ],
});
