/** Real Chromium layout checks for the already-built COM site. Linux CI only. */
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const ARTIFACTS = path.join(ROOT, 'artifacts', 'site-review');
const VIEWPORTS = [
  { name: 'desktop', width: 1366, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
  { name: 'narrow', width: 320, height: 844, metricsOnly: true },
  { name: 'tablet', width: 768, height: 1024, metricsOnly: true },
];
const BRANDS = [
  ['Royal Event Tours', '/brands/royal-event-tours-circle.svg'],
  ['Royal Event Wedding Planner', '/brands/royal-event-wedding-normalized.svg'],
  ['Royal Event for MICE', '/brands/royal-event-mice-circle.svg'],
  ['Royal Event Production', '/brands/podcast360-normalized.svg'],
];
const CAIRO_STREET = 'Apartment 24, Building 11, Group 74, Phase 7, New Madinaty';
const PORTRAIT = '/about/ksenia-navy-original-restored.webp';
const REJECTED_PORTRAITS = ['/about/ksenia-founder-editorial-2026.webp', '/about/ksenia-founder-editorial-angle2-2026.webp', '/about/ksenia-modest-longhair-portrait.webp', '/about/ksenia-modest-longhair-portrait-v2.webp', '/about/ksenia-modest-longhair-portrait-v3.webp', '/about/ksenia-modest-longhair-portrait-v4.webp', '/about/ksenia-modest-longhair-portrait-v6.webp', '/about/ksenia-modest-longhair-portrait-v7.webp'];
const ARCHIVED_CEREMONY = '/about/royal-event-first-ceremony.webp';
const ORIGINAL_CEO = '/ksenia-usacheva.jpg';
const SELECTED_CEO = '/about/ksenia-ceo-cream-longhair-20261211.webp';
const ORIGINAL_PARTNER = '/ekaterina-gaiduk.jpg';
const TEAM_STAGE = '/about/royal-event-team-stage-20261211.webp';
const TIDS_STAMP = '/credentials/iata-tids-stamp.png';
const PARTNERSHIP_PORTRAITS = [
  { name: 'partner', selector: 'figure[data-story-partner-portrait]', src: '/about/ekaterina-editorial-portrait-20261211.webp', aspect: 4 / 5, screenshot: 'about-partner-portrait-desktop' },
  { name: 'partnership', selector: 'figure[data-story-partnership-portrait]', src: '/about/ksenia-ekaterina-real-partnership.webp', aspect: 3 / 2, screenshot: 'about-partnership-portrait-desktop' },
];
const report = {
  startedAt: new Date().toISOString(),
  sourceSha: process.env.GITHUB_SHA ?? null,
  viewports: VIEWPORTS,
  checks: [], errors: [], screenshots: [], blockedRequests: [], pageErrors: [],
  failedLocalRequests: [],
};
let browser;
let server;
let origin;
let realDist;

function check(name, pass, details = {}) {
  report.checks.push({ name, pass: Boolean(pass), details });
  if (!pass) report.errors.push(name);
}

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2',
  '.ttf': 'font/ttf', '.mp4': 'video/mp4', '.pdf': 'application/pdf',
};

async function serve(req, res) {
  try {
    if (!['GET', 'HEAD'].includes(req.method)) { res.writeHead(405).end(); return; }
    const pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
    let filename = path.resolve(DIST, `.${pathname}`);
    if (filename !== DIST && !filename.startsWith(`${DIST}${path.sep}`)) {
      res.writeHead(403).end(); return;
    }
    let stat = await fsp.stat(filename);
    if (stat.isDirectory()) { filename = path.join(filename, 'index.html'); stat = await fsp.stat(filename); }
    if (!stat.isFile()) { res.writeHead(404).end(); return; }
    const real = await fsp.realpath(filename);
    if (!real.startsWith(`${realDist}${path.sep}`)) { res.writeHead(403).end(); return; }
    const headers = {
      'Content-Type': MIME[path.extname(filename).toLowerCase()] ?? 'application/octet-stream',
      'Cache-Control': 'no-store', 'Accept-Ranges': 'bytes',
    };
    let start = 0;
    let end = stat.size - 1;
    let status = 200;
    if (req.headers.range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
      if (!match || (!match[1] && !match[2])) { res.writeHead(416).end(); return; }
      if (!match[1]) start = Math.max(0, stat.size - Number(match[2]));
      else { start = Number(match[1]); if (match[2]) end = Math.min(end, Number(match[2])); }
      if (start > end || start >= stat.size) {
        res.writeHead(416, { 'Content-Range': `bytes */${stat.size}` }).end(); return;
      }
      status = 206;
      headers['Content-Range'] = `bytes ${start}-${end}/${stat.size}`;
    }
    headers['Content-Length'] = String(stat.size ? end - start + 1 : 0);
    res.writeHead(status, headers);
    if (req.method === 'HEAD' || stat.size === 0) { res.end(); return; }
    const stream = fs.createReadStream(filename, { start, end });
    stream.on('error', () => res.destroy());
    res.on('close', () => stream.destroy());
    stream.pipe(res);
  } catch (error) {
    if (!res.headersSent) res.writeHead(error.code === 'ENOENT' ? 404 : 500);
    res.end();
  }
}

async function settle(page) {
  await page.waitForFunction(() => document.fonts.status === 'loaded', { timeout: 20000 });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
}

async function paint(page, handle) {
  if (!handle) return;
  await page.waitForFunction(el => {
    const r = el.getBoundingClientRect();
    let opacity = 1;
    for (let p = el; p; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (s.display === 'none' || s.visibility === 'hidden') return false;
      opacity *= Number(s.opacity);
    }
    return r.width > 0 && r.height > 0 && opacity > 0.98;
  }, { timeout: 8000 }, handle);
}

async function loadImage(page, handle) {
  if (!handle) return;
  await handle.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await page.waitForFunction(img => img.complete, { timeout: 15000 }, handle);
  await settle(page);
  await paint(page, handle);
}

