import rough from 'roughjs';

const SVG_NS = 'http://www.w3.org/2000/svg';

export const THEME = {
  bgPaper: '#F8F7F4',
  dotColor: '#D4D0C8',
  ink: '#1A1A1A',
  red: '#E53935',
  gray: '#757575',
  border: '#D6D3CB',
  white: '#FFFFFF',
  blue: '#1E64D8',
  green: '#1B8A5A',
  yellow: '#F4B400',
  yzuBlue: '#004080',
  yzuRed: '#E51B24',
  yzuYellow: '#F4B400',
  blueSoft: '#EAF1FC',
  greenSoft: '#E7F5EE',
  redSoft: '#FDECEC',
  yellowSoft: '#FEF7E0',
  strokeWidth: 3.5,
  fontFamily: '"Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif',
};

/**
 * 元智大學圓形校徽 Logo ＋ 元智三色識別點（深海藍、遠東紅、校園金黃，落在安全邊界內）
 */
export function createBrandDots(
  parent,
  { id = 'brand-dots', x = 136, y = 952, r = 7, gap = 22, showLogo = true } = {},
) {
  const g = createSvgEl('g', { id, 'data-component': 'brand-dots' });
  let dotsStartX = x;
  if (showLogo) {
    const logoSize = Math.round(r * 5.2); // r=7 => 36px 圓形校徽
    g.appendChild(
      createSvgEl('image', {
        x: x - 6,
        y: y - logoSize / 2,
        width: logoSize,
        height: logoSize,
        href: './images/logos/yzu-logo.png',
        preserveAspectRatio: 'xMidYMid meet',
      }),
    );
    dotsStartX = x - 6 + logoSize + 16;
  }
  const colors = [THEME.yzuBlue, THEME.yzuRed, THEME.yzuYellow];
  colors.forEach((fill, idx) => {
    g.appendChild(
      createSvgEl('circle', {
        cx: dotsStartX + idx * gap,
        cy: y,
        r,
        fill,
      }),
    );
  });
  parent.appendChild(g);
  return g;
}

export function createSvgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v !== undefined && v !== null) {
      el.setAttribute(k, String(v));
    }
  }
  return el;
}

export function createStageSvg(id) {
  return createSvgEl('svg', {
    id,
    class: 'slide-svg',
    viewBox: '0 0 1920 1080',
    width: '1920',
    height: '1080',
  });
}

/**
 * 掛載 <text> 後以 getBBox() 動態反推膠囊 <rect> 寬度，100% 根治繁體中文爆框。
 * x, y 為膠囊中心座標；SVG 圓角必須使用 height / 2（禁止 rx="999"）。
 */
export function createPillTag(
  parent,
  {
    id,
    x = 960,
    y = 540,
    text = '',
    variant = 'red',
    fontSize = 32,
    fontWeight = 700,
    paddingX = 48,
    height = 68,
  } = {},
) {
  const palettes = {
    red: { fill: THEME.red, text: THEME.white, stroke: 'none' },
    black: { fill: THEME.ink, text: THEME.white, stroke: 'none' },
    ink: { fill: THEME.ink, text: THEME.white, stroke: 'none' },
    outline: { fill: THEME.bgPaper, text: THEME.ink, stroke: THEME.ink },
    blue: { fill: THEME.blue, text: THEME.white, stroke: 'none' },
    green: { fill: THEME.green, text: THEME.white, stroke: 'none' },
    yellow: { fill: THEME.yellow, text: THEME.ink, stroke: 'none' },
    redSoft: { fill: THEME.redSoft, text: THEME.red, stroke: 'none' },
    blueSoft: { fill: THEME.blueSoft, text: THEME.blue, stroke: 'none' },
    greenSoft: { fill: THEME.greenSoft, text: THEME.green, stroke: 'none' },
    yellowSoft: { fill: THEME.yellowSoft, text: '#9A6E00', stroke: 'none' },
  };
  const palette = palettes[variant] || palettes.red;

  const g = createSvgEl('g', {
    id,
    transform: `translate(${x}, ${y})`,
    'data-component': 'pill-tag',
  });

  const radius = height / 2;
  const rect = createSvgEl('rect', {
    x: 0,
    y: -height / 2,
    width: 100,
    height,
    rx: radius,
    ry: radius,
    fill: palette.fill,
    stroke: palette.stroke,
    'stroke-width': palette.stroke === 'none' ? 0 : THEME.strokeWidth,
  });

  const textEl = createSvgEl('text', {
    x: 0,
    y: 0,
    fill: palette.text,
    'font-family': THEME.fontFamily,
    'font-size': fontSize,
    'font-weight': fontWeight,
    'text-anchor': 'middle',
    'dominant-baseline': 'central',
  });
  textEl.textContent = text;

  g.appendChild(rect);
  g.appendChild(textEl);
  parent.appendChild(g);

  // 掛載後再量測文字實際寬度
  const bbox = textEl.getBBox();
  const totalWidth = Math.ceil(bbox.width + paddingX);
  rect.setAttribute('width', String(totalWidth));
  rect.setAttribute('x', String(-totalWidth / 2));

  return { group: g, rect, textEl, width: totalWidth, height };
}

