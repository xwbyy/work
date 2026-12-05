import { continueRender, delayRender, staticFile } from 'remotion';

let loaded = false;

/**
 * Loads bundled offline studio fonts from studio/public/fonts/studio-fonts.css
 * Works 100% offline inside sandboxed headless renders (zero fallback to Arial/Inter).
 */
export function ensureStudioFonts(): void {
  if (loaded || typeof document === 'undefined') return;
  loaded = true;

  const handle = delayRender('Loading local studio editorial fonts');
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = staticFile('fonts/studio-fonts.css');
  link.onload = () => {
    document.fonts.ready
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));
  };
  link.onerror = () => continueRender(handle);
  document.head.appendChild(link);
}

export const STUDIO_FONTS = {
  serif: "'Instrument Serif', Georgia, serif",
  playfair: "'Playfair Display', Georgia, serif",
  script: "'Cookie', 'Instrument Serif', cursive",
  display: "'Syne', 'Plus Jakarta Sans', sans-serif",
  sans: "'Plus Jakarta Sans', sans-serif",
  mono: "'JetBrains Mono', monospace",
} as const;