async function effectiveBackground(handle) {
  if (!handle) return null;
  return handle.evaluate(el => {
    // Let Chromium resolve even color-mix/oklab colors, then composite actual
    // ancestor backgrounds. A transparent logo surface on dark is valid.
    const canvas = document.createElement('canvas'); canvas.width = canvas.height = 1;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    const layers = [];
    for (let p = el; p; p = p.parentElement) {
      const color = getComputedStyle(p).backgroundColor;
      context.clearRect(0, 0, 1, 1); context.fillStyle = color; context.fillRect(0, 0, 1, 1);
      const rgba = [...context.getImageData(0, 0, 1, 1).data];
      if (rgba[3]) layers.push({ tag: p.tagName, color, rgba });
    }
    let rgb = [255, 255, 255];
    for (const layer of [...layers].reverse()) {
      const alpha = layer.rgba[3] / 255;
      rgb = rgb.map((value, i) => layer.rgba[i] * alpha + value * (1 - alpha));
    }
    const luminance = rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
    return { ownColor: getComputedStyle(el).backgroundColor, rgb: rgb.map(Math.round), luminance,
      isDark: luminance < 128, layers };
  });
}

async function brandArtworkGeometry(section, label) {
  const artworks = await section.evaluate(el => [...el.querySelectorAll('img[data-logo-artwork]')].map(img => {
    const source = new URL(img.currentSrc || img.src).pathname;
    const rect = node => { const r = node.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height }; };
    const imageBox = rect(img), field = img.closest('[data-logo-field]'), row = img.closest('[data-brand-logo]');
    const result = { id: img.getAttribute('data-logo-artwork'), src: source, imageBox,
      field: field ? rect(field) : null, row: row ? rect(row) : null,
      naturalWidth: img.naturalWidth, naturalHeight: img.naturalHeight };
    try {
      const width = img.naturalWidth, height = img.naturalHeight;
      if (!img.complete || !width || !height || width > 4096 || height > 4096) throw new Error('Artwork must be loaded and have bounded intrinsic dimensions.');
      const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, width, height);
      const pixels = ctx.getImageData(0, 0, width, height).data;
      let left = width, top = height, right = -1, bottom = -1, occupied = 0, solid = 0, fillPixels = 0;
      const circleColor = source.endsWith('/royal-event-tours-circle.svg') ? [195, 232, 80]
        : source.endsWith('/royal-event-mice-circle.svg') ? [134, 131, 208] : null;
      for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
        const offset = (y * width + x) * 4, alpha = pixels[offset + 3];
        // Ignore imperceptible edge alpha; report the actual painted artwork,
        // not a shared img box or transparent source padding.
        if (alpha > 8) {
          left = Math.min(left, x); top = Math.min(top, y); right = Math.max(right, x); bottom = Math.max(bottom, y); occupied++;
        }
        if (alpha >= 230) {
          solid++;
          if (circleColor?.every((channel, i) => Math.abs(pixels[offset + i] - channel) <= 5)) fillPixels++;
        }
      }
      if (right < left || bottom < top) throw new Error('Artwork has no visible alpha pixels.');
      const alphaBounds = { left, top, right: right + 1, bottom: bottom + 1, width: right - left + 1, height: bottom - top + 1 };
      const style = getComputedStyle(img), px = property => Number.parseFloat(style[property]) || 0;
      const contentWidth = img.clientWidth - px('paddingLeft') - px('paddingRight');
      const contentHeight = img.clientHeight - px('paddingTop') - px('paddingBottom');
      const pageScaleX = imageBox.width / (img.offsetWidth || imageBox.width);
      const pageScaleY = imageBox.height / (img.offsetHeight || imageBox.height);
      let scaleX = contentWidth / width, scaleY = contentHeight / height;
      if (style.objectFit === 'contain' || style.objectFit === 'cover' || style.objectFit === 'scale-down') {
        let scale = style.objectFit === 'cover' ? Math.max(scaleX, scaleY) : Math.min(scaleX, scaleY);
        if (style.objectFit === 'scale-down') scale = Math.min(1, scale);
        scaleX = scaleY = scale;
      } else if (style.objectFit === 'none') scaleX = scaleY = 1;
      const position = style.objectPosition.split(/\s+/);
      const offsetFor = (token, freeSpace) => {
        if (token?.endsWith('%')) return freeSpace * Number.parseFloat(token) / 100;
        if (token === 'right' || token === 'bottom') return freeSpace;
        if (token === 'left' || token === 'top') return 0;
        if (token === 'center' || !token) return freeSpace / 2;
        return Number.parseFloat(token) || 0;
      };
      const x = imageBox.left + (px('borderLeftWidth') + px('paddingLeft') + offsetFor(position[0], contentWidth - width * scaleX)) * pageScaleX;
      const y = imageBox.top + (px('borderTopWidth') + px('paddingTop') + offsetFor(position[1], contentHeight - height * scaleY)) * pageScaleY;
      const visible = { left: x + alphaBounds.left * scaleX * pageScaleX, top: y + alphaBounds.top * scaleY * pageScaleY,
        width: alphaBounds.width * scaleX * pageScaleX, height: alphaBounds.height * scaleY * pageScaleY };
      visible.right = visible.left + visible.width; visible.bottom = visible.top + visible.height;
      const effectiveScaleX = scaleX * pageScaleX, effectiveScaleY = scaleY * pageScaleY;
      const fits = box => Boolean(box && visible.left >= box.left - 1 && visible.right <= box.right + 1
        && visible.top >= box.top - 1 && visible.bottom <= box.bottom + 1);
      return { ...result, objectFit: style.objectFit, objectPosition: style.objectPosition, alphaBounds, visible,
        alphaCoverage: occupied / (alphaBounds.width * alphaBounds.height),
        proportionsPreserved: Math.abs(effectiveScaleX - effectiveScaleY) <= Math.max(effectiveScaleX, effectiveScaleY) * 0.015,
        unclipped: fits(imageBox) && fits(result.field),
        circle: circleColor ? { expectedRgb: circleColor, fillFraction: solid ? fillPixels / solid : 0,
          alphaAspect: alphaBounds.width / alphaBounds.height } : null };
    } catch (error) { return { ...result, error: error.message }; }
  }));
  check(`${label}:four-measured-artworks`, artworks.length === 4 && artworks.every(item => !item.error && item.visible), { artworks });
  check(`${label}:logo-fields-and-rows`, artworks.length === 4 && artworks.every(item => item.field && item.row
    && Math.abs(item.field.width - 108) <= 1.5 && Math.abs(item.field.height - 96) <= 1.5
    && Math.abs(item.row.height - 96) <= 1.5), { artworks });
  const heights = artworks.filter(item => item.visible).map(item => item.visible.height);
  check(`${label}:equal-visible-artwork-height`, heights.length === 4 && heights.every(height => Math.abs(height - 84) <= 3)
    && Math.max(...heights) - Math.min(...heights) <= 3, { expectedHeight: 84, tolerance: 3, heights, artworks });
  check(`${label}:artwork-proportions-and-clipping`, artworks.length === 4 && artworks.every(item => item.proportionsPreserved && item.unclipped), { artworks });
  const circles = artworks.filter(item => item.circle);
  check(`${label}:lime-and-purple-circles`, circles.length === 2 && circles.every(item => item.circle.fillFraction >= 0.2
    && Math.abs(item.circle.alphaAspect - 1) <= 0.03 && item.alphaCoverage >= 0.72 && item.alphaCoverage <= 0.84), { circles });
}