/**
 * 極簡向量火柴人（x, y 為腳底中心基準點）
 */
export function createStickFigure(
  parent,
  { id, x = 960, y = 720, scale = 1, hasGlasses = false, stroke = THEME.ink } = {},
) {
  const g = createSvgEl('g', {
    id,
    transform: `translate(${x}, ${y}) scale(${scale})`,
    'data-component': 'stick-figure',
  });

  const strokeAttrs = {
    fill: 'none',
    stroke,
    'stroke-width': THEME.strokeWidth,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  };

  g.appendChild(
    createSvgEl('circle', {
      ...strokeAttrs,
      fill: THEME.bgPaper,
      cx: 0,
      cy: -168,
      r: 30,
    }),
  );

  if (hasGlasses) {
    g.appendChild(createSvgEl('circle', { ...strokeAttrs, cx: -11, cy: -168, r: 8 }));
    g.appendChild(createSvgEl('circle', { ...strokeAttrs, cx: 11, cy: -168, r: 8 }));
    g.appendChild(createSvgEl('line', { ...strokeAttrs, x1: -3, y1: -168, x2: 3, y2: -168 }));
  }

  const limbs = [
    'M 0 -138 L 0 -58',
    'M -42 -106 L 0 -118 L 42 -106',
    'M -30 0 L 0 -58 L 30 0',
  ];
  for (const d of limbs) {
    g.appendChild(createSvgEl('path', { ...strokeAttrs, d }));
  }

  parent.appendChild(g);
  return g;
}

/**
 * 掛載 Lucide SVG 圖示（自動按 size 反算線寬以對齊全場 3.5px 畫風；支援 Tree-Shaking）。
 * 使用方式：import { TrendingUp } from 'lucide'; createIcon(svg, TrendingUp, { x: 960, y: 300, size: 56 })
 */
export function createIcon(
  parent,
  iconNode,
  {
    id,
    x = 0,
    y = 0,
    size = 48,
    stroke = THEME.ink,
    strokeWidth,
    badgeBg = null,
    badgeRadius = null,
  } = {},
) {
  const g = createSvgEl('g', {
    id,
    transform: `translate(${x}, ${y})`,
    'data-component': 'lucide-icon',
  });

  if (badgeBg) {
    const r = badgeRadius ?? Math.round(size * 0.72);
    g.appendChild(
      createSvgEl('circle', {
        cx: 0,
        cy: 0,
        r,
        fill: badgeBg,
        stroke: badgeBg === THEME.white || badgeBg === THEME.bgPaper ? THEME.ink : 'none',
        'stroke-width': THEME.strokeWidth,
      }),
    );
  }

  const scale = size / 24;
  const sw = strokeWidth ?? Number((THEME.strokeWidth / scale).toFixed(2));
  const inner = createSvgEl('g', {
    transform: `scale(${scale}) translate(-12, -12)`,
    fill: 'none',
    stroke,
    'stroke-width': sw,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  });

  for (const [tag, attrs] of iconNode) {
    inner.appendChild(createSvgEl(tag, attrs));
  }

  g.appendChild(inner);
  parent.appendChild(g);
  return g;
}

/**
 * 手繪質感方框（使用 Rough.js，固定 seed 確保每次渲染與截圖一致）
 */
