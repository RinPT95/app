/* ==========================================================================
   RinApp v11.0 · Offline ISO/IEC 18004 QR SVG Engine & Multi-Device Shortlink
   Zero external dependencies · Works 100% offline on PC, iOS & Android
   ========================================================================== */
(function () {
  'use strict';

  // Version 1..8 at ECC Level L: [totalCodewords, dataCodewords, numBlocks, alignCenters]
  const QR_VERSIONS_L = [
    null,
    { ver: 1, size: 21, dataBytes: 19, ecPerBlock: 7, blocks: 1, align: [] },
    { ver: 2, size: 25, dataBytes: 34, ecPerBlock: 10, blocks: 1, align: [6, 18] },
    { ver: 3, size: 29, dataBytes: 55, ecPerBlock: 15, blocks: 1, align: [6, 22] },
    { ver: 4, size: 33, dataBytes: 80, ecPerBlock: 20, blocks: 1, align: [6, 26] },
    { ver: 5, size: 37, dataBytes: 108, ecPerBlock: 26, blocks: 1, align: [6, 30] },
    { ver: 6, size: 41, dataBytes: 136, ecPerBlock: 18, blocks: 2, align: [6, 34] },
    { ver: 7, size: 45, dataBytes: 156, ecPerBlock: 20, blocks: 2, align: [6, 22, 38] },
    { ver: 8, size: 49, dataBytes: 194, ecPerBlock: 24, blocks: 2, align: [6, 24, 42] }
  ];

  // GF(256) tables with primitive polynomial 0x11D
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (function initGf() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) {
      GF_EXP[i] = GF_EXP[i - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    let poly = new Uint8Array([1]);
    for (let i = 0; i < degree; i++) {
      const next = new Uint8Array(poly.length + 1);
      const root = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], root);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeRemainder(data, ecLen) {
    const gen = rsGeneratorPoly(ecLen);
    const rem = new Uint8Array(ecLen);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ rem[0];
      for (let j = 0; j < ecLen - 1; j++) {
        rem[j] = rem[j + 1] ^ gfMul(gen[j + 1], factor);
      }
      rem[ecLen - 1] = gfMul(gen[ecLen], factor);
    }
    return rem;
  }

  function pickQrVersion(byteLen) {
    for (let v = 1; v < QR_VERSIONS_L.length; v++) {
      const spec = QR_VERSIONS_L[v];
      // Mode(4 bits) + Count(8 bits for v1..9) + Data + Terminator <= dataBytes * 8
      const maxPayload = spec.dataBytes - 2;
      if (byteLen <= maxPayload) return spec;
    }
    return null;
  }

  function encodeQrCodewords(utf8Bytes, spec) {
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };

    // Byte mode indicator (0100) + 8-bit character count (for Version 1..9)
    pushBits(0b0100, 4);
    pushBits(utf8Bytes.length, 8);
    for (let i = 0; i < utf8Bytes.length; i++) pushBits(utf8Bytes[i], 8);

    const capacityBits = spec.dataBytes * 8;
    const termLen = Math.min(4, capacityBits - bits.length);
    pushBits(0, termLen);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCodewords = new Uint8Array(spec.dataBytes);
    for (let i = 0; i < bits.length / 8; i++) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i * 8 + j];
      dataCodewords[i] = b;
    }
    const padBytes = [0xec, 0x11];
    for (let i = bits.length / 8, p = 0; i < spec.dataBytes; i++, p++) {
      dataCodewords[i] = padBytes[p & 1];
    }

    const blockDataLen = spec.dataBytes / spec.blocks;
    const dataBlocks = [];
    const ecBlocks = [];
    for (let b = 0; b < spec.blocks; b++) {
      const slice = dataCodewords.slice(b * blockDataLen, (b + 1) * blockDataLen);
      dataBlocks.push(slice);
      ecBlocks.push(rsComputeRemainder(slice, spec.ecPerBlock));
    }

    const finalBytes = [];
    for (let i = 0; i < blockDataLen; i++) {
      for (let b = 0; b < spec.blocks; b++) finalBytes.push(dataBlocks[b][i]);
    }
    for (let i = 0; i < spec.ecPerBlock; i++) {
      for (let b = 0; b < spec.blocks; b++) finalBytes.push(ecBlocks[b][i]);
    }
    return finalBytes;
  }

  function computeFormatBits(eccBits, mask) {
    const data = (eccBits << 3) | mask;
    let rem = data << 10;
    for (let i = 14; i >= 10; i--) {
      if ((rem >>> i) & 1) rem ^= 0x537 << (i - 10);
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  function computeVersionBits(ver) {
    let rem = ver << 12;
    for (let i = 17; i >= 12; i--) {
      if ((rem >>> i) & 1) rem ^= 0x1f25 << (i - 12);
    }
    return (ver << 12) | rem;
  }

  function maskBit(mask, r, c) {
    switch (mask) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
      default: return false;
    }
  }

  function scoreQrPenalty(modules, size) {
    let penalty = 0;
    // Rule 1 & Rule 3 (rows & cols)
    const checkLine = (getCell) => {
      let runColor = getCell(0);
      let runLen = 1;
      for (let i = 1; i < size; i++) {
        const c = getCell(i);
        if (c === runColor) {
          runLen++;
        } else {
          if (runLen >= 5) penalty += 3 + (runLen - 5);
          runColor = c;
          runLen = 1;
        }
      }
      if (runLen >= 5) penalty += 3 + (runLen - 5);

      for (let i = 0; i <= size - 11; i++) {
        // 10111010000 or 00001011101
        let p1 = true;
        let p2 = true;
        const pat1 = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0];
        const pat2 = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
        for (let k = 0; k < 11; k++) {
          const v = getCell(i + k) ? 1 : 0;
          if (v !== pat1[k]) p1 = false;
          if (v !== pat2[k]) p2 = false;
        }
        if (p1 || p2) penalty += 40;
      }
    };

    for (let r = 0; r < size; r++) checkLine((c) => modules[r][c]);
    for (let c = 0; c < size; c++) checkLine((r) => modules[r][c]);

    // Rule 2: 2x2 blocks
    let darkCount = 0;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (modules[r][c]) darkCount++;
        if (r < size - 1 && c < size - 1) {
          const v = modules[r][c];
          if (v === modules[r][c + 1] && v === modules[r + 1][c] && v === modules[r + 1][c + 1]) {
            penalty += 3;
          }
        }
      }
    }
    const ratio = (darkCount * 100) / (size * size);
    penalty += Math.floor(Math.abs(ratio - 50) / 5) * 10;
    return penalty;
  }

  function buildQrMatrix(text) {
    const utf8 = new TextEncoder().encode(String(text || ''));
    const spec = pickQrVersion(utf8.length);
    if (!spec) return null;

    const size = spec.size;
    const modules = Array.from({ length: size }, () => new Array(size).fill(false));
    const isFunc = Array.from({ length: size }, () => new Array(size).fill(false));

    const setFunc = (r, c, dark) => {
      if (r < 0 || c < 0 || r >= size || c >= size) return;
      modules[r][c] = Boolean(dark);
      isFunc[r][c] = true;
    };

    const drawFinder = (top, left) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = top + dr;
          const c = left + dc;
          const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          const inCore = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          setFunc(r, c, inOuter && (onBorder || inCore));
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }

    // Alignment patterns
    const centers = spec.align;
    for (let i = 0; i < centers.length; i++) {
      for (let j = 0; j < centers.length; j++) {
        const cr = centers[i];
        const cc = centers[j];
        const last = centers.length - 1;
        if ((i === 0 && j === 0) || (i === 0 && j === last) || (i === last && j === 0)) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dist = Math.max(Math.abs(dr), Math.abs(dc));
            setFunc(cr + dr, cc + dc, dist !== 1);
          }
        }
      }
    }

    // Reserve format areas + dark module
    for (let i = 0; i < 9; i++) {
      if (i !== 6) {
        if (!isFunc[8][i]) setFunc(8, i, false);
        if (!isFunc[i][8]) setFunc(i, 8, false);
      }
    }
    for (let i = 0; i < 8; i++) {
      if (!isFunc[8][size - 1 - i]) setFunc(8, size - 1 - i, false);
      if (!isFunc[size - 1 - i][8]) setFunc(size - 1 - i, 8, false);
    }
    setFunc(size - 8, 8, true);

    // Version info for Version >= 7
    if (spec.ver >= 7) {
      const vBits = computeVersionBits(spec.ver);
      for (let i = 0; i < 18; i++) {
        const bit = ((vBits >>> i) & 1) === 1;
        const a = size - 11 + (i % 3);
        const b = Math.floor(i / 3);
        setFunc(b, a, bit);
        setFunc(a, b, bit);
      }
    }

    // Place data & EC bits in zigzag columns
    const codewords = encodeQrCodewords(utf8, spec);
    let bitIdx = 0;
    const totalBits = codewords.length * 8;
    let upward = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let step = 0; step < size; step++) {
        const r = upward ? size - 1 - step : step;
        for (let dx = 0; dx < 2; dx++) {
          const c = right - dx;
          if (isFunc[r][c]) continue;
          let dark = false;
          if (bitIdx < totalBits) {
            dark = ((codewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1) === 1;
            bitIdx++;
          }
          modules[r][c] = dark;
        }
      }
      upward = !upward;
    }

    const placeFormat = (grid, mask) => {
      // ECC Level L format indicator in ISO/IEC 18004 is 01 (binary 1)
      const fBits = computeFormatBits(0b01, mask);
      for (let i = 0; i <= 5; i++) grid[8][i] = ((fBits >>> (14 - i)) & 1) === 1;
      grid[8][7] = ((fBits >>> 8) & 1) === 1;
      grid[8][8] = ((fBits >>> 7) & 1) === 1;
      grid[7][8] = ((fBits >>> 6) & 1) === 1;
      for (let i = 9; i < 15; i++) grid[14 - i][8] = ((fBits >>> (14 - i)) & 1) === 1;

      for (let i = 0; i < 8; i++) grid[8][size - 1 - i] = ((fBits >>> i) & 1) === 1;
      for (let i = 0; i < 7; i++) grid[size - 7 + i][8] = ((fBits >>> (14 - i)) & 1) === 1;
      grid[size - 8][8] = true;
    };

    let bestGrid = null;
    let bestScore = Infinity;
    for (let mask = 0; mask < 8; mask++) {
      const cand = modules.map((row, r) =>
        row.map((cell, c) => (!isFunc[r][c] && maskBit(mask, r, c) ? !cell : cell))
      );
      placeFormat(cand, mask);
      const score = scoreQrPenalty(cand, size);
      if (score < bestScore) {
        bestScore = score;
        bestGrid = cand;
      }
    }

    return { size, modules: bestGrid };
  }

  function renderQrSvg(text, pixelSize = 216) {
    const qr = buildQrMatrix(text);
    if (!qr) return '';
    const quiet = 4;
    const total = qr.size + quiet * 2;
    let pathD = '';
    for (let r = 0; r < qr.size; r++) {
      for (let c = 0; c < qr.size; c++) {
        if (qr.modules[r][c]) {
          const x = c + quiet;
          const y = r + quiet;
          pathD += `M${x} ${y}h1v1h-1z`;
        }
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="${pixelSize}" height="${pixelSize}" shape-rendering="crispEdges" role="img" aria-label="Mã QR mở nhanh trên điện thoại"><rect width="${total}" height="${total}" rx="2.2" fill="#ffffff"/><path d="${pathD}" fill="#071326"/></svg>`;
  }

  function resolvePortalBaseUrl(site) {
    if (typeof window !== 'undefined' && window.location) {
      const proto = window.location.protocol;
      const host = window.location.hostname;
      if ((proto === 'https:' || proto === 'http:') && host && host !== 'localhost' && host !== '127.0.0.1' && !host.endsWith('.local')) {
        let dir = window.location.pathname || '/';
        dir = dir.replace(/\/index\.html$/i, '/');
        if (!dir.endsWith('/')) dir += '/';
        return `${window.location.origin}${dir}`;
      }
    }
    if (site && site.useCustomDomain && site.customDomain) {
      return `https://${String(site.customDomain).replace(/^https?:\/\//i, '').replace(/\/+$/, '')}/`;
    }
    const primary = (site && site.primaryUrl) || 'https://rinpt95.github.io/app/';
    return primary.endsWith('/') ? primary : `${primary}/`;
  }

  function buildShareableUrl(site, appId) {
    const base = resolvePortalBaseUrl(site);
    if (!appId || appId === '__home__') {
      return base.replace(/\/$/, '');
    }
    return `${base}?app=${encodeURIComponent(appId)}`;
  }

  async function requestUltraShortUrl(longUrl, presetShortUrl) {
    const cleanTarget = String(longUrl || '').trim();
    if (!cleanTarget) return '';
    if (presetShortUrl && /^https?:\/\//i.test(presetShortUrl)) return presetShortUrl.trim();

    const cacheKey = `rinapp-shorturl-v1:${cleanTarget}`;
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached && /^https?:\/\//i.test(cached)) return cached;
    } catch (_e) {}

    const endpoints = [
      `https://is.gd/create.php?format=json&url=${encodeURIComponent(cleanTarget)}`,
      `https://v.gd/create.php?format=json&url=${encodeURIComponent(cleanTarget)}`
    ];

    for (const ep of endpoints) {
      try {
        const res = await fetch(ep, { method: 'GET' });
        if (!res.ok) continue;
        const json = await res.json();
        if (json && json.shorturl && /^https?:\/\//i.test(json.shorturl)) {
          try { localStorage.setItem(cacheKey, json.shorturl); } catch (_e) {}
          return json.shorturl;
        }
      } catch (_err) {
        // Ignore CORS or offline network error and fall back gracefully
      }
    }
    return '';
  }

  function downloadQrCardPng(opts) {
    const url = opts.url || '';
    const title = opts.title || 'Kho phần mềm RinApp';
    const shortDisplay = (opts.shortUrl || url).replace(/^https?:\/\//i, '');
    const copyrightText = opts.copyrightText || 'Copyright © - Tiến Phạm - BQLDA ĐTXD Công trình Nông Nghiệp TP Đồng Nai';
    const fileName = opts.fileName || 'RinApp_QR_Share.png';

    const qr = buildQrMatrix(url);
    if (!qr) return false;

    const canvas = document.createElement('canvas');
    canvas.width = 760;
    canvas.height = 920;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    // Deep architectural glass gradient card
    const bgGrad = ctx.createLinearGradient(0, 0, 760, 920);
    bgGrad.addColorStop(0, '#071122');
    bgGrad.addColorStop(1, '#0d213f');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 760, 920);

    // Subtle border
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.38)';
    ctx.lineWidth = 3;
    ctx.strokeRect(20, 20, 720, 880);

    // Header title
    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 30px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(title.slice(0, 42), 380, 96);

    ctx.fillStyle = '#38bdf8';
    ctx.font = '600 22px "Segoe UI", Arial, sans-serif';
    ctx.fillText(shortDisplay.slice(0, 52), 380, 138);

    // White QR stage
    const qrBoxSize = 520;
    const qrLeft = (760 - qrBoxSize) / 2;
    const qrTop = 180;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(qrLeft, qrTop, qrBoxSize, qrBoxSize);

    const quiet = 4;
    const totalMods = qr.size + quiet * 2;
    const cell = qrBoxSize / totalMods;
    ctx.fillStyle = '#071326';
    for (let r = 0; r < qr.size; r++) {
      for (let c = 0; c < qr.size; c++) {
        if (qr.modules[r][c]) {
          const x = Math.round(qrLeft + (c + quiet) * cell);
          const y = Math.round(qrTop + (r + quiet) * cell);
          const w = Math.ceil(cell);
          ctx.fillRect(x, y, w, w);
        }
      }
    }

    // Guide & Copyright footer
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '500 20px "Segoe UI", Arial, sans-serif';
    ctx.fillText('Mở Camera điện thoại hoặc Zalo để quét truy cập ngay', 380, 760);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 16px "Segoe UI", Arial, sans-serif';
    ctx.fillText(copyrightText.slice(0, 82), 380, 845);

    canvas.toBlob((blob) => {
      if (!blob) return;
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        a.remove();
        URL.revokeObjectURL(blobUrl);
      }, 2000);
    }, 'image/png');
    return true;
  }

  window.RinQrShortlink = {
    buildQrMatrix,
    renderQrSvg,
    resolvePortalBaseUrl,
    buildShareableUrl,
    requestUltraShortUrl,
    downloadQrCardPng
  };
})();
