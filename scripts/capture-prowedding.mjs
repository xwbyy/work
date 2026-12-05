import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { openBrowser } = require('/workspaces/work/studio/node_modules/@remotion/renderer');

const CHROME_EXEC =
  '/workspaces/work/studio/node_modules/.remotion/chrome-headless-shell/158.0.8127.2-remotion-v3/linux64/chrome-headless-shell-linux64/chrome-headless-shell';
const OUT = '/workspaces/work/studio/public/prowedding/captures';
fs.mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function snap(page, filename) {
  const res = await page._client().send('Page.captureScreenshot', {
    format: 'png',
    fromSurface: true,
  });
  const data = res?.value?.data || res?.data;
  if (!data) throw new Error('No screenshot data: ' + JSON.stringify(res));
  const dest = path.join(OUT, filename);
  fs.writeFileSync(dest, Buffer.from(data, 'base64'));
  console.log(`Saved ${filename} (${Math.round(fs.statSync(dest).size / 1024)} KB)`);
}

async function navigateAndWait(page, url) {
  const nav = await page._client().send('Page.navigate', { url });
  console.log('Navigate result:', JSON.stringify(nav?.value || nav));
  for (let i = 0; i < 40; i++) {
    await sleep(500);
    const state = await page
      .evaluate(() => ({
        ready: document.readyState,
        textLen: (document.body?.innerText || '').trim().length,
        title: document.title,
        imgs: document.images.length,
        loadedImgs: Array.from(document.images).filter((x) => x.complete && x.naturalWidth > 0).length,
      }))
      .catch(() => null);
    if (state && state.ready === 'complete' && state.textLen > 30) {
      if (state.imgs === 0 || state.loadedImgs >= Math.min(state.imgs, 1)) {
        await sleep(1400);
        console.log('Loaded:', JSON.stringify(state));
        return;
      }
    }
  }
  const finalState = await page.evaluate(() => ({
    url: location.href,
    title: document.title,
    textSample: (document.body?.innerText || '').slice(0, 120),
  }));
  console.log('Final state after wait:', JSON.stringify(finalState));
}

async function waitImages(page) {
  await page.evaluate(async () => {
    const imgs = Array.from(document.images);
    await Promise.all(
      imgs.map((img) => {
        if (img.complete && img.naturalWidth > 0) return Promise.resolve();
        return new Promise((res) => {
          img.addEventListener('load', res, { once: true });
          img.addEventListener('error', res, { once: true });
          setTimeout(res, 5000);
        });
      })
    );
    if (document.fonts && document.fonts.ready) {
      await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 4000))]);
    }
  });
}

async function newMobilePage(browser, width = 390, height = 844, dpr = 2) {
  const page = await browser.newPage({
    context: null,
    logLevel: 'error',
    indent: false,
    pageIndex: 0,
  });
  await page._client().send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: dpr,
    mobile: width < 600,
  });
  await page._client().send('Emulation.setUserAgentOverride', {
    userAgent:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
  });
  return page;
}