export function createRoughBox(
  svgRoot,
  parent,
  {
    id,
    x = 0,
    y = 0,
    width = 300,
    height = 140,
    stroke = THEME.ink,
    fill = THEME.white,
    fillStyle = 'solid',
    roughness = 1.1,
    seed = 42,
  } = {},
) {
  const rc = rough.svg(svgRoot);
  const g = createSvgEl('g', { id, 'data-component': 'rough-box' });
  const node = rc.rectangle(x, y, width, height, {
    stroke,
    strokeWidth: THEME.strokeWidth,
    fill,
    fillStyle,
    roughness,
    bowing: 1.2,
    seed,
  });
  g.appendChild(node);
  parent.appendChild(g);
  return g;
}

/**
 * 手繪重點底線／圈選標記（Rough.js）
 */
export function createRoughHighlight(
  svgRoot,
  parent,
  {
    id,
    type = 'underline',
    x = 0,
    y = 0,
    width = 240,
    height = 70,
    stroke = THEME.red,
    roughness = 1.3,
    seed = 77,
  } = {},
) {
  const rc = rough.svg(svgRoot);
  const g = createSvgEl('g', { id, 'data-component': 'rough-highlight' });
  const opts = { stroke, strokeWidth: THEME.strokeWidth, roughness, seed };
  const node =
    type === 'ellipse'
      ? rc.ellipse(x, y, width, height, opts)
      : rc.line(x, y, x + width, y, opts);
  g.appendChild(node);
  parent.appendChild(g);
  return g;
}

/**
 * 向量連線／箭頭（可搭配 prepareDrawPath 實作「畫出來」動畫）
 */
export function createArrowPath(
  parent,
  { id, d, headPoints, stroke = THEME.ink, dashed = false } = {},
) {
  const g = createSvgEl('g', { id, 'data-component': 'arrow' });
  const shaft = createSvgEl('path', {
    d,
    fill: 'none',
    stroke,
    'stroke-width': THEME.strokeWidth,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    ...(dashed ? { 'stroke-dasharray': '12 10' } : {}),
  });
  g.appendChild(shaft);

  let head = null;
  if (headPoints) {
    head = createSvgEl('polyline', {
      points: headPoints,
      fill: 'none',
      stroke,
      'stroke-width': THEME.strokeWidth,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    });
    g.appendChild(head);
  }

  parent.appendChild(g);
  return { group: g, shaft, head };
}

/**
 * 免費原生「畫線」初始化（禁止使用付費 DrawSVGPlugin）
 * 注意：呼叫時 SVG 不得處於 display: none，否則 getTotalLength() 會為 0。
 */
export function prepareDrawPath(pathEl) {
  const len = pathEl.getTotalLength();
  pathEl.style.strokeDasharray = `${len}`;
  pathEl.style.strokeDashoffset = `${len}`;
  return { pathEl, len };
}

/**
 * 極簡向量互動折線圖元件（支援原生畫線動畫、事件標記線、點擊節點與外部滑桿聯動）
 * data: Array<{ label: string, value: number, secondary?: string, note?: string, eventTag?: string }>
 */