async function selectedTeamPortraits(page, label, aspect, screenshot = null) {
  for (const expected of [
    { name: 'ksenia', src: SELECTED_CEO, heading: 'Ксения|Ksenia' },
    { name: 'ekaterina', src: ORIGINAL_PARTNER, heading: 'Екатерина|Катерина|Ekaterina|Katerina' },
  ]) {
    const image = await page.$(`img[src="${expected.src}"]`);
    await loadImage(page, image);
    const measured = image ? await image.evaluate(img => {
      const rect = el => { const r = el.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height }; };
      let card = null;
      for (let parent = img.parentElement; parent; parent = parent.parentElement) {
        if (parent.querySelector('h3')) { card = parent; break; }
      }
      const imageBox = rect(img), cardBox = card ? rect(card) : null, clippedBy = [];
      for (let parent = img.parentElement; parent; parent = parent.parentElement) {
        const style = getComputedStyle(parent), box = rect(parent);
        if ((/(hidden|clip|auto|scroll)/.test(style.overflowX) && (imageBox.left < box.left - 1 || imageBox.right > box.right + 1))
          || (/(hidden|clip|auto|scroll)/.test(style.overflowY) && (imageBox.top < box.top - 1 || imageBox.bottom > box.bottom + 1))) clippedBy.push(parent.tagName);
        if (parent === card) break;
      }
      return { src: new URL(img.currentSrc || img.src).pathname, naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight, heading: card?.querySelector('h3')?.textContent.trim(), imageBox, cardBox,
        renderedAspect: imageBox.width / imageBox.height, clippedBy,
        insideCard: Boolean(cardBox && imageBox.left >= cardBox.left - 1 && imageBox.right <= cardBox.right + 1
          && imageBox.top >= cardBox.top - 1 && imageBox.bottom <= cardBox.bottom + 1),
        withinViewportX: imageBox.left >= -1 && imageBox.right <= innerWidth + 1 };
    }) : null;
    check(`${label}:${expected.name}-selected-team-photo`, measured?.src === expected.src && measured.naturalWidth > 0
      && measured.naturalHeight > 0 && new RegExp(expected.heading, 'i').test(measured.heading ?? ''), { image: measured });
    check(`${label}:${expected.name}-team-photo-layout`, measured?.imageBox.width > 0 && measured.imageBox.height > 0
      && Math.abs(measured.renderedAspect - aspect) <= aspect * 0.025 && measured.insideCard
      && measured.withinViewportX && measured.clippedBy.length === 0, { expectedAspect: aspect, image: measured });
  }
  const redPortraitCount = await page.$$eval(`img[src="${ORIGINAL_CEO}"]`, images => images.length);
  check(`${label}:archived-red-ceo-not-selected`, redPortraitCount === 0, { count: redPortraitCount });
  if (screenshot) {
    const selected = await page.$(`img[src="${SELECTED_CEO}"]`);
    const cardsHandle = selected ? await selected.evaluateHandle((img, otherSource) => {
      for (let parent = img.parentElement; parent; parent = parent.parentElement) {
        if (parent.querySelector('h3') && [...parent.querySelectorAll('img')].some(other => new URL(other.src).pathname === otherSource)) return parent;
      }
      return null;
    }, ORIGINAL_PARTNER) : null;
    const cards = cardsHandle?.asElement();
    check(`${label}:ceo-section-screenshot-target`, Boolean(cards));
    if (cards) await capture(page, screenshot, cards);
    if (cardsHandle) await cardsHandle.dispose();
  }
}

async function noRejectedPortrait(page, label) {
  const rejected = await page.evaluate(({ selected, rejectedPaths }) => {
    // The restored navy hero and newly selected team artwork are explicitly
    // user-approved. Reject retired paths, not generated portraits in general.
    return [...document.querySelectorAll('img, source, meta[property="og:image"], meta[name="twitter:image"]')]
      .flatMap(el => [el.getAttribute('src'), el.getAttribute('content'),
        ...(el.getAttribute('srcset') ?? '').split(',').map(candidate => candidate.trim().split(/\s+/)[0])])
      .filter(Boolean)
      .map(value => { try { return new URL(value, location.href).pathname; } catch { return value; } })
      .filter(value => value !== selected && (rejectedPaths.includes(value)
        || /^\/about\/ksenia-founder-editorial(?:-|\.)/i.test(value)));
  }, { selected: PORTRAIT, rejectedPaths: REJECTED_PORTRAITS });
  check(`${label}:no-rejected-portrait`, rejected.length === 0, { selectedPortrait: PORTRAIT, rejected });
}

async function tidsAppearance(page, label) {
  const badges = await page.$$('[data-iata-tids]');
  const measured = [];
  for (const badge of badges) {
    const image = await badge.$('img');
    if (image) await page.waitForFunction(img => img.complete, { timeout: 15000 }, image);
    const stamp = image ? await image.evaluate(img => {
      const filters = [];
      for (let p = img; p; p = p.parentElement) {
        const filter = getComputedStyle(p).filter;
        if (filter !== 'none') filters.push({ tag: p.tagName, filter });
      }
      return { src: new URL(img.currentSrc || img.src).pathname, naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight, filters, mixBlendMode: getComputedStyle(img).mixBlendMode };
    }) : null;
    measured.push({ background: await effectiveBackground(badge), stamp });
  }
  check(`${label}:dark-tids-original-stamp`, measured.length > 0 && measured.every(item => item.background?.isDark
    && item.stamp?.src === TIDS_STAMP && item.stamp.naturalWidth === 1420 && item.stamp.naturalHeight === 1420
    && item.stamp.filters.length === 0 && item.stamp.mixBlendMode === 'normal'), { badges: measured });
}