async function captureDemo(browser, name, url) {
  console.log(`\n=== CAPTURING DEMO: ${name} (${url}) ===`);
  const page = await newMobilePage(browser, 390, 844, 2);
  await navigateAndWait(page, url);
  await waitImages(page);
  await sleep(1000);

  // 1. Cover screenshot (before opening)
  await snap(page, `${name}_cover.png`);

  // 2. Click "Buka Undangan"
  const clicked = await page.evaluate(() => {
    const els = Array.from(document.querySelectorAll('button, a, div[role="button"]'));
    const target = els.find((el) => /buka\s*undangan|open\s*invitation/i.test(el.textContent || ''));
    if (target) {
      target.click();
      return target.textContent.trim();
    }
    return null;
  });
  console.log(`Clicked open button: ${clicked}`);
  await sleep(2800);
  await waitImages(page);

  // Scroll through once to trigger lazy-loaded images and reveal animations
  const totalHeight = await page.evaluate(async () => {
    const maxH = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
    for (let y = 0; y <= maxH; y += 350) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 250));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 700));
    return Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
  });
  await waitImages(page);
  console.log(`Opened page scrollHeight: ${totalHeight}px`);

  // Capture opened top view
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(700);
  await snap(page, `${name}_opened_top.png`);

  // Inspect headings / sections along the page
  const sections = await page.evaluate(() => {
    const found = [];
    const keywords = [
      { key: 'couple', rx: /mempelai|putra dari|putri dari|bride|groom/i },
      { key: 'event', rx: /akad nikah|resepsi|wedding event|rangkaian acara|google maps|lihat lokasi|buka peta|save the date/i },
      { key: 'story', rx: /love story|kisah cinta|perjalanan cinta|our story|awal bertemu/i },
      { key: 'gallery', rx: /galeri|gallery|our moments|prewedding|potret|momen/i },
      { key: 'rsvp', rx: /rsvp|konfirmasi kehadiran|ucapan|do'?a|wishes|kirim ucapan|buku tamu/i },
      { key: 'gift', rx: /amplop digital|wedding gift|tanda kasih|kirim hadiah|rekening|salin|bca|mandiri|qris/i },
    ];
    const allEls = Array.from(document.querySelectorAll('section, h1, h2, h3, h4, div, p, button'));
    for (const kw of keywords) {
      let best = null;
      for (const el of allEls) {
        const txt = (el.textContent || '').trim();
        if (!txt || txt.length > 220) continue;
        if (kw.rx.test(txt)) {
          const rect = el.getBoundingClientRect();
          const y = Math.round(rect.top + window.scrollY);
          if (rect.height > 8 && y > 350) {
            best = { key: kw.key, y, sample: txt.replace(/\s+/g, ' ').slice(0, 75) };
            break;
          }
        }
      }
      if (best) found.push(best);
    }
    return found;
  });
  console.log('Detected sections:', JSON.stringify(sections, null, 2));

  for (const s of sections) {
    const scrollY = Math.max(0, s.y - 100);
    await page.evaluate((y) => window.scrollTo(0, y), scrollY);
    await sleep(800);
    await snap(page, `${name}_${s.key}.png`);
  }

  // Capture 6 evenly spaced slices across the whole invitation
  const maxScroll = Math.max(0, totalHeight - 844);
  if (maxScroll > 200) {
    for (let i = 1; i <= 6; i++) {
      const y = Math.round((maxScroll * i) / 6);
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await sleep(700);
      await snap(page, `${name}_slice_${i}.png`);
    }
  }

  await page.close();
}

async function main() {
  const browser = await openBrowser('chrome-headless-shell', {
    browserExecutable: CHROME_EXEC,
    chromiumOptions: { gl: 'swangle' },
    shouldDumpIo: false,
  });

  try {
    console.log('=== CAPTURING PROWEDDING.ID HOMEPAGE ===');
    const hp = await newMobilePage(browser, 390, 844, 2);
    await navigateAndWait(hp, 'https://prowedding.id');
    await waitImages(hp);
    await snap(hp, 'home_mobile_hero.png');

    const homeHeight = await hp.evaluate(() => document.body.scrollHeight);
    console.log('Home scrollHeight:', homeHeight);
    for (const [label, frac] of [['features', 0.24], ['steps', 0.48], ['pricing', 0.66]]) {
      await hp.evaluate((y) => window.scrollTo(0, y), Math.round(homeHeight * frac));
      await sleep(750);
      await snap(hp, `home_mobile_${label}.png`);
    }

    const catalogHref = await hp.evaluate(() => {
      const a = Array.from(document.querySelectorAll('a[href]')).find(
        (x) => /katalog|tema|theme|template/i.test(x.textContent || '') || /katalog|tema|theme/i.test(x.getAttribute('href') || '')
      );
      return a ? a.getAttribute('href') : null;
    });
    console.log('Catalog link found:', catalogHref);
    if (catalogHref && catalogHref.startsWith('/')) {
      await navigateAndWait(hp, 'https://prowedding.id' + catalogHref);
      await waitImages(hp);
      await snap(hp, 'home_catalog.png');
    }

    await hp.close();

    // Capture BOTH real wedding demos
    await captureDemo(browser, 'invicraft', 'https://prowedding.id/demo/invicraft');
    await captureDemo(browser, 'danaswara', 'https://prowedding.id/demo/danaswara');
  } finally {
    await browser.close({ silent: false });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