export function createInteractiveLineChart(
  parent,
  {
    id = 'chart',
    x = 200,
    y = 260,
    width = 1120,
    height = 460,
    data = [],
    minY,
    maxY,
    yTicks = 4,
    yFormatter = (v) => String(v),
    lineColor = THEME.ink,
    highlightColor = THEME.red,
    onSelect = () => {},
  } = {},
) {
  const g = createSvgEl('g', { id, 'data-component': 'interactive-chart' });
  parent.appendChild(g);

  const values = data.map((d) => d.value);
  const lo = minY ?? Math.floor(Math.min(...values) * 0.9);
  const hi = maxY ?? Math.ceil(Math.max(...values) * 1.08);
  const padLeft = 92;
  const padRight = 40;
  const padTop = 44;
  const padBottom = 64;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const originX = x + padLeft;
  const originY = y + padTop + plotH;

  const toX = (i) =>
    data.length <= 1 ? originX + plotW / 2 : originX + (plotW * i) / (data.length - 1);
  const toY = (v) => originY - ((v - lo) / (hi - lo || 1)) * plotH;

  // 水平虛線格線與 Y 軸刻度
  for (let t = 0; t <= yTicks; t += 1) {
    const val = lo + ((hi - lo) * t) / yTicks;
    const yy = toY(val);
    g.appendChild(
      createSvgEl('line', {
        x1: originX,
        y1: yy,
        x2: originX + plotW,
        y2: yy,
        stroke: THEME.dotColor,
        'stroke-width': 2,
        'stroke-dasharray': t === 0 ? 'none' : '8 8',
      }),
    );
    const label = createSvgEl('text', {
      x: originX - 18,
      y: yy,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 22,
      'font-weight': 600,
      'text-anchor': 'end',
      'dominant-baseline': 'central',
    });
    label.textContent = yFormatter(Math.round(val));
    g.appendChild(label);
  }

  // 主座標軸
  g.appendChild(
    createSvgEl('path', {
      d: `M ${originX} ${y + padTop} L ${originX} ${originY} L ${originX + plotW} ${originY}`,
      fill: 'none',
      stroke: THEME.ink,
      'stroke-width': THEME.strokeWidth,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    }),
  );

  // 事件垂直標記線（先掛載到已入 DOM 的 g，確保 createPillTag 的 getBBox() 精準量測）
  const eventGroup = createSvgEl('g', { id: `${id}-events` });
  g.appendChild(eventGroup);
  data.forEach((d, i) => {
    if (!d.eventTag) return;
    const px = toX(i);
    eventGroup.appendChild(
      createSvgEl('line', {
        x1: px,
        y1: y + padTop,
        x2: px,
        y2: originY,
        stroke: highlightColor,
        'stroke-width': 3,
        'stroke-dasharray': '10 8',
      }),
    );
    createPillTag(eventGroup, {
      id: `${id}-event-${i}`,
      x: px,
      y: y + 18,
      text: d.eventTag,
      variant: 'red',
      fontSize: 22,
      height: 44,
      paddingX: 34,
    });
  });

  // 折線主路徑（預設可搭配 prepareDrawPath 畫出來）
  const points = data.map((d, i) => ({ x: toX(i), y: toY(d.value), ...d }));
  const lineD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const linePath = createSvgEl('path', {
    id: `${id}-line`,
    d: lineD,
    fill: 'none',
    stroke: lineColor,
    'stroke-width': 4.5,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  });
  g.appendChild(linePath);

  // 互動選取外圈
  const activeRing = createSvgEl('circle', {
    cx: points[0]?.x ?? originX,
    cy: points[0]?.y ?? originY,
    r: 18,
    fill: 'rgba(229, 57, 53, 0.14)',
    stroke: highlightColor,
    'stroke-width': 3.5,
  });
  g.appendChild(activeRing);

  // X 軸標籤與可點擊節點
  const dotsGroup = createSvgEl('g', { id: `${id}-dots` });
  const dotEls = [];

  points.forEach((p, i) => {
    const xLabel = createSvgEl('text', {
      x: p.x,
      y: originY + 38,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 22,
      'font-weight': 600,
      'text-anchor': 'middle',
    });
    xLabel.textContent = p.label;
    g.appendChild(xLabel);

    // 加大透明點擊熱區（避免投影或滑鼠難點）
    const hit = createSvgEl('circle', {
      cx: p.x,
      cy: p.y,
      r: 26,
      fill: 'transparent',
      style: 'cursor: pointer;',
      'data-interactive': 'true',
    });
    const dot = createSvgEl('circle', {
      cx: p.x,
      cy: p.y,
      r: 9,
      fill: THEME.bgPaper,
      stroke: p.eventTag ? highlightColor : lineColor,
      'stroke-width': THEME.strokeWidth,
      style: 'cursor: pointer;',
      'data-interactive': 'true',
    });

    const handleClick = (e) => {
      e.stopPropagation();
      selectIndex(i);
    };
    hit.addEventListener('click', handleClick);
    dot.addEventListener('click', handleClick);

    dotsGroup.appendChild(hit);
    dotsGroup.appendChild(dot);
    dotEls.push(dot);
  });
  g.appendChild(dotsGroup);

  let selectedIndex = 0;
  function selectIndex(idx) {
    if (!points[idx]) return;
    selectedIndex = idx;
    const p = points[idx];
    activeRing.setAttribute('cx', String(p.x));
    activeRing.setAttribute('cy', String(p.y));
    dotEls.forEach((el, i) => {
      el.setAttribute('fill', i === idx ? highlightColor : THEME.bgPaper);
      el.setAttribute('r', i === idx ? '10' : '8');
    });
    onSelect(idx, p);
  }

  const lineDraw = prepareDrawPath(linePath);
  selectIndex(0);

  return {
    group: g,
    linePath,
    lineDraw,
    dotsGroup,
    eventGroup,
    activeRing,
    points,
    selectIndex,
    getSelectedIndex: () => selectedIndex,
  };
}