async function footerCredentials(page, label) {
  const previousScroll = await page.evaluate(() => ({ x: scrollX, y: scrollY }));
  const badge = await page.$('footer [data-iata-tids]');
  let wrapperHandle;
  try {
    check(`${label}:footer-tids-present`, Boolean(badge));
    if (!badge) return;
    const image = await badge.$('img');
    await loadImage(page, image);
    await paint(page, badge);
    const background = await effectiveBackground(badge);
    const stamp = image ? await image.evaluate(img => ({ src: new URL(img.currentSrc || img.src).pathname,
      naturalWidth: img.naturalWidth, naturalHeight: img.naturalHeight, filter: getComputedStyle(img).filter })) : null;
    check(`${label}:footer-tids-dark-and-loaded`, background?.isDark && stamp?.src === TIDS_STAMP
      && stamp.naturalWidth === 1420 && stamp.naturalHeight === 1420 && stamp.filter === 'none', { background, stamp });
    wrapperHandle = await badge.evaluateHandle(el => el.parentElement);
    await capture(page, 'footer-credentials-mobile', wrapperHandle.asElement());
  } finally {
    if (wrapperHandle) await wrapperHandle.dispose();
    await page.evaluate(({ x, y }) => window.scrollTo({ left: x, top: y, behavior: 'instant' }), previousScroll);
    await settle(page);
  }
}

async function capture(page, name, handle = null) {
  const filename = `${name}.png`;
  let hiddenNavigation;
  try {
    if (handle) {
      // Element screenshots can extend beyond the viewport. Keep the fixed
      // site nav from being composited through the middle of that long image.
      hiddenNavigation = await page.evaluateHandle(() => [...document.querySelectorAll('nav')]
        .filter(nav => getComputedStyle(nav).position === 'fixed')
        .map(nav => {
          const previousStyle = nav.getAttribute('style');
          nav.style.setProperty('display', 'none', 'important');
          return { nav, previousStyle };
        }));
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      await handle.screenshot({ path: path.join(ARTIFACTS, filename), captureBeyondViewport: true });
    } else {
      await page.screenshot({ path: path.join(ARTIFACTS, filename), fullPage: false });
    }
    report.screenshots.push(filename);
  } catch (error) {
    check(`screenshot:${name}`, false, { error: error.message });
  } finally {
    if (hiddenNavigation) {
      await hiddenNavigation.evaluate(items => {
        for (const { nav, previousStyle } of items) {
          if (previousStyle === null) nav.removeAttribute('style');
          else nav.setAttribute('style', previousStyle);
        }
      }).catch(error => check(`screenshot:${name}:restore-nav`, false, { error: error.message }));
      await hiddenNavigation.dispose();
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    }
  }
}

async function navigate(page, route, label) {
  const response = await page.goto(`${origin}${route}`, { waitUntil: 'domcontentloaded', timeout: 30000 });
  check(`${label}:http`, response?.status() === 200, { route, status: response?.status() });
  await page.waitForSelector('h1', { timeout: 15000 });
  await settle(page);
}

async function noHorizontalOverflow(page, label) {
  const geometry = await page.evaluate(() => ({ viewport: innerWidth, document: document.documentElement.scrollWidth }));
  check(`${label}:document-width`, geometry.document <= geometry.viewport + 1, geometry);
}

async function aboutHeading(page, label) {
  const heading = await page.$('h1');
  await paint(page, heading);
  const measured = heading ? await heading.evaluate(el => {
    const box = node => { const r = node.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height }; };
    const r = box(el), parent = box(el.parentElement), style = getComputedStyle(el);
    const range = document.createRange(); range.selectNodeContents(el);
    const textRects = [...range.getClientRects()].filter(r => r.width > 0 && r.height > 0)
      .map(r => ({ left: r.left, right: r.right, top: r.top, bottom: r.bottom }));
    const clippedBy = [];
    for (let p = el; p; p = p.parentElement) {
      const s = getComputedStyle(p), b = p.getBoundingClientRect();
      if (/(hidden|clip|auto|scroll)/.test(s.overflowX) && textRects.some(t => t.left < b.left - 1 || t.right > b.right + 1)) clippedBy.push(p.tagName);
    }
    return { text: el.textContent.trim(), box: r, parent, fontSize: style.fontSize, lineHeight: style.lineHeight,
      scrollWidth: el.scrollWidth, clientWidth: el.clientWidth, textRects, clippedBy,
      boxFits: r.left >= -1 && r.right <= innerWidth + 1 && r.left >= parent.left - 1 && r.right <= parent.right + 1,
      textFits: el.scrollWidth <= el.clientWidth + 1 && textRects.every(t => t.left >= parent.left - 1 && t.right <= parent.right + 1 && t.left >= -1 && t.right <= innerWidth + 1) };
  }) : null;
  check(`${label}:h1-bounds`, measured?.boxFits && measured.textFits && measured.clippedBy.length === 0, { heading: measured });
}

async function home(page, view) {
  const label = `${view.name}:home`;
  await navigate(page, '/ru/', label);
  const badge = await page.$('[data-iata-tids]');
  await paint(page, badge);
  const stamp = badge ? await badge.$('img') : null;
  if (stamp) {
    // Do not scroll: first-viewport placement is the feature under test.
    await page.waitForFunction(img => img.complete, { timeout: 15000 }, stamp);
  }
  const measured = await page.evaluate(() => {
    const badge = document.querySelector('[data-iata-tids]');
    const code = badge?.querySelector('dd');
    const img = badge?.querySelector('img');
    const rect = el => { const r = el.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height }; };
    if (!badge || !code) return { exists: false };
    const b = rect(badge), c = rect(code);
    const x = (c.left + c.right) / 2, y = (c.top + c.bottom) / 2;
    const front = document.elementFromPoint(x, y);
    return {
      exists: true, code: code.textContent.trim(), badge: b, codeBox: c,
      viewport: { width: innerWidth, height: innerHeight },
      unobscured: Boolean(front && (front === code || code.contains(front))),
      imageLoaded: Boolean(img?.complete && img.naturalWidth > 0),
      badgeWithinViewport: b.left >= -1 && b.right <= innerWidth + 1 && b.top >= -1 && b.bottom <= innerHeight + 1,
      codeInsideBadge: c.left >= b.left - 1 && c.right <= b.right + 1 && c.top >= b.top - 1 && c.bottom <= b.bottom + 1,
    };
  });
  check(`${label}:tids-first-viewport`, measured.exists && measured.code === '96258890'
    && measured.badgeWithinViewport && measured.codeInsideBadge && measured.unobscured && measured.imageLoaded, measured);
  await noHorizontalOverflow(page, label);
  await capture(page, `home-hero-${view.name}`);
  await noRejectedPortrait(page, label);
  await tidsAppearance(page, label);
  await selectedTeamPortraits(page, label, 3 / 4, `home-ceo-section-${view.name}`);
}

