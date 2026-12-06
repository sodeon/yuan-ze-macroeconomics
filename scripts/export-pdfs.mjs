import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const PDF_DIR = path.join(DIST, 'pdfs');

const PDF_DECKS = [
  {
    html: 'part1-hnw.html',
    pdf: 'Part1-高資產客戶市場與總經影響.pdf',
  },
  {
    html: 'part2-ai.html',
    pdf: 'Part2-AI如何影響未來經濟.pdf',
  },
  {
    html: 'part3-linhong.html',
    pdf: 'Part3-收尾實戰復盤-霖宏5464.pdf',
  },
];

const PRINT_STYLE = `
  @page {
    size: 1920px 1080px;
    margin: 0;
  }
  html, body {
    width: 1920px !important;
    height: auto !important;
    overflow: visible !important;
    margin: 0 !important;
    padding: 0 !important;
    background: #F8F7F4 !important;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  #viewport, #stage-sizer, #stage, #slides-root {
    position: static !important;
    width: 1920px !important;
    height: auto !important;
    transform: none !important;
    display: block !important;
    overflow: visible !important;
    margin: 0 !important;
    padding: 0 !important;
    background: none !important;
  }
  .deck-home-btn,
  .deck-fs-btn,
  a[href*="index.html"],
  .fullscreen-fab,
  .home-fab,
  .deck-toast,
  #slide-overview,
  #morph-overlay,
  .sb-video-modal {
    display: none !important;
  }
  .sb-video-trigger,
  .sb-video-play-circle,
  .pure-image-el,
  .pure-image-caption {
    box-shadow: none !important;
  }
  .pure-image-el {
    border: 2px solid #D4D0C8 !important;
  }
  .slide-container {
    position: relative !important;
    inset: auto !important;
    width: 1920px !important;
    height: 1080px !important;
    visibility: visible !important;
    opacity: 1 !important;
    transform: none !important;
    pointer-events: none !important;
    overflow: hidden !important;
    break-after: page !important;
    page-break-after: always !important;
    background-color: #F8F7F4 !important;
    background-image: radial-gradient(#D4D0C8 1.5px, transparent 1.5px) !important;
    background-size: 28px 28px !important;
  }
  .slide-container:last-child {
    break-after: auto !important;
    page-break-after: auto !important;
  }
`;

export async function exportAllPdfs() {
  fs.mkdirSync(PDF_DIR, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });

  try {
    for (const item of PDF_DECKS) {
      const htmlPath = path.join(DIST, item.html);
      if (!fs.existsSync(htmlPath)) {
        throw new Error(`Missing built deck: ${htmlPath}`);
      }
      const outPdf = path.join(PDF_DIR, item.pdf);
      await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle' });

      // Advance every slide to its completed final state and reveal all SVG paths/steps
      const slideCount = await page.evaluate(() => {
        const slides = Array.from(document.querySelectorAll('.slide-container'));
        const meta = window.__DECK__?.slidesMeta?.() || [];
        slides.forEach((slide, idx) => {
          const lastStep = Math.max(0, (meta[idx]?.labels?.length || 1) - 1);
          try {
            window.__DECK__?.goTo?.(idx, lastStep, { instant: true });
          } catch {}
        });

        // Ensure every single slide element & drawn SVG path is 100% visible
        slides.forEach((slide) => {
          slide.querySelectorAll('[data-step]').forEach((el) => {
            el.style.opacity = '1';
            el.style.transform = 'none';
            el.style.visibility = 'visible';
          });
          slide.querySelectorAll('[data-draw]').forEach((el) => {
            el.style.strokeDashoffset = '0';
            el.style.opacity = '1';
          });
          slide.querySelectorAll('.pure-image-el, .pure-image-caption').forEach((el) => {
            el.style.opacity = '1';
            el.style.transform = 'none';
          });
        });
        return slides.length;
      });

      // Wait for all images to decode cleanly
      await page.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll('img'));
        await Promise.all(
          imgs.map((img) =>
            img.complete
              ? img.decode?.().catch(() => {})
              : new Promise((res) => {
                  img.addEventListener('load', res, { once: true });
                  img.addEventListener('error', res, { once: true });
                }),
          ),
        );
      });

      await page.addStyleTag({ content: PRINT_STYLE });
      await page.waitForTimeout(150);

      await page.pdf({
        path: outPdf,
        width: '1920px',
        height: '1080px',
        printBackground: true,
        preferCSSPageSize: true,
        margin: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
      });

      const sizeMb = (fs.statSync(outPdf).size / 1024 / 1024).toFixed(2);
      console.log(`📄 Exported ${item.pdf} (${slideCount} pages, ${sizeMb} MB)`);
    }
  } finally {
    await browser.close();
  }
}

// Allow running directly: node scripts/export-pdfs.mjs
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  exportAllPdfs().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
