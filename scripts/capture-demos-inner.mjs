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
  const dest = path.join(OUT, filename);
  fs.writeFileSync(dest, Buffer.from(data, 'base64'));
  console.log(`Saved ${filename} (${Math.round(fs.statSync(dest).size / 1024)} KB)`);
}

async function nav(page, url) {
  await page._client().send('Page.navigate', { url });
  for (let i = 0; i < 40; i++) {
    await sleep(450);
    const ok = await page
      .evaluate(() => document.readyState === 'complete' && (document.body?.innerText || '').trim().length > 20)
      .catch(() => false);
    if (ok) break;
  }
  await page.evaluate(async () => {
    await Promise.all(
      Array.from(document.images).map((img) =>
        img.complete && img.naturalWidth > 0
          ? Promise.resolve()
          : new Promise((res) => {
              img.addEventListener('load', res, { once: true });
              img.addEventListener('error', res, { once: true });
              setTimeout(res, 5000);
            })
      )
    );
    if (document.fonts) await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 3500))]);
  });
}

async function hideDemoRibbon(page) {
  await page.evaluate(() => {
    for (const el of Array.from(document.querySelectorAll('div, span, a'))) {
      const txt = (el.textContent || '').trim();
      if (/^demo mode$/i.test(txt)) {
        el.style.display = 'none';
        if (el.parentElement && (el.parentElement.textContent || '').trim() === txt) {
          el.parentElement.style.display = 'none';
        }
      }
    }
  });
}

async function newMobilePage(browser) {
  const page = await browser.newPage({ context: null, logLevel: 'error', indent: false, pageIndex: 0 });
  await page._client().send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true,
  });
  await page._client().send('Emulation.setUserAgentOverride', {
    userAgent:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
  });
  return page;
}

async function captureDemoInner(browser, name, url) {
  console.log(`\n=== DEEP INNER CAPTURE: ${name} ===`);
  const page = await newMobilePage(browser);
  await nav(page, url);
  // Wait extra long for entrance cover animation (especially Danaswara curtain + text)
  await sleep(3600);
  await hideDemoRibbon(page);
  await sleep(300);
  await snap(page, `${name}_cover_clean.png`);

  // Click "Buka Undangan"
  await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('button, a, div[role="button"]')).find((el) =>
      /buka\s*undangan/i.test(el.textContent || '')
    );
    if (btn) btn.click();
  });
  await sleep(3200);
  await hideDemoRibbon(page);

  // Locate the real inner scroll container (or documentElement) and scroll through to hydrate everything
  const scrollInfo = await page.evaluate(async () => {
    const candidates = [document.scrollingElement, ...Array.from(document.querySelectorAll('div, main, section'))];
    let scroller = document.scrollingElement;
    let bestDelta = 0;
    for (const el of candidates) {
      if (!el) continue;
      const st = getComputedStyle(el);
      const canScroll = el === document.scrollingElement || /(auto|scroll)/.test(st.overflowY);
      const delta = el.scrollHeight - el.clientHeight;
      if (canScroll && delta > bestDelta) {
        bestDelta = delta;
        scroller = el;
      }
    }
    scroller.setAttribute('data-pw-scroller', '1');
    for (let y = 0; y <= scroller.scrollHeight; y += 380) {
      scroller.scrollTop = y;
      await new Promise((r) => setTimeout(r, 240));
    }
    scroller.scrollTop = 0;
    await new Promise((r) => setTimeout(r, 700));
    return {
      tag: scroller.tagName,
      cls: (scroller.className || '').toString().slice(0, 80),
      scrollHeight: scroller.scrollHeight,
      clientHeight: scroller.clientHeight,
    };
  });
  console.log('Real scroller:', JSON.stringify(scrollInfo));

  // Wait for newly scrolled images
  await page.evaluate(async () => {
    await Promise.all(
      Array.from(document.images).map((img) =>
        img.complete && img.naturalWidth > 0
          ? Promise.resolve()
          : new Promise((res) => {
              img.addEventListener('load', res, { once: true });
              img.addEventListener('error', res, { once: true });
              setTimeout(res, 5000);
            })
      )
    );
  });

  await snap(page, `${name}_sec_hero.png`);

  // Find true scrollTop targets for every wedding feature section inside the scroller
  const targets = await page.evaluate(() => {
    const scroller = document.querySelector('[data-pw-scroller="1"]') || document.scrollingElement;
    const scRect = scroller.getBoundingClientRect();
    const curTop = scroller.scrollTop;
    const defs = [
      { key: 'couple', rx: /putra dari|putri dari|mempelai|calon mempelai|groom|bride/i },
      { key: 'event', rx: /wedding event|akad nikah|resepsi|google maps|buka peta|lihat lokasi/i },
      { key: 'gallery', rx: /galeri|gallery|happy moment|momen bahagia/i },
      { key: 'story', rx: /love story|kisah cinta|jurnal of love|awal bertemu|perjalanan cinta/i },
      { key: 'rsvp', rx: /konfirmasi kehadiran|reservation|rsvp|ucapan.*doa|kirim ucapan/i },
      { key: 'gift', rx: /wedding gift|amplop digital|tanda kasih|salin nomor|kirim hadiah|no\.?\s*rekening/i },
    ];
    const els = Array.from(scroller.querySelectorAll('section, h1, h2, h3, h4, div, p'));
    const out = [];
    for (const d of defs) {
      let match = null;
      for (const el of els) {
        const txt = (el.textContent || '').trim();
        if (!txt || txt.length > 200) continue;
        if (d.rx.test(txt)) {
          const r = el.getBoundingClientRect();
          const yInScroller = Math.round(r.top - scRect.top + curTop);
          if (r.height > 8 && yInScroller > 320) {
            match = { key: d.key, y: yInScroller, sample: txt.replace(/\s+/g, ' ').slice(0, 70) };
            break;
          }
        }
      }
      if (match) out.push(match);
    }
    return out;
  });
  console.log('Inner section targets:', JSON.stringify(targets, null, 2));

  for (const t of targets) {
    const targetY = Math.max(0, t.y - 80);
    await page.evaluate((y) => {
      const sc = document.querySelector('[data-pw-scroller="1"]') || document.scrollingElement;
      sc.scrollTop = y;
    }, targetY);
    await sleep(900);
    await snap(page, `${name}_sec_${t.key}.png`);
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
    // Also grab scrolled /produk catalog showing multiple themes
    const cp = await newMobilePage(browser);
    await nav(cp, 'https://prowedding.id/produk');
    await sleep(1400);
    await cp.evaluate(() => window.scrollTo(0, 520));
    await sleep(800);
    await snap(cp, 'produk_themes_1.png');
    await cp.evaluate(() => window.scrollTo(0, 1250));
    await sleep(800);
    await snap(cp, 'produk_themes_2.png');
    await cp.close();

    await captureDemoInner(browser, 'invicraft', 'https://prowedding.id/demo/invicraft');
    await captureDemoInner(browser, 'danaswara', 'https://prowedding.id/demo/danaswara');
  } finally {
    await browser.close({ silent: false });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