async function partnershipPortraits(page, view, label) {
  for (const expected of PARTNERSHIP_PORTRAITS) {
    const figure = await page.$(`article#story-chapter-3 ${expected.selector}`);
    const image = figure ? await figure.$(`img[src="${expected.src}"]`) : null;
    await loadImage(page, image);
    const measured = figure ? await figure.evaluate((fig, expected) => {
      const chapter = fig.closest('article');
      const image = [...fig.querySelectorAll('img')].find(img => new URL(img.currentSrc || img.src).pathname === expected.src);
      const rect = el => { const r = el.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height }; };
      const figureBox = rect(fig), chapterBox = rect(chapter), heading = chapter.querySelector('h2');
      const headingBox = heading ? rect(heading) : null;
      const textParagraphs = [...chapter.querySelectorAll('p')].filter(p => !p.closest('figure'));
      const lastParagraphBottom = textParagraphs.length ? Math.max(...textParagraphs.map(p => rect(p).bottom)) : null;
      const caption = fig.querySelector('figcaption')?.textContent.replace(/\s+/g, ' ').trim() ?? '';
      if (!image) return { exists: false, chapterId: chapter.id, caption };
      const imageBox = rect(image), clippedBy = [];
      const inside = (inner, outer) => inner.left >= outer.left - 1 && inner.right <= outer.right + 1
        && inner.top >= outer.top - 1 && inner.bottom <= outer.bottom + 1;
      for (let p = image.parentElement; p; p = p.parentElement) {
        const s = getComputedStyle(p), box = p.getBoundingClientRect();
        if ((/(hidden|clip|auto|scroll)/.test(s.overflowX) && (imageBox.left < box.left - 1 || imageBox.right > box.right + 1))
          || (/(hidden|clip|auto|scroll)/.test(s.overflowY) && (imageBox.top < box.top - 1 || imageBox.bottom > box.bottom + 1))) clippedBy.push(p.tagName);
        if (p === chapter) break;
      }
      const center = box => (box.left + box.right) / 2;
      return {
        exists: true, chapterId: chapter.id, src: new URL(image.currentSrc || image.src).pathname,
        naturalWidth: image.naturalWidth, naturalHeight: image.naturalHeight, imageBox, figureBox, chapterBox,
        renderedAspect: imageBox.width / imageBox.height, expectedAspect: expected.aspect,
        clippedBy, insideFigure: inside(imageBox, figureBox), insideChapter: inside(figureBox, chapterBox),
        withinViewportX: figureBox.left >= -1 && figureBox.right <= innerWidth + 1,
        belowHeading: Boolean(headingBox && figureBox.top >= headingBox.bottom - 1),
        afterStoryParagraphs: lastParagraphBottom !== null && figureBox.top >= lastParagraphBottom - 1,
        onExpectedDesktopSide: innerWidth < 1024 || (expected.name === 'partner'
          ? center(figureBox) < center(chapterBox) : center(figureBox) > center(chapterBox)),
        caption, captionReferences2015: /2015/.test(caption),
        captionClaimsPhotoDate: /(?:фото|снимок|кадр|портрет)\s*(?:от|в|за|:)?\s*2015|(?:photo(?:graph)?|portrait|image)\s*(?:taken\s*)?(?:in|from|of)?\s*2015/i.test(caption),
      };
    }, expected) : null;
    check(`${label}:chapter3-${expected.name}-asset`, measured?.exists && measured.chapterId === 'story-chapter-3'
      && measured.src === expected.src && measured.naturalWidth > 0 && measured.naturalHeight > 0, { portrait: measured });
    check(`${label}:chapter3-${expected.name}-layout`, measured?.exists
      && Math.abs(measured.renderedAspect - expected.aspect) <= expected.aspect * 0.025
      && measured.imageBox.width > 0 && measured.imageBox.height > 0
      && measured.insideFigure && measured.insideChapter && measured.withinViewportX && measured.clippedBy.length === 0
      && measured.onExpectedDesktopSide && (expected.name === 'partner'
        ? measured.figureBox.width <= 322 && measured.belowHeading : measured.afterStoryParagraphs), { portrait: measured });
    check(`${label}:chapter3-${expected.name}-caption-role`, measured?.captionReferences2015
      && !measured.captionClaimsPhotoDate, { caption: measured?.caption });
    if (view.name === 'desktop') await capture(page, expected.screenshot, figure);
  }
}