/**
 * 案例實景圖片英雄卡片（專為 Slide 03 / 04 / 05 設計，支援 16:9 劇照無裁切人臉＋Vite 單檔 Base64 內嵌）
 * x, y, width, height 預設對應右側主視覺區 (1126, 260, 656x642)
 */
export function createCasePhotoCard(
  svgRoot,
  {
    id = 'case-photo-card',
    x = 1126,
    y = 260,
    width = 656,
    height = 642,
    photoHeight = 376,
    accentColor = THEME.blue,
    imageHref = '',
    year = '2020',
    title = '',
    roleText = '',
    credit = '',
    morphId = 'hero-bridge',
  } = {},
) {
  const g = createSvgEl('g', {
    id,
    'data-component': 'case-photo-card',
    ...(morphId ? { 'data-morph-id': morphId, 'data-morph-type': 'shape' } : {}),
  });
  svgRoot.appendChild(g);

  // 建立頂部 16:9 實景劇照圓角遮罩
  const clipId = `${id}-photo-clip`;
  const defs = createSvgEl('defs');
  const clipPath = createSvgEl('clipPath', { id: clipId });
  const r = 26;
  const clipD = [
    `M ${x + r} ${y}`,
    `H ${x + width - r}`,
    `Q ${x + width} ${y} ${x + width} ${y + r}`,
    `V ${y + photoHeight}`,
    `H ${x}`,
    `V ${y + r}`,
    `Q ${x} ${y} ${x + r} ${y}`,
    'Z',
  ].join(' ');
  clipPath.appendChild(createSvgEl('path', { d: clipD }));
  defs.appendChild(clipPath);
  svgRoot.appendChild(defs);

  // 偏移向量陰影
  g.appendChild(
    createSvgEl('rect', {
      x: x + 8,
      y: y + 8,
      width,
      height,
      rx: 28,
      fill: THEME.ink,
      opacity: 0.14,
      'data-morph-shadow': 'true',
    }),
  );

  // 外框主色底板（作為跨頁 Magic Move 變形主體）
  g.appendChild(
    createSvgEl('rect', {
      x,
      y,
      width,
      height,
      rx: 28,
      fill: accentColor,
      stroke: THEME.ink,
      'stroke-width': THEME.strokeWidth,
      'data-morph-rect': 'true',
    }),
  );

  // 上半部真實廣告劇照（xMidYMid slice 填滿 656x356，1.84:1 幾乎完美貼合 16:9 劇照）
  const photoEl = createSvgEl('image', {
    x,
    y,
    width,
    height: photoHeight,
    href: imageHref,
    preserveAspectRatio: 'xMidYMid slice',
    'clip-path': `url(#${clipId})`,
  });
  g.appendChild(photoEl);

  // 圖片與下方色塊的乾淨分隔線
  g.appendChild(
    createSvgEl('line', {
      x1: x,
      y1: y + photoHeight,
      x2: x + width,
      y2: y + photoHeight,
      stroke: THEME.ink,
      'stroke-width': THEME.strokeWidth,
    }),
  );

  // 頂部外框描邊重繪（確保圓角框線壓在圖片邊緣之上、邊角銳利）
  g.appendChild(
    createSvgEl('rect', {
      x,
      y,
      width,
      height,
      rx: 28,
      fill: 'none',
      stroke: THEME.ink,
      'stroke-width': THEME.strokeWidth,
      'data-morph-shadow': 'true',
    }),
  );

  // 照片左上年份標籤膠囊（右上保持畫面純淨，不疊圓形小圖示）
  const yearPill = createPillTag(g, {
    id: `${id}-year-pill`,
    x: x + 78,
    y: y + 46,
    text: year,
    variant: 'black',
    fontSize: 26,
    height: 48,
    paddingX: 38,
  });
  yearPill.rect.setAttribute('fill', accentColor);
  yearPill.rect.setAttribute('stroke', THEME.white);
  yearPill.rect.setAttribute('stroke-width', '3');

  // 下半部高對比語意色塊（y: y + photoHeight .. y + height）
  const bodyTop = y + photoHeight;
  const titleEl = createSvgEl('text', {
    x: x + 36,
    y: bodyTop + 82,
    fill: THEME.white,
    'font-family': THEME.fontFamily,
    'font-size': 48,
    'font-weight': 800,
  });
  titleEl.textContent = title;
  g.appendChild(titleEl);

  // 角色定位膠囊（右對齊 x + width - 36）
  if (roleText) {
    const rolePill = createPillTag(g, {
      id: `${id}-role-pill`,
      x: x + width - 140,
      y: bodyTop + 68,
      text: roleText,
      variant: 'outline',
      fontSize: 21,
      height: 44,
      paddingX: 32,
    });
    rolePill.rect.setAttribute('fill', 'rgba(255,255,255,0.18)');
    rolePill.rect.setAttribute('stroke', 'rgba(255,255,255,0.65)');
    rolePill.rect.setAttribute('stroke-width', '2');
    rolePill.textEl.setAttribute('fill', THEME.white);
    rolePill.group.setAttribute(
      'transform',
      `translate(${x + width - 36 - rolePill.width / 2}, ${bodyTop + 68})`,
    );
  }

  // 分隔細線
  g.appendChild(
    createSvgEl('line', {
      x1: x + 36,
      y1: bodyTop + 132,
      x2: x + width - 36,
      y2: bodyTop + 132,
      stroke: THEME.white,
      'stroke-width': 2,
      opacity: 0.3,
    }),
  );

  // 底部出處小字
  const creditEl = createSvgEl('text', {
    x: x + 36,
    y: y + height - 44,
    fill: THEME.white,
    'font-family': THEME.fontFamily,
    'font-size': 22,
    'font-weight': 500,
    opacity: 0.92,
  });
  creditEl.textContent = credit;
  g.appendChild(creditEl);

  return {
    group: g,
    photoEl,
    bodyTop,
    photoBox: { x, y, width, height: photoHeight },
  };
}