async function stagedTeamPortrait(page, view, label) {
  const figure = await page.$('section[aria-labelledby="story-team-title"] figure[data-story-team-stage]');
  const image = figure ? await figure.$(`img[src="${TEAM_STAGE}"]`) : null;
  await loadImage(page, image);
  const measured = figure ? await figure.evaluate((fig, expected) => {
    const section = fig.closest('section'), heading = section.querySelector('#story-team-title');
    const image = fig.querySelector('img'), ceo = section.querySelector(`img[src="${expected.ceo}"]`);
    const rect = el => { const r = el.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height }; };
    const figureBox = rect(fig), imageBox = image ? rect(image) : null, clippedBy = [];
    if (image) for (let parent = image.parentElement; parent; parent = parent.parentElement) {
      const style = getComputedStyle(parent), box = rect(parent);
      if ((/(hidden|clip|auto|scroll)/.test(style.overflowX) && (imageBox.left < box.left - 1 || imageBox.right > box.right + 1))
        || (/(hidden|clip|auto|scroll)/.test(style.overflowY) && (imageBox.top < box.top - 1 || imageBox.bottom > box.bottom + 1))) clippedBy.push(parent.tagName);
      if (parent === section) break;
    }
    const naturalAspect = image?.naturalWidth / image?.naturalHeight;
    const renderedAspect = imageBox ? imageBox.width / imageBox.height : null;
    return { src: image ? new URL(image.currentSrc || image.src).pathname : null,
      naturalWidth: image?.naturalWidth, naturalHeight: image?.naturalHeight, naturalAspect, renderedAspect,
      objectFit: image ? getComputedStyle(image).objectFit : null, imageBox, figureBox, clippedBy,
      withinViewportX: figureBox.left >= -1 && figureBox.right <= innerWidth + 1,
      insideFigure: Boolean(imageBox && imageBox.left >= figureBox.left - 1 && imageBox.right <= figureBox.right + 1
        && imageBox.top >= figureBox.top - 1 && imageBox.bottom <= figureBox.bottom + 1),
      belowHeading: Boolean(heading && figureBox.top >= rect(heading).bottom - 1),
      beforeCeoCards: Boolean(ceo && figureBox.bottom <= rect(ceo).top + 1
        && (fig.compareDocumentPosition(ceo) & Node.DOCUMENT_POSITION_FOLLOWING)),
      caption: fig.querySelector('figcaption')?.textContent.replace(/\s+/g, ' ').trim() ?? '' };
  }, { ceo: SELECTED_CEO }) : null;
  check(`${label}:staged-team-asset`, measured?.src === TEAM_STAGE && measured.naturalWidth > 0 && measured.naturalHeight > 0, { team: measured });
  check(`${label}:staged-team-full-image-layout`, measured?.imageBox?.width > 0 && measured.imageBox.height > 0
    && Math.abs(measured.naturalAspect - 16 / 9) <= 16 / 9 * 0.025
    && Math.abs(measured.renderedAspect - 16 / 9) <= 16 / 9 * 0.025
    && Math.abs(measured.renderedAspect - measured.naturalAspect) <= measured.naturalAspect * 0.005
    && measured.insideFigure && measured.withinViewportX && measured.clippedBy.length === 0
    && measured.belowHeading && measured.beforeCeoCards, { expectedAspect: 16 / 9, team: measured });
  check(`${label}:staged-team-caption`, ['Постановочный командный портрет La Royal Event', 'Staged La Royal Event team portrait'].includes(measured?.caption), { caption: measured?.caption });
  await capture(page, `about-team-stage-${view.name}`, figure);
}

async function about(page, view) {
  const label = `${view.name}:about`;
  await navigate(page, '/ru/about/', label);
  await aboutHeading(page, label);
  const portrait = await page.$(`#history img[src="${PORTRAIT}"]`);
  await loadImage(page, portrait);
  const portraitState = await page.evaluate(expected => {
    const img = [...document.querySelectorAll('#history img')].find(i => new URL(i.src).pathname === expected);
    return {
      portrait: img ? { src: img.getAttribute('src'), naturalWidth: img.naturalWidth, naturalHeight: img.naturalHeight, width: img.getBoundingClientRect().width } : null,
      oldTeamImage: [...document.images].some(i => new URL(i.src).pathname.endsWith('/team-full-1.jpg')),
      bannedPhrases: ['Я начинала одна', 'Ксения начинала одна'].filter(t => document.body.innerText.includes(t)),
    };
  }, PORTRAIT);
  check(`${label}:portrait-and-copy`, portraitState.portrait?.naturalWidth > 0
    && portraitState.portrait.width > 0 && !portraitState.oldTeamImage && portraitState.bannedPhrases.length === 0, portraitState);
  if (view.name === 'desktop') await capture(page, 'about-portrait-desktop', portrait);

  await noRejectedPortrait(page, label);
  const firstChapter = await page.evaluate(archived => {
    const chapter = document.querySelector('article#story-chapter-1');
    const references = [...document.querySelectorAll('[src], [srcset], meta[property="og:image"], meta[name="twitter:image"]')]
      .flatMap(el => [el.getAttribute('src'), el.getAttribute('srcset'), el.getAttribute('content')])
      .filter(value => value?.includes(archived));
    return { exists: Boolean(chapter), heading: chapter?.querySelector('h2')?.textContent.trim(),
      hasStoryText: Boolean(chapter?.querySelector('p')?.textContent.trim()),
      firstChapter: Boolean(chapter && [...chapter.closest('section').querySelectorAll('article')][0] === chapter),
      archivedPhotoReferences: references };
  }, ARCHIVED_CEREMONY);
  check(`${label}:opening-chapter-without-archived-photo`, firstChapter.exists && firstChapter.firstChapter
    && firstChapter.heading && firstChapter.hasStoryText && firstChapter.archivedPhotoReferences.length === 0, firstChapter);
  await partnershipPortraits(page, view, label);
  await stagedTeamPortrait(page, view, label);
  await selectedTeamPortraits(page, label, 4 / 5);
  await tidsAppearance(page, label);

  const sectionHandle = await page.evaluateHandle(() => [...document.querySelectorAll('h2')]
    .find(h => /Четыре направления|Четыре бренда|Four brands/.test(h.textContent))?.closest('section') ?? null);
  const section = sectionHandle.asElement();
  check(`${label}:brand-section`, Boolean(section));
  if (section) {
    for (const img of await section.$$('img')) await loadImage(page, img);
    const logos = await section.evaluate(el => [...el.querySelectorAll('img')].map(img => {
      const r = img.getBoundingClientRect(), card = img.closest('article'), c = card?.getBoundingClientRect();
      return { src: new URL(img.currentSrc || img.src).pathname, naturalWidth: img.naturalWidth, naturalHeight: img.naturalHeight,
        width: r.width, height: r.height, cardText: card?.innerText ?? '',
        insideCard: Boolean(c && r.left >= c.left - 1 && r.right <= c.right + 1) };
    }));
    check(`${label}:four-loaded-brand-logos`, logos.length === 4 && BRANDS.every(([name, src]) => logos.some(img =>
      img.src === src && img.cardText.includes(name) && img.naturalWidth > 0 && img.naturalHeight > 0
      && img.width > 0 && img.height > 0 && img.insideCard)), { expected: BRANDS, actual: logos });
    const surfaces = [];
    for (const [name] of BRANDS) {
      const containerHandle = await section.evaluateHandle((el, name) => [...el.querySelectorAll('article')]
        .find(article => article.querySelector('h3')?.textContent.trim() === name)?.querySelector('[data-brand-logo]') ?? null, name);
      const container = containerHandle.asElement();
      surfaces.push({ name, background: await effectiveBackground(container) });
      await containerHandle.dispose();
    }
    check(`${label}:brand-logo-surfaces-dark`, surfaces.every(item => item.background?.isDark), { surfaces });
    await brandArtworkGeometry(section, label);
  }
  await noHorizontalOverflow(page, label);
  await capture(page, `about-brands-${view.name}`, section);
  await sectionHandle.dispose();
}

async function portfolio(page, view) {
  const label = `${view.name}:portfolio`;
  await navigate(page, '/ru/portfolio/', label);
  let topCard;
  for (const [id, count] of [['top-xp', 100], ['alfa-bank-egypt', 35]]) {
    const card = await page.$(`a[href$="/portfolio/${id}"], a[href$="/portfolio/${id}/"]`);
    if (id === 'top-xp') topCard = card;
    check(`${label}:${id}:card`, Boolean(card));
    if (!card) continue;
    await card.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await paint(page, card);
    const img = await card.$('img');
    if (img) await loadImage(page, img);
    const imageState = img ? await img.evaluate(el => ({ src: el.getAttribute('src'), naturalWidth: el.naturalWidth, naturalHeight: el.naturalHeight })) : null;
    check(`${label}:${id}:image-loaded`, imageState?.naturalWidth > 0 && imageState?.naturalHeight > 0, { image: imageState });
    const measured = await card.evaluate((el, count) => {
      const normalize = s => s.replace(/\s+/g, ' ').trim();
      const badge = [...el.querySelectorAll('span')].find(s => normalize(s.textContent) === `${count} человек`);
      if (!badge) return { exists: false, expected: `${count} человек` };
      const r = badge.getBoundingClientRect(), c = el.getBoundingClientRect(), style = getComputedStyle(badge);
      const range = document.createRange(); range.selectNodeContents(badge);
      const textRects = [...range.getClientRects()].filter(x => x.width > 0 && x.height > 0);
      const lines = [];
      for (const r of textRects) if (!lines.some(y => Math.abs(y - r.top) < 2)) lines.push(r.top);
      const heading = el.querySelector('h3');
      const headingBox = heading?.getBoundingClientRect();
      const headingRange = document.createRange();
      if (heading) headingRange.selectNodeContents(heading);
      const headingRects = heading ? [...headingRange.getClientRects()].filter(t => t.width > 0 && t.height > 0) : [];
      const intersects = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1
        && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
      const clippedBy = [];
      for (let p = heading; p; p = p.parentElement) {
        const s = getComputedStyle(p), b = p.getBoundingClientRect();
        if ((/(hidden|clip|auto|scroll)/.test(s.overflowX) && headingRects.some(t => t.left < b.left - 1 || t.right > b.right + 1))
          || (/(hidden|clip|auto|scroll)/.test(s.overflowY) && headingRects.some(t => t.top < b.top - 1 || t.bottom > b.bottom + 1))) clippedBy.push(p.tagName);
      }
      return { exists: true, text: normalize(badge.textContent), whiteSpace: style.whiteSpace,
        lineCount: lines.length, badge: { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height },
        card: { left: c.left, right: c.right, top: c.top, bottom: c.bottom },
        textFits: badge.scrollWidth <= badge.clientWidth + 1,
        insideCard: r.left >= c.left - 1 && r.right <= c.right + 1 && r.top >= c.top - 1 && r.bottom <= c.bottom + 1,
        heading: heading ? { text: normalize(heading.textContent), scrollWidth: heading.scrollWidth, clientWidth: heading.clientWidth,
          box: { left: headingBox.left, right: headingBox.right, top: headingBox.top, bottom: headingBox.bottom }, clippedBy,
          fitsCard: headingBox.left >= c.left - 1 && headingBox.right <= c.right + 1 && headingBox.top >= c.top - 1 && headingBox.bottom <= c.bottom + 1
            && heading.scrollWidth <= heading.clientWidth + 1 && headingRects.every(t => t.left >= c.left - 1 && t.right <= c.right + 1),
          overlapsCount: intersects(headingBox, r) || headingRects.some(t => intersects(t, r)) } : null };
    }, count);
    check(`${label}:${id}:single-line-count`, measured.exists && measured.whiteSpace === 'nowrap'
      && measured.lineCount === 1 && measured.textFits && measured.insideCard, measured);
    check(`${label}:${id}:heading-no-overlap-or-clipping`, measured.heading?.fitsCard
      && !measured.heading.overlapsCount && measured.heading.clippedBy.length === 0, { heading: measured.heading, count: measured.badge });
  }
  await noHorizontalOverflow(page, label);
  if (!view.metricsOnly) await capture(page, `portfolio-topxp-${view.name}`, topCard);
}

async function contact(page, view, language = 'ru') {
  const label = `${view.name}:contact:${language}`;
  await navigate(page, `/${language}/contact/`, label);
  const measured = await page.evaluate(street => {
    const normalize = s => s.replace(/\s+/g, ' ').trim();
    // Footer repeats the same offices and includes a city heading inside address.
    // Compare unique postal addresses, not the number of DOM address elements.
    const rawAddresses = [...document.querySelectorAll('address')].map(el => normalize(el.innerText));
    const addresses = [...new Set(rawAddresses.map(text => text.replace(/^(?:Каир|Cairo|Шарм-эль-Шейх|Sharm El Sheikh)\s+/i, '')))];
    const postal = [];
    function visit(value) {
      if (!value || typeof value !== 'object') return;
      if ([].concat(value['@type'] ?? []).includes('PostalAddress')) postal.push(value);
      for (const item of Object.values(value)) if (item && typeof item === 'object') {
        if (Array.isArray(item)) item.forEach(visit); else visit(item);
      }
    }
    for (const script of document.querySelectorAll('script[type="application/ld+json"]')) {
      try { visit(JSON.parse(script.textContent)); } catch { /* Report missing schema below. */ }
    }
    const schema = [...new Map(postal.map(a => [JSON.stringify(a), a])).values()];
    const cairo = schema.find(a => a.addressLocality === 'New Cairo');
    const sharm = schema.find(a => a.addressLocality === 'Sharm El Sheikh');
    return { addresses, rawAddresses, schema, schemaCities: [...new Set(schema.map(a => a.addressLocality))],
      visibleCairo: addresses.some(a => a.includes(street) && /New Cairo,?\s+0000/.test(a)),
      visibleSharm: addresses.some(a => a.includes('Genena City Mall, office 3090') && /Sharm El Sheikh,?\s+19090/.test(a)),
      cairoSchema: Boolean(cairo && cairo.streetAddress === street && cairo.postalCode === '0000' && cairo.addressCountry === 'EG'),
      sharmSchema: Boolean(sharm && sharm.streetAddress === 'Genena City Mall, office 3090' && sharm.postalCode === '19090' && sharm.addressCountry === 'EG') };
  }, CAIRO_STREET);
  check(`${label}:two-office-addresses`, measured.addresses.length === 2 && measured.schemaCities.length === 2 && measured.visibleCairo
    && measured.visibleSharm && measured.cairoSchema && measured.sharmSchema, measured);
  const cairoHandle = await page.evaluateHandle(street => [...document.querySelectorAll('address')]
    .find(el => el.textContent.includes(street)) ?? null, CAIRO_STREET);
  const cairo = cairoHandle.asElement();
  if (cairo) await cairo.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await settle(page);
  await paint(page, cairo);
  await noHorizontalOverflow(page, label);
  if (view.name === 'mobile' && language === 'ru') {
    await capture(page, 'contact-cairo-mobile');
    await footerCredentials(page, label);
  }
  await cairoHandle.dispose();
}