/**
 * 電影院展開式影片播放層（由右側實景劇照座標平滑放大至中央 16:9 劇院框，與無縫運鏡視覺完全一致）
 * - 支援倒退縮回原劇照框、按右鍵（→ / PageDown）俐落平推離場並進下一頁
 * - 影片採外部相對路徑 ./videos/...（不塞進 Base64，確保開啟飛快且 Windows 離線相容）
 */
export function createCinemaVideoLayer(
  container,
  {
    id = 'cinema-video',
    src = '',
    poster = '',
    accentColor = THEME.blue,
    badgeText = '',
    hintText = '空白鍵 暫停/播放 · 按 → 離開影片並進下一頁',
    originBox = { x: 1126, y: 260, width: 656, height: 356 },
    targetBox = { x: 120, y: 68, width: 1680, height: 945 },
  } = {},
) {
  const layer = document.createElement('div');
  layer.className = 'interactive-layer cinema-video-layer';
  layer.dataset.videoLayer = 'true';
  layer.innerHTML = `
    <div
      id="${id}-frame"
      data-interactive="true"
      style="
        position: absolute;
        left: ${originBox.x}px;
        top: ${originBox.y}px;
        width: ${originBox.width}px;
        height: ${originBox.height}px;
        border-radius: 26px;
        border: 4px solid #1A1A1A;
        background: #000000;
        overflow: hidden;
        box-shadow: 0 22px 60px rgba(26, 26, 26, 0.18);
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        z-index: 22;
      "
    >
      <video
        id="${id}-el"
        src="${src}"
        poster="${poster}"
        playsinline
        preload="metadata"
        controls
        data-interactive="true"
        style="width: 100%; height: 100%; object-fit: cover; display: block; background: #000;"
      ></video>
    </div>
    <div
      id="${id}-chrome"
      style="
        position: absolute;
        left: ${targetBox.x}px;
        top: 16px;
        width: ${targetBox.width}px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        z-index: 24;
      "
    >
      <span
        style="
          padding: 6px 18px;
          border-radius: 999px;
          background: ${accentColor};
          color: #FFFFFF;
          font-size: 20px;
          font-weight: 700;
          letter-spacing: 0.04em;
        "
      >${badgeText}</span>
      <span
        style="
          padding: 6px 16px;
          border-radius: 999px;
          background: rgba(26, 26, 26, 0.08);
          color: #555555;
          font-size: 18px;
          font-weight: 600;
        "
      >${hintText}</span>
    </div>
  `;
  container.appendChild(layer);

  const frame = layer.querySelector(`#${id}-frame`);
  const videoEl = layer.querySelector(`#${id}-el`);
  const chrome = layer.querySelector(`#${id}-chrome`);

  const playFromStart = () => {
    if (!videoEl) return;
    try {
      videoEl.currentTime = 0;
    } catch {
      // ignore if metadata not loaded yet
    }
    videoEl.muted = false;
    const p = videoEl.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        // 若瀏覽器阻擋有聲自動播放，自動靜音起播，讓講者點一下即可開聲
        videoEl.muted = true;
        videoEl.play?.().catch(() => {});
      });
    }
  };

  const pauseAndReset = () => {
    if (!videoEl) return;
    videoEl.pause();
    videoEl.blur();
  };

  const togglePlayPause = () => {
    if (!videoEl) return;
    if (videoEl.paused) {
      videoEl.play?.().catch(() => {});
    } else {
      videoEl.pause();
    }
  };

  return {
    layer,
    frame,
    videoEl,
    chrome,
    targetBox,
    playFromStart,
    pauseAndReset,
    togglePlayPause,
  };
}