async function scenario(name, fn, page, fallbackScreenshots = []) {
  try { await fn(); } catch (error) { check(`${name}:exception`, false, { error: error.stack ?? error.message }); }
  finally {
    for (const name of fallbackScreenshots) {
      if (!report.screenshots.includes(`${name}.png`)) await capture(page, name);
    }
  }
}

try {
  await fsp.mkdir(ARTIFACTS, { recursive: true });
  if (process.platform !== 'linux' || !(process.env.GITHUB_ACTIONS === 'true' || process.env.CI === 'true')) {
    throw new Error('This script launches Chromium only in Linux CI; local browser launch is intentionally disabled.');
  }
  if (!fs.existsSync(path.join(DIST, 'index.html'))) throw new Error('Build dist first with npm run build:com.');
  realDist = await fsp.realpath(DIST);
  const executablePath = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/google/chrome/chrome']
    .filter(Boolean).find(candidate => fs.existsSync(candidate));
  if (!executablePath) throw new Error('No existing Chrome found. Set CHROME_PATH; this script never downloads a browser.');
  server = http.createServer((req, res) => { void serve(req, res); });
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  origin = `http://127.0.0.1:${server.address().port}`;
  report.origin = origin;
  report.chrome = executablePath;
  browser = await puppeteer.launch({ executablePath, headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  report.browserVersion = await browser.version();
  for (const view of VIEWPORTS) {
    const context = await browser.createBrowserContext();
    try {
      const page = await context.newPage();
      // This is an isolated local CI origin; consent UI is outside this review.
      await page.evaluateOnNewDocument(() => {
        if (location.hostname === '127.0.0.1') localStorage.setItem('cookie-consent', 'true');
      });
      await page.setViewport({ width: view.width, height: view.height, deviceScaleFactor: 1, isMobile: view.width < 600, hasTouch: view.width < 600 });
      await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
      await page.setBypassServiceWorker(true);
      await page.setRequestInterception(true);
      page.on('request', request => {
        const url = request.url();
        if (url.startsWith(origin + '/') || /^(?:data:|blob:|about:)/.test(url)) void request.continue().catch(() => {});
        else { report.blockedRequests.push({ viewport: view.name, url }); void request.abort('blockedbyclient').catch(() => {}); }
      });
      page.on('pageerror', error => report.pageErrors.push({ viewport: view.name, error: String(error) }));
      page.on('requestfailed', request => {
        if (request.url().startsWith(origin + '/') && request.failure()?.errorText !== 'net::ERR_ABORTED') {
          report.failedLocalRequests.push({ viewport: view.name, url: request.url(), type: request.resourceType(), error: request.failure()?.errorText });
        }
      });
      page.on('response', response => {
        if (response.url().startsWith(origin + '/') && response.status() >= 400) report.failedLocalRequests.push({ viewport: view.name, url: response.url(), status: response.status(), type: response.request().resourceType() });
      });
      if (view.metricsOnly) {
        await scenario(`${view.name}:about`, async () => {
          await navigate(page, '/ru/about/', `${view.name}:about`);
          await aboutHeading(page, `${view.name}:about`);
          await noHorizontalOverflow(page, `${view.name}:about`);
        }, page);
        await scenario(`${view.name}:portfolio`, () => portfolio(page, view), page);
      } else {
        await scenario(`${view.name}:home`, () => home(page, view), page, [`home-hero-${view.name}`, `home-ceo-section-${view.name}`]);
        await scenario(`${view.name}:about`, () => about(page, view), page,
          view.name === 'desktop' ? ['about-portrait-desktop', ...PARTNERSHIP_PORTRAITS.map(item => item.screenshot), 'about-team-stage-desktop', 'about-brands-desktop'] : ['about-team-stage-mobile', 'about-brands-mobile']);
        await scenario(`${view.name}:portfolio`, () => portfolio(page, view), page, [`portfolio-topxp-${view.name}`]);
        await scenario(`${view.name}:contact:ru`, () => contact(page, view), page,
          view.name === 'mobile' ? ['contact-cairo-mobile', 'footer-credentials-mobile'] : []);
        await scenario(`${view.name}:contact:en`, () => contact(page, view, 'en'), page);
      }
    } finally { await context.close(); }
  }
  check('browser:no-runtime-errors', report.pageErrors.length === 0, { errors: report.pageErrors });
  const criticalRequests = report.failedLocalRequests.filter(r => ['script', 'stylesheet', 'font'].includes(r.type));
  check('browser:local-assets', criticalRequests.length === 0, { failures: criticalRequests });
  check('artifacts:fifteen-screenshots', report.screenshots.length === 15, { screenshots: report.screenshots });
} catch (error) {
  check('runner:fatal', false, { error: error.stack ?? error.message });
} finally {
  if (browser) await browser.close().catch(error => report.errors.push(`browser-close: ${error.message}`));
  if (server) {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
  report.finishedAt = new Date().toISOString();
  report.ok = report.errors.length === 0;
  await fsp.mkdir(ARTIFACTS, { recursive: true });
  await fsp.writeFile(path.join(ARTIFACTS, 'layout-report.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({ ok: report.ok, checks: report.checks.length, errors: report.errors, screenshots: report.screenshots, report: path.join(ARTIFACTS, 'layout-report.json') }, null, 2));
  if (!report.ok) process.exitCode = 1;
}