/**
 * 統一多行向量文字元件（確保繁體中文行距清晰、不爆出安全邊界）
 */
export function addTextLines(
  parent,
  {
    x = 0,
    y = 0,
    lines = [],
    fontSize = 24,
    lineHeight = 36,
    fill = THEME.ink,
    fontWeight = 500,
    anchor = 'start',
    opacity = 1,
  } = {},
) {
  const els = [];
  lines.forEach((line, idx) => {
    const t = createSvgEl('text', {
      x,
      y: y + idx * lineHeight,
      fill,
      'font-family': THEME.fontFamily,
      'font-size': fontSize,
      'font-weight': fontWeight,
      'text-anchor': anchor,
      ...(opacity < 1 ? { opacity } : {}),
    });
    t.textContent = line;
    parent.appendChild(t);
    els.push(t);
  });
  return els;
}

/**
 * 乾淨向量圓角卡片容器（含偏移陰影與可選頂部語意色條）
 */
export function createCardShell(
  parent,
  {
    id,
    x = 132,
    y = 260,
    width = 500,
    height = 300,
    rx = 24,
    fill = THEME.white,
    stroke = THEME.ink,
    strokeWidth = THEME.strokeWidth,
    topBarColor = null,
    shadow = true,
    dashed = false,
  } = {},
) {
  const g = createSvgEl('g', { id, 'data-component': 'card-shell' });
  parent.appendChild(g);

  if (shadow) {
    g.appendChild(
      createSvgEl('rect', {
        x: x + 7,
        y: y + 7,
        width,
        height,
        rx,
        fill: THEME.ink,
        opacity: 0.1,
      }),
    );
  }

  const rect = createSvgEl('rect', {
    x,
    y,
    width,
    height,
    rx,
    fill,
    stroke,
    'stroke-width': strokeWidth,
    ...(dashed ? { 'stroke-dasharray': '12 8' } : {}),
  });
  g.appendChild(rect);

  if (topBarColor) {
    g.appendChild(
      createSvgEl('rect', {
        x: x + 16,
        y: y + 12,
        width: width - 32,
        height: 11,
        rx: 5.5,
        fill: topBarColor,
      }),
    );
  }

  return { group: g, rect };
}

/**
 * 人物圓形肖像卡（符合全課程人物頭像視覺規範：精巧圓框不裁頭、不擠壓主視覺）
 */
export function createPortraitCard(
  svgRoot,
  parent,
  {
    id = 'portrait-card',
    x = 132,
    y = 740,
    width = 810,
    height = 132,
    imageHref = '',
    name = '',
    roleLines = [],
    accent = THEME.ink,
    dark = false,
    avatarRadius = 44,
  } = {},
) {
  const g = createSvgEl('g', { id, 'data-component': 'portrait-card' });
  parent.appendChild(g);

  const bgFill = dark ? THEME.ink : THEME.white;
  const borderColor = dark ? THEME.ink : THEME.border;
  const nameColor = dark ? THEME.white : THEME.ink;
  const roleColor = dark ? '#D6D3CB' : THEME.gray;

  g.appendChild(
    createSvgEl('rect', {
      x: x + 5,
      y: y + 5,
      width,
      height,
      rx: 20,
      fill: THEME.ink,
      opacity: dark ? 0.18 : 0.08,
    }),
  );

  g.appendChild(
    createSvgEl('rect', {
      x,
      y,
      width,
      height,
      rx: 20,
      fill: bgFill,
      stroke: borderColor,
      'stroke-width': dark ? THEME.strokeWidth : 2.5,
    }),
  );

  const cx = x + 22 + avatarRadius;
  const cy = y + height / 2;
  const clipId = `${id}-clip`;
  let defs = svgRoot.querySelector('defs');
  if (!defs) {
    defs = createSvgEl('defs');
    svgRoot.insertBefore(defs, svgRoot.firstChild);
  }
  const clipPath = createSvgEl('clipPath', { id: clipId });
  clipPath.appendChild(createSvgEl('circle', { cx, cy, r: avatarRadius }));
  defs.appendChild(clipPath);

  g.appendChild(
    createSvgEl('circle', {
      cx,
      cy,
      r: avatarRadius + 3,
      fill: THEME.bgPaper,
      stroke: dark ? 'rgba(255,255,255,0.45)' : accent,
      'stroke-width': 3,
    }),
  );

  g.appendChild(
    createSvgEl('image', {
      x: cx - avatarRadius,
      y: cy - avatarRadius,
      width: avatarRadius * 2,
      height: avatarRadius * 2,
      href: imageHref,
      preserveAspectRatio: 'xMidYMin slice',
      'clip-path': `url(#${clipId})`,
    }),
  );

  const textX = cx + avatarRadius + 22;
  const nameY = roleLines.length >= 2 ? y + 40 : y + 48;
  const nameEl = createSvgEl('text', {
    x: textX,
    y: nameY,
    fill: nameColor,
    'font-family': THEME.fontFamily,
    'font-size': 25,
    'font-weight': 800,
  });
  nameEl.textContent = name;
  g.appendChild(nameEl);

  addTextLines(g, {
    x: textX,
    y: nameY + 34,
    lines: roleLines,
    fontSize: 20,
    lineHeight: 28,
    fill: roleColor,
    fontWeight: 500,
  });

  return g;
}

/**
 * 企業 Logo 徽章（白底細框＋完整比例置中）
 */
export function createLogoBadge(
  parent,
  { id, x = 160, y = 300, size = 56, href = '', rx = 14 } = {},
) {
  const g = createSvgEl('g', { id, 'data-component': 'logo-badge' });
  parent.appendChild(g);

  g.appendChild(
    createSvgEl('rect', {
      x,
      y,
      width: size,
      height: size,
      rx,
      fill: THEME.white,
      stroke: THEME.border,
      'stroke-width': 2.2,
    }),
  );

  const pad = Math.round(size * 0.16);
  g.appendChild(
    createSvgEl('image', {
      x: x + pad,
      y: y + pad,
      width: size - pad * 2,
      height: size - pad * 2,
      href,
      preserveAspectRatio: 'xMidYMid meet',
    }),
  );

  return g;
}

/**
 * 標準頁首區塊（嚴守安全邊界 x: 132~1788, y: 108~252）
 */
export function createSlideHeader(
  svg,
  {
    id = 'header',
    eyebrow = '',
    eyebrowVariant = 'green',
    title = '',
    subtitle = '',
    timeTag = '',
    titleSize = 48,
  } = {},
) {
  const g = createSvgEl('g', { id, 'data-component': 'slide-header' });
  svg.appendChild(g);

  const pill = createPillTag(g, {
    id: `${id}-pill`,
    x: 200,
    y: 126,
    text: eyebrow,
    variant: eyebrowVariant,
    fontSize: 20,
    height: 44,
    paddingX: 34,
  });
  pill.group.setAttribute('transform', `translate(${132 + pill.width / 2}, 126)`);

  if (timeTag) {
    const tPill = createPillTag(g, {
      id: `${id}-time-pill`,
      x: 1700,
      y: 126,
      text: timeTag,
      variant: 'outline',
      fontSize: 19,
      height: 42,
      paddingX: 32,
    });
    tPill.group.setAttribute('transform', `translate(${1788 - tPill.width / 2}, 126)`);
  }

  const titleEl = createSvgEl('text', {
    x: 132,
    y: 204,
    fill: THEME.ink,
    'font-family': THEME.fontFamily,
    'font-size': titleSize,
    'font-weight': 800,
  });
  titleEl.textContent = title;
  g.appendChild(titleEl);

  if (subtitle) {
    const subEl = createSvgEl('text', {
      x: 132,
      y: 248,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 25,
      'font-weight': 500,
    });
    subEl.textContent = subtitle;
    g.appendChild(subEl);
  }

  return g;
}
