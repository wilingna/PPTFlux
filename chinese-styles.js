/*
 * Chinese Ink and Dunhuang: hand-built slide templates.
 *
 * The model writes the words. Everything you see is drawn here, so a deck looks the
 * same every time, re-renders instantly and costs nothing to render.
 *
 * Ink       misty ridges, the brush circle (enso), bamboo slips, seals, vertical titles
 * Dunhuang  caisson ceilings, halos, pearl roundels, flying ribbons, cave niches
 *
 * All art is inline SVG with no images, so a downloaded deck works offline.
 */
(function (host) {
  'use strict';

  // ── helpers ─────────────────────────────────────────────
  const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const isZh = s => (String(s || '').match(/[\u4e00-\u9fff]/g) || []).length * 2 > String(s || '').replace(/\s/g, '').length * 0.6;
  // Visual width of a text in "Chinese characters".
  const width = s => [...String(s || '')].reduce((n, c) => n + (/[\u2e80-\uffff]/.test(c) ? 1 : 0.52), 0);
  const f = n => Number(n.toFixed(2));
  const ZH_NUM = ['一', '二', '三', '四', '五', '六'];
  const SEALS = { hook: '启', data: '数', process: '序', compare: '辨', insight: '思', action: '行' };

  /** Small seeded random generator: the same slide always gets the same landscape. */
  function rng(seed) {
    let a = (seed * 2654435761) >>> 0 || 1;
    return () => { a ^= a << 13; a >>>= 0; a ^= a >>> 17; a ^= a << 5; a >>>= 0; return a / 4294967296; };
  }
  /** Font size in --u units: as large as `max`, small enough for `lines` lines of `cols` units. */
  function fit(text, max, cols, lines, min) {
    const w = Math.max(width(text), 1);
    return f(Math.max(min || 2, Math.min(max, lines === 1 ? cols / w : Math.sqrt(cols * lines * max * 0.5 / w) + 0, cols * lines / (w + lines * 1.5))));
  }
  /**
   * A heading that breaks where a reader would. Chinese titles break only after punctuation
   * when every clause fits on its own line; otherwise the browser balances the lines.
   */
  function title(text, max, cols, lines) {
    const clauses = isZh(text) ? text.match(/[^，。：；、！？,:;!?]+[，。：；、！？,:;!?]*/g) || [text] : [text];
    const longest = Math.max(...clauses.map(width)), whole = cols / Math.max(width(text), 1);
    if (isZh(text) && whole >= max * 0.72) return { size: f(Math.min(max, whole)), html: `<span class="cn-c">${esc(text)}</span>` };
    const size = Math.min(max, cols / longest);
    if (isZh(text) && clauses.length <= lines && size >= max * 0.55) return { size: f(size), html: clauses.map(c => `<span class="cn-c">${esc(c)}</span>`).join('') };
    return { size: fit(text, max, cols, lines, 2.1), html: esc(text) };
  }
  const NUM = /(?:[$¥€£]\s*)?\d[\d,.]*\s*(?:%|％|倍|万|亿|千|百|人|个|年|月|天|周|日|次|小时|分钟|秒|元|家|款|x\b|k\b|K\b|M\b|B\b)?/;
  /** Split a bullet into its number, what the number is, and the explanation. */
  function stat(b) {
    const strong = b.strong.trim(), desc = (b.desc || '').trim();
    // "about" belongs to the number it qualifies.
    const about = new RegExp('(?:约|近|超过?|不到|~|≈|about |over |nearly )?' + NUM.source, 'i');
    let m = strong.match(about);
    if (m) {
      // "3 times", "41 days": the unit belongs to the number.
      if (desc && strong.startsWith(m[0].trim()) && width(strong) <= 7) return { num: strong, label: desc, desc: '' };
      const label = strong.replace(m[0], '').replace(/^[：:，,\s]+|[：:，,\s]+$/g, '');
      return { num: m[0].trim(), label: label || desc, desc: label ? desc : '' };
    }
    // A number further into the explanation is part of a sentence. Leave it there.
    m = desc.match(about);
    if (m && m.index === 0) return { num: m[0].trim(), label: strong, desc: desc.slice(m[0].length).replace(/^[：:，,\s]+/, '') };
    return { num: '', label: strong, desc };
  }
  const note = x => x.num
    ? `<span>${esc(x.label)}</span>${x.desc ? `<span class="more">${esc(x.desc)}</span>` : ''}`
    : `<span>${esc(x.desc)}</span>`;
  const bulletsOf = (s, n) => (s.bullets || []).slice(0, n);

  /** A Chinese title as vertical columns, broken at punctuation. Null when it would not suit one. */
  function columns(title) {
    if (!isZh(title) || /[A-Za-z]{3,}/.test(title)) return null;
    let cols = title.split(/[，,。：:；;、！!？?\s—]+/).filter(Boolean);
    if (cols.length === 1 && cols[0].length > 8) {
      const t = cols[0], h = Math.ceil(t.length / 2); cols = [t.slice(0, h), t.slice(h)];
    }
    return cols.length <= 3 && cols.every(c => c.length <= 9) ? cols : null;
  }
  function verticalTitle(title, tag, max, height) {
    const cols = columns(title);
    if (!cols) return null;
    const longest = Math.max(...cols.map(c => c.length));
    const size = f(Math.min(max, height / (longest * 1.12)));
    return `<${tag} class="cn-v rv" style="font-size:calc(${size}*var(--u))">${cols.map((c, i) =>
      `<span style="margin-top:${i * 1.1}em">${esc(c)}</span>`).join('')}</${tag}>`;
  }

  // ── ink art ─────────────────────────────────────────────
  const INK = '#1c1816', RED = '#a3261f';

  function ridge(rand, w, base, height, rough) {
    const n = 8, pts = [];
    for (let i = 0; i <= n; i++) {
      const peak = Math.pow(Math.sin(Math.PI * ((i / n + rand() * 0.18) % 1)), 1.4);
      pts.push(base - height * (0.18 + 0.82 * peak * (0.45 + rand() * 0.55)));
    }
    let line = pts;
    for (let k = 0, amp = height * rough; k < 5; k++, amp *= 0.52) {
      const next = [];
      for (let i = 0; i < line.length - 1; i++) next.push(line[i], (line[i] + line[i + 1]) / 2 + (rand() - 0.5) * amp);
      next.push(line[line.length - 1]); line = next;
    }
    return line.map((y, i) => `${f(i / (line.length - 1) * w)},${f(y)}`);
  }
  function mountains(id, seed, opt) {
    const o = Object.assign({ layers: 4, top: 300, sun: null, birds: false, soft: 1 }, opt), r = rng(seed + 7), W = 1600, H = 900;
    let out = '', defs = '';
    for (let i = 0; i < o.layers; i++) {
      const t = i / Math.max(o.layers - 1, 1), base = o.top + 190 + t * (H - o.top - 190);
      const pts = ridge(r, W, base, 150 + 90 * (1 - t) + r() * 70, 0.34);
      const dark = (0.13 + t * 0.55) * o.soft;
      defs += `<linearGradient id="${id}g${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${INK}" stop-opacity="${f(dark)}"/><stop offset=".55" stop-color="${INK}" stop-opacity="${f(dark * 0.28)}"/><stop offset="1" stop-color="${INK}" stop-opacity="0"/></linearGradient>`;
      out += `<polygon points="0,${f(base + 120)} ${pts.join(' ')} ${W},${f(base + 120)}" fill="url(#${id}g${i})"/>`;
    }
    const sun = o.sun ? `<circle cx="${o.sun[0]}" cy="${o.sun[1]}" r="${o.sun[2]}" fill="${RED}" opacity=".9"/>` : '';
    const birds = o.birds ? [[0, 0], [46, 22], [92, -6], [150, 30]].map(([x, y]) =>
      `<path d="M${o.birds[0] + x - 13} ${o.birds[1] + y - 5} q7 -6 13 5 q6 -11 14 -6" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" opacity=".6"/>`).join('') : '';
    return art(`<defs>${defs}</defs>${sun}${out}${birds}`);
  }
  const art = inner => `<svg class="cn-art" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${inner}</svg>`;

  /** The brush circle: a ring whose width swells and thins, with dry streaks where the brush lifts. */
  function enso(seed) {
    const r = rng(seed + 31), start = -1.9 + r() * 0.5, sweep = Math.PI * 1.9, N = 150, outer = [], inner = [];
    let w1 = 0, w2 = 0;
    for (let i = 0; i <= N; i++) {
      const t = i / N, a = start + sweep * t;
      w1 = w1 * 0.8 + (r() - 0.5) * 1.6; w2 = w2 * 0.8 + (r() - 0.5) * 1.6;
      const body = 22 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 0.86 + 0.12)), 0.7) + 2;
      outer.push([200 + (168 + w1 + body * 0.35) * Math.cos(a), 200 + (165 + w1 + body * 0.35) * Math.sin(a)]);
      inner.push([200 + (168 + w2 - body * 0.65) * Math.cos(a), 200 + (165 + w2 - body * 0.65) * Math.sin(a)]);
    }
    const p = a => a.map(([x, y]) => `${f(x)} ${f(y)}`).join('L');
    let dry = '';
    for (let i = 0; i < 13; i++) {
      const a0 = start + sweep * (0.5 + r() * 0.34), len = 0.22 + r() * 0.5, rad = 155 + r() * 18;
      const a1 = Math.min(a0 + len, start + sweep);
      dry += `<path d="M${f(200 + rad * Math.cos(a0))} ${f(200 + rad * Math.sin(a0))}A${f(rad)} ${f(rad)} 0 0 1 ${f(200 + rad * Math.cos(a1))} ${f(200 + rad * Math.sin(a1))}" stroke="#f4eee2" stroke-width="${f(0.5 + r() * 1.5)}" fill="none" opacity=".85"/>`;
    }
    return `<svg class="cn-ring" viewBox="0 0 400 400" aria-hidden="true"><path d="M${p(outer)}L${p(inner.reverse())}Z" fill="${INK}" opacity=".9"/>${dry}</svg>`;
  }
  /** One horizontal brush stroke. */
  function brush(seed, color) {
    const r = rng(seed + 53), top = [], bot = [], N = 40;
    for (let i = 0; i <= N; i++) {
      const t = i / N, h = 7 * Math.pow(1 - t, 0.45) * (t < 0.03 ? 0.6 : 1) + 0.6;
      top.push(`${f(t * 400)} ${f(10 - h + (r() - 0.5) * 1.5)}`); bot.push(`${f(t * 400)} ${f(10 + h * 0.8 + (r() - 0.5) * 1.5)}`);
    }
    return `<svg class="cn-brush rv" viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true"><path d="M${top.join('L')}L${bot.reverse().join('L')}Z" fill="${color || INK}" opacity=".85"/></svg>`;
  }
  function bamboo(seed) {
    const r = rng(seed + 97); let out = '';
    const leaf = (x, y, len, ang, op) => {
      const dx = Math.cos(ang) * len, dy = Math.sin(ang) * len, nx = -Math.sin(ang) * len * 0.085, ny = Math.cos(ang) * len * 0.085;
      return `<path d="M${f(x)} ${f(y)}Q${f(x + dx * 0.35 + nx)} ${f(y + dy * 0.35 + ny)} ${f(x + dx)} ${f(y + dy)}Q${f(x + dx * 0.35 - nx)} ${f(y + dy * 0.35 - ny)} ${f(x)} ${f(y)}Z" fill="${INK}" opacity="${f(op)}"/>`;
    };
    [[1470, 15, 0.62], [1368, 10, 0.3], [1545, 8, 0.2]].forEach(([x0, w, op]) => {
      let x = x0, y = 930; const lean = (r() - 0.5) * 26;
      for (let k = 0; k < 7; k++) {
        const h = 128 + r() * 34, x2 = x + lean * 0.5, y2 = y - h;
        out += `<path d="M${f(x - w / 2)} ${f(y - 4)}Q${f((x + x2) / 2 - w * 0.42)} ${f((y + y2) / 2)} ${f(x2 - w / 2)} ${f(y2 + 4)}L${f(x2 + w / 2)} ${f(y2 + 4)}Q${f((x + x2) / 2 + w * 0.42)} ${f((y + y2) / 2)} ${f(x + w / 2)} ${f(y - 4)}Z" fill="${INK}" opacity="${op}"/>`;
        if (k > 1 && r() > 0.12) {
          const side = k % 2 ? 1 : -1, bx = x2 + side * (50 + r() * 60), by = y2 - 18 - r() * 26;
          out += `<path d="M${f(x2)} ${f(y2)}Q${f((x2 + bx) / 2)} ${f(y2 - 22)} ${f(bx)} ${f(by)}" stroke="${INK}" stroke-width="2" fill="none" opacity="${op}"/>`;
          const c = 4 + Math.floor(r() * 2);
          for (let j = 0; j < c; j++) out += leaf(bx, by, 88 + r() * 60, Math.PI / 2 + (j - (c - 1) / 2) * 0.42 - side * 0.3, op * (0.75 + r() * 0.5));
        }
        x = x2; y = y2;
      }
    });
    return art(out).replace('xMidYMax', 'xMaxYMax');
  }
  const seal = (text, cls) => `<span class="cn-seal ${cls || ''} rv">${esc(text)}</span>`;

  // ── dunhuang art ────────────────────────────────────────
  const P = { azure: '#2f7391', green: '#5b9680', red: '#c7502c', gold: '#d2a552', cream: '#efdfc3', wall: '#2c1d14', brown: '#4a3020' };

  const petal = (r1, r2, w, fill, stroke) =>
    `<path d="M0 ${-r1}C${w} ${f(-r1 - (r2 - r1) * 0.35)} ${f(w * 0.9)} ${f(-r1 - (r2 - r1) * 0.8)} 0 ${-r2}C${f(-w * 0.9)} ${f(-r1 - (r2 - r1) * 0.8)} ${-w} ${f(-r1 - (r2 - r1) * 0.35)} 0 ${-r1}Z" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="1.2"` : ''}/>`;
  const around = (n, draw, off) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${f(360 / n * (i + (off || 0)))})">${draw(i)}</g>`).join('');
  const pearls = (n, r, size) => around(n, () => `<circle cy="${-r}" r="${size}" fill="${P.cream}" opacity=".88"/>`);

  /** A mandorla-like halo with a dark centre that text can sit on. Radius 200. */
  function halo(hole) {
    const h = hole || 104;
    return `<g><circle r="198" fill="${P.brown}"/><circle r="198" fill="none" stroke="${P.gold}" stroke-width="2"/>`
      + around(24, i => petal(166, 196, 17, [P.red, P.azure, P.green][i % 3], P.gold))
      + `<circle r="165" fill="${P.azure}"/><circle r="165" fill="none" stroke="${P.gold}" stroke-width="2"/>${pearls(40, 155, 4.4)}`
      + `<circle r="146" fill="${P.red}"/><circle r="146" fill="none" stroke="${P.gold}" stroke-width="1.6"/>`
      + around(16, i => petal(h + 2, 143, 17, i % 2 ? P.green : P.cream, P.wall))
      + `<circle r="${h}" fill="${P.wall}"/><circle r="${h}" fill="none" stroke="${P.gold}" stroke-width="2.4"/><circle r="${h - 6}" fill="none" stroke="${P.gold}" stroke-width=".8" opacity=".7"/></g>`;
  }
  /** Caisson ceiling: nested squares turned by 45 degrees around a lotus, with a border of hanging pennants. */
  function caisson() {
    const sq = (s, fill, rot, sw) => `<rect x="${-s}" y="${-s}" width="${2 * s}" height="${2 * s}" fill="${fill}" stroke="${P.gold}" stroke-width="${sw || 2}" transform="rotate(${rot || 0})"/>`;
    const edge = (n, half, draw) => [0, 90, 180, 270].map(a => `<g transform="rotate(${a})">${Array.from({ length: n }, (_, i) => `<g transform="translate(${f(-half + (2 * half / n) * (i + 0.5))} ${-half})">${draw(i)}</g>`).join('')}</g>`).join('');
    const tri = (w, h) => i => `<path d="M${-w} 0H${w}L0 ${h}Z" fill="${[P.red, P.green, P.azure, P.gold][i % 4]}" stroke="${P.wall}" stroke-width="1"/>`;
    return `<g>${sq(300, P.brown, 0, 3)}${edge(20, 300, tri(15, 30))}${sq(262, P.azure)}${edge(22, 251, () => `<circle r="5" fill="${P.cream}" opacity=".9"/>`)}`
      + `${sq(240, P.red)}${[45, 135, 225, 315].map(a => `<g transform="rotate(${a})">${around(1, () => '')}<g transform="translate(0 -286)">${around(8, i => petal(6, 42, 13, i % 2 ? P.gold : P.cream))}<circle r="9" fill="${P.azure}"/></g></g>`).join('')}`
      + `${sq(168, P.green, 45)}${sq(156, P.wall, 45, 1)}${sq(144, P.brown)}${edge(12, 144, tri(12, 22))}<g transform="scale(.62)">${halo(70)}</g>`
      + around(8, i => petal(0, 42, 13, i % 2 ? P.red : P.gold, P.cream)) + `<circle r="9" fill="${P.cream}"/></g>`;
  }
  /** Flying ribbons: parallel bands that follow one curve and curl at the end. */
  function ribbon(x, y, len, amp, phase, width, colors) {
    const line = k => {
      const pts = [];
      for (let i = 0; i <= 60; i++) {
        const t = i / 60, swell = Math.sin(Math.PI * Math.min(1, t * 1.02)) * 0.85 + 0.15;
        pts.push([x + t * len, y + Math.sin(phase + t * 6.4) * amp * (1 - t * 0.35) + (k - colors.length / 2) * width * swell + Math.cos(phase * 1.7 + t * 9) * 8]);
      }
      return pts;
    };
    return colors.map((c, k) => {
      const a = line(k), b = line(k + 1).reverse();
      return `<path d="M${a.concat(b).map(([px, py]) => `${f(px)} ${f(py)}`).join('L')}Z" fill="${c}"/><path d="M${a.map(([px, py]) => `${f(px)} ${f(py)}`).join('L')}" fill="none" stroke="${P.gold}" stroke-width="1.3" opacity=".8"/>`;
    }).join('');
  }
  const ribbons = (y, phase) => ribbon(-60, y, 1740, 74, phase, 13, [P.red, P.cream, P.azure]) + ribbon(-60, y + 66, 1740, 58, phase + 0.9, 8, [P.green, P.gold]);
  /** Hanging valance along the top edge. */
  const valance = () => `<g>${Array.from({ length: 41 }, (_, i) => `<path d="M${i * 40 - 20} 0H${i * 40 + 20}L${i * 40} 34Z" fill="${[P.red, P.azure, P.green][i % 3]}" opacity=".9"/><circle cx="${i * 40}" cy="38" r="3" fill="${P.gold}"/>`).join('')}<path d="M0 1H1600" stroke="${P.gold}" stroke-width="3"/></g>`;
  const roundel = text => `<span class="cn-round"><svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="48" fill="${P.azure}" stroke="${P.gold}" stroke-width="2"/>${pearls(18, 41, 3.1)}<circle r="34" fill="${P.red}" stroke="${P.gold}" stroke-width="1.6"/></svg><b>${esc(text)}</b></span>`;

  // ── shared pieces ───────────────────────────────────────
  const heading = (s, cls, max, cols, lines, tag) => {
    const t = title(s.title, max, cols, lines), h = tag || 'h2';
    return `<${h} class="cn-h rv ${cls || ''}" style="font-size:calc(${t.size}*var(--u))">${t.html}</${h}>`;
  };
  const para = (text, cls) => text ? `<p class="cn-p rv ${cls || ''}">${esc(text)}</p>` : '';
  const shell = (name, n, t, art, body, extra) =>
    `<section class="slide cn ${name} ${extra || ''}">${art}<div class="cn-body">${body}</div><div class="slide-num rv">${n}/${t}</div></section>`;
  const numeral = (i, zh) => zh ? ZH_NUM[i] : String(i + 1);
  const words = s => s.title + s.insight + (s.bullets || []).map(b => b.strong + b.desc).join('');

  // A number stays on one line. Words may wrap inside the ring.
  const circle = (main, big, max, cols) => main.num
    ? `style="font-size:calc(${fit(big, max, cols, 1, 1.8)}*var(--u))"`
    : `class="wrap" style="font-size:calc(${fit(big, 3.4, cols * 0.8, 3, 1.7)}*var(--u))"`;

  // A seal with no words on it, for decks that are not in Chinese.
  const FRET = '<svg class="cn-fret rv" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="4"/><path d="M20 20h4v-5h-9v14h15V9H9v22"/></svg>';

  // ── ink slides ──────────────────────────────────────────
  const ink = {
    title(topic, sub) {
      const v = verticalTitle(topic, 'h1', 8.6, 38);
      const back = mountains('t', width(topic) * 3 + 5, { top: 330, sun: v ? [330, 250, 62] : [1290, 210, 62], birds: v ? [560, 250] : [980, 260] });
      return shell('ink', '', '', back, v
        ? `<div class="cn-right">${v}<div class="cn-foot">${seal('开卷')}</div></div>${para(sub, 'cn-lowleft')}`
        : `<div class="cn-open">${heading({ title: topic }, '', 7.4, 56, 3, 'h1')}${brush(3)}${para(sub)}${/[\u4e00-\u9fff]/.test(topic) ? seal('开卷') : FRET}</div>`, 'cn-cover');
    },
    hook(s, c) {
      const v = verticalTitle(s.title, 'h1', 7.2, 38);
      const tags = bulletsOf(s, 3).map(b => `<li class="rv"><b>${esc(b.strong)}</b><span>${esc(b.desc)}</span></li>`).join('');
      const left = `<div class="cn-lead">${v ? '' : heading(s, 'big', 6.2, 59, 3)}${brush(c.i)}${para(s.insight, 'lg')}<ul class="cn-tags">${tags}</ul></div>`;
      return shell('ink', c.n, c.t, mountains(c.id, c.i * 5 + 3, { top: v ? 540 : 600, layers: 3, soft: v ? 1 : 0.55, sun: v ? null : [1380, 170, 46] }), left + (v ? `<div class="cn-right">${v}<div class="cn-foot">${isZh(words(s)) ? seal(SEALS.hook) : FRET}</div></div>` : ''), v ? 'has-v' : '');
    },
    data(s, c) {
      const st = bulletsOf(s, 4).map(stat), main = st[0] || { num: '', label: '', desc: '' }, big = main.num || main.label;
      const rest = st.slice(1).map(x => `<li class="rv"><b${x.num ? '' : ' class="t"'}>${esc(x.num || x.label)}</b>${note(x)}</li>`).join('');
      return shell('ink', c.n, c.t, '', `<div class="cn-split"><div class="cn-circle rv">${enso(c.i)}<div class="cn-circle-in"><strong ${circle(main, big, 8.6, 19)}>${esc(big)}</strong>${note(main)}</div></div>
        <div class="cn-side">${heading(s, '', 4, 43, 3)}${para(s.insight)}<ul class="cn-stats">${rest}</ul></div></div>`);
    },
    process(s, c) {
      const b = bulletsOf(s, 5), zh = isZh(words(s)), N = b.length || 1;
      const y = i => 64 - 34 * (i / Math.max(N - 1, 1));
      const pts = b.map((_, i) => [(i + 0.5) / N * 100, y(i)]);
      const d = pts.map(([x, yy], i) => i ? `S${f(x - 50 / N)} ${f(yy)} ${f(x)} ${f(yy)}` : `M-4 ${f(yy + 4)}L${f(x)} ${f(yy)}`).join('') + `L104 ${f(pts.length ? pts[N - 1][1] - 3 : 50)}`;
      const steps = b.map((x, i) => `<li style="left:${f(pts[i][0])}%;top:${f(pts[i][1])}%;width:${f(92 / N)}%">${seal(numeral(i, zh), 'num')}<b class="rv">${esc(x.strong)}</b><span class="rv">${esc(x.desc)}</span></li>`).join('');
      return shell('ink', c.n, c.t, mountains(c.id, c.i * 3 + 11, { top: 640, layers: 2, soft: 0.6 }), `<div class="cn-top">${heading(s, '', 4, 84, 2)}${para(s.insight)}</div>
        <div class="cn-path"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="${INK}" stroke-width="2.4" vector-effect="non-scaling-stroke" stroke-linecap="round" opacity=".65"/></svg><ol>${steps}</ol></div>`);
    },
    compare(s, c) {
      const b = bulletsOf(s, 6), half = Math.ceil(b.length / 2);
      const col = (xs, cls) => `<div class="cn-half ${cls}"><ul>${xs.map(x => `<li class="rv"><b>${esc(x.strong)}</b><span>${esc(x.desc)}</span></li>`).join('')}</ul></div>`;
      return shell('ink', c.n, c.t, '', `<div class="cn-top">${heading(s, '', 4, 84, 2)}${para(s.insight)}</div><div class="cn-pair">${col(b.slice(0, half), 'dark')}${col(b.slice(half), 'light')}${isZh(words(s)) ? seal(SEALS.compare, 'mid') : FRET}</div>`);
    },
    insight(s, c) {
      const pts = bulletsOf(s, 3).map(b => `<li class="rv"><b>${esc(b.strong)}</b><span>${esc(b.desc)}</span></li>`).join('');
      return shell('ink', c.n, c.t, bamboo(c.i), `<div class="cn-quote">${heading(s, 'big', 5.4, 55, 3)}${brush(c.i + 9, RED)}${para(s.insight, 'lg')}<ul class="cn-tags">${pts}</ul></div>`);
    },
    action(s, c) {
      const b = bulletsOf(s, 5), zh = isZh(words(s));
      const slips = b.map((x, i) => {
        const v = zh && x.strong.length <= 8;
        return `<li class="cn-slip rv"><i>${numeral(i, zh)}</i><b class="${v ? 'v' : ''}" style="font-size:calc(${v ? f(Math.min(3.6, 16 / x.strong.length)) : fit(x.strong, 2.6, 13, 3, 1.5)}*var(--u))">${esc(x.strong)}</b><span>${esc(x.desc)}</span></li>`;
      }).join('');
      return shell('ink', c.n, c.t, mountains(c.id, c.i * 7 + 2, { top: 600, layers: 2 }), `<div class="cn-plan"><div class="cn-side">${heading(s, '', 4.4, 27, 4)}${brush(c.i)}${para(s.insight)}${isZh(words(s)) ? seal(SEALS.action) : FRET}</div><ol class="cn-slips" style="--n:${b.length || 1}">${slips}</ol></div>`);
    },
  };

  // ── dunhuang slides ─────────────────────────────────────
  const dh = {
    title(topic, sub) {
      const big = `<g transform="translate(1215 450) scale(1.5)">${caisson()}</g>`;
      return shell('dh', '', '', art(big + `<g opacity=".96">${ribbons(742, 0.4)}</g>`), `<div class="cn-open">${heading({ title: topic }, '', 6.4, 38, 4, 'h1')}${para(sub, 'lg')}</div>`, 'cn-cover');
    },
    hook(s, c) {
      const full = width(s.title) + width(s.insight) > 76;
      const tags = bulletsOf(s, full ? 2 : 3).map(b => `<li class="rv"><b>${esc(b.strong)}</b><span>${esc(b.desc)}</span></li>`).join('');
      return shell('dh', c.n, c.t, art(`<g transform="translate(120 450) scale(2.15)">${halo(70)}</g>${ribbons(770, c.i)}`), `<div class="cn-lead off">${heading(s, 'big', full ? 4.2 : 5.6, 50, 3)}${para(s.insight, 'lg')}<ul class="cn-tags">${tags}</ul></div>`);
    },
    data(s, c) {
      const st = bulletsOf(s, 4).map(stat), main = st[0] || { num: '', label: '', desc: '' }, big = main.num || main.label;
      const rest = st.slice(1).map(x => `<li class="rv"><b${x.num ? '' : ' class="t"'}>${esc(x.num || x.label)}</b>${note(x)}</li>`).join('');
      return shell('dh', c.n, c.t, '', `<div class="cn-split"><div class="cn-circle rv"><svg class="cn-ring" viewBox="-202 -202 404 404" aria-hidden="true">${halo(112)}</svg><div class="cn-circle-in"><strong ${circle(main, big, 6.6, 14.5)}>${esc(big)}</strong>${note(main)}</div></div>
        <div class="cn-side">${heading(s, '', 4, 43, 3)}${para(s.insight)}<ul class="cn-stats">${rest}</ul></div></div>`);
    },
    process(s, c) {
      const b = bulletsOf(s, 5), zh = isZh(words(s));
      return shell('dh', c.n, c.t, art(ribbons(430, 0.2 + c.i)), `<div class="cn-top">${heading(s, '', 4, 84, 2)}${para(s.insight)}</div><ol class="cn-steps" style="--n:${b.length || 1}">${b.map((x, i) => `<li class="rv">${roundel(numeral(i, zh))}<b>${esc(x.strong)}</b><span>${esc(x.desc)}</span></li>`).join('')}</ol>`);
    },
    compare(s, c) {
      const b = bulletsOf(s, 6), half = Math.ceil(b.length / 2);
      const col = (xs, cls) => `<div class="cn-niche ${cls}"><ul>${xs.map(x => `<li class="rv"><b>${esc(x.strong)}</b><span>${esc(x.desc)}</span></li>`).join('')}</ul></div>`;
      return shell('dh', c.n, c.t, '', `<div class="cn-top">${heading(s, '', 4, 84, 2)}${para(s.insight)}</div><div class="cn-pair">${col(b.slice(0, half), 'dim')}${col(b.slice(half), 'lit')}</div>`);
    },
    insight(s, c) {
      const pts = bulletsOf(s, 3).map(b => `<li class="rv"><b>${esc(b.strong)}</b><span>${esc(b.desc)}</span></li>`).join('');
      return shell('dh', c.n, c.t, art(`${ribbons(150, c.i * 1.3)}<g transform="translate(1500 800) scale(1.15)">${halo(70)}</g>`), `<div class="cn-quote low">${heading(s, 'big', 5.2, 58, 2)}${para(s.insight, 'lg')}<ul class="cn-tags">${pts}</ul></div>`);
    },
    action(s, c) {
      const b = bulletsOf(s, 4), zh = isZh(words(s));
      return shell('dh', c.n, c.t, art(valance()).replace('xMidYMax', 'xMidYMin'), `<div class="cn-top center">${heading(s, '', 4.4, 84, 2)}${para(s.insight)}</div><ol class="cn-arches" style="--n:${b.length || 1}">${b.map((x, i) => `<li class="rv">${roundel(numeral(i, zh))}<b>${esc(x.strong)}</b><span>${esc(x.desc)}</span></li>`).join('')}</ol>`);
    },
  };

  // ── css ─────────────────────────────────────────────────
  const noise = (freq, rgb, alpha, oct) => `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='420' height='420'%3E%3Cfilter id='n' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='${freq}' numOctaves='${oct}' seed='4' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 ${rgb[0]} 0 0 0 0 ${rgb[1]} 0 0 0 0 ${rgb[2]} ${alpha}'/%3E%3C/filter%3E%3Crect width='420' height='420' filter='url(%23n)'/%3E%3C/svg%3E")`;
  const BASE = `
:root{--u:min(1vw,1.7778vh)}
#particle-canvas{display:none!important}
.cn{font-family:var(--fb);color:var(--tx)}
.cn-art{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.cn-body{position:absolute;inset:0;padding:calc(6*var(--u)) calc(7*var(--u));display:flex;flex-direction:column;justify-content:center}
.cn b,.cn strong,.cn i{font-style:normal}
.cn ul,.cn ol{list-style:none}
.cn-h{font-family:var(--fd);font-weight:700;line-height:1.28;letter-spacing:.01em;text-wrap:balance}
.cn-c{display:inline-block;white-space:nowrap}
.cn-p{font-size:calc(1.55*var(--u));line-height:1.85;color:var(--mu);margin-top:calc(1.2*var(--u));max-width:46em;text-wrap:pretty}
.cn-p.lg{font-size:calc(1.85*var(--u));max-width:33em}
.cn-open{width:58%}.cn-open .cn-seal{margin-top:calc(2*var(--u))}
.cn-top.center{text-align:center}.cn-top.center .cn-p{margin-left:auto;margin-right:auto}
.cn-tags{display:flex;flex-wrap:wrap;gap:calc(1.4*var(--u)) calc(3.4*var(--u));margin-top:calc(2.8*var(--u))}
.cn-tags li{max-width:calc(17*var(--u))}
.cn-tags b,.cn-stats b{display:block;font-family:var(--fd);color:var(--ac)}
.cn-tags b{font-size:calc(1.9*var(--u));line-height:1.4}
.cn-tags span,.cn-stats span{font-size:calc(1.3*var(--u));line-height:1.6;color:var(--mu)}
.cn-v{writing-mode:vertical-rl;font-family:var(--fd);font-weight:700;line-height:1.35;letter-spacing:.1em;display:flex;flex-direction:column}
.cn-v span{display:block}
.cn-split{display:grid;grid-template-columns:42fr 54fr;gap:calc(5*var(--u));align-items:center}
.cn-circle{position:relative;width:calc(35*var(--u));height:calc(35*var(--u));justify-self:center}
.cn-ring{position:absolute;inset:0;width:100%;height:100%}
.cn-circle-in{position:absolute;inset:18%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.cn-circle-in strong{font-family:var(--fd);line-height:1.1;white-space:nowrap}
.cn-circle-in strong.wrap{white-space:normal;line-height:1.35;text-wrap:balance}
.cn-circle-in span{font-size:calc(1.4*var(--u));line-height:1.5;color:var(--mu);margin-top:calc(.6*var(--u));max-width:11em}
.cn-stats{display:flex;gap:calc(3.2*var(--u));margin-top:calc(3*var(--u))}
.cn-stats li{flex:1;border-top:1px solid var(--line);padding-top:calc(1.2*var(--u))}
.cn-stats b{font-size:calc(2.9*var(--u));line-height:1.2}
.cn-stats b.t{font-size:calc(2*var(--u));line-height:1.5}
.cn-stats span{display:block}.cn-stats .more,.cn-circle-in .more{opacity:.75;font-size:calc(1.15*var(--u));margin-top:calc(.25*var(--u))}
.dh .cn-circle-in .more{font-size:calc(1.05*var(--u))}
.cn-pair{position:relative;display:grid;grid-template-columns:1fr 1fr;margin-top:calc(3*var(--u));height:calc(31*var(--u))}
.cn-pair li+li{margin-top:calc(2.2*var(--u))}
.cn-pair b{display:block;font-family:var(--fd);font-size:calc(2.2*var(--u));line-height:1.4}
.cn-pair span:not(.cn-seal){font-size:calc(1.45*var(--u));line-height:1.65}
.cn .slide-num{position:absolute;top:auto;right:auto;left:calc(7*var(--u));bottom:calc(2.4*var(--u));font-size:calc(1.05*var(--u));letter-spacing:.12em;color:var(--mu2);z-index:2}
.cn-cover .slide-num{display:none}
.cn .slide-signature{display:none}
@media screen and (max-aspect-ratio:1/1){
 :root{--u:min(2vw,1.15vh)}
 .cn-body{padding:calc(5*var(--u)) calc(4*var(--u))}
 .cn-split,.cn-plan{grid-template-columns:1fr!important;gap:calc(3*var(--u))}
 .cn-open,.cn-lead,.cn-quote,.cn-lead.off{width:auto!important;margin-left:0!important}
 .cn-circle{width:calc(28*var(--u));height:calc(28*var(--u))}
 .cn-v{max-height:60vh}
}
@media print{.cn{--u:.13333in;-webkit-print-color-adjust:exact;print-color-adjust:exact}.cn .rv{opacity:1!important;transform:none!important}}`;

  const INK_CSS = `
:root{--bg:#f4eee2;--ac:${RED};--tx:${INK};--mu:#4f4841;--mu2:#8b8379;--line:rgba(28,24,22,.28);--fd:'Noto Serif SC','Source Han Serif SC','Songti SC','STSong',Georgia,serif;--fb:var(--fd)}
body{background:var(--bg)}
.ink{background:${noise('.02 .07', [0.45, 0.38, 0.28], '0 0 0 .15 -.03', 3)},var(--bg)}
.ink .cn-brush{display:block;width:calc(15*var(--u));height:calc(1.3*var(--u));margin-top:calc(1.5*var(--u))}
.cn-seal{display:inline-flex;align-items:center;justify-content:center;writing-mode:vertical-rl;background:var(--ac);color:#fbf3e6;font-family:var(--fd);font-weight:700;font-size:calc(1.7*var(--u));line-height:1;letter-spacing:.06em;padding:calc(.62*var(--u)) calc(.5*var(--u));border-radius:calc(.32*var(--u)) calc(.5*var(--u)) calc(.28*var(--u)) calc(.44*var(--u));box-shadow:inset 0 0 0 calc(.13*var(--u)) var(--ac),inset 0 0 0 calc(.22*var(--u)) rgba(251,243,230,.72)}
.cn-pair .cn-fret{position:absolute;left:50%;top:50%;margin:calc(-1.6*var(--u)) 0 0 calc(-1.6*var(--u));width:calc(3.2*var(--u))}
.cn-fret{display:block;width:calc(3*var(--u));margin-top:calc(1.6*var(--u));fill:var(--ac)}.cn-fret path{fill:none;stroke:#fbf3e6;stroke-width:2.6}
.ink .cn-right{position:absolute;right:calc(11*var(--u));top:calc(6.5*var(--u));display:flex;flex-direction:column;align-items:flex-start}
.ink .cn-foot{position:absolute;left:calc(-4.6*var(--u));bottom:0}
.ink .cn-lowleft{position:absolute;left:calc(7*var(--u));bottom:calc(8*var(--u));max-width:24em}
.ink .cn-lead{width:70%}.ink.has-v .cn-lead{width:50%;margin-top:calc(-8*var(--u))}
.ink .cn-quote{width:66%}
.cn-path{position:relative;height:calc(34*var(--u));margin-top:calc(1*var(--u))}
.cn-path svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.cn-path li{position:absolute;transform:translate(-50%,calc(-1.9*var(--u)));text-align:center;display:flex;flex-direction:column;align-items:center}
.cn-path .cn-seal{font-size:calc(2*var(--u));width:calc(3.8*var(--u));height:calc(3.8*var(--u));padding:0;writing-mode:horizontal-tb;letter-spacing:0;box-shadow:0 0 0 calc(.7*var(--u)) var(--bg),inset 0 0 0 calc(.13*var(--u)) var(--ac),inset 0 0 0 calc(.22*var(--u)) rgba(251,243,230,.72)}
.cn-path b{font-size:calc(2*var(--u));line-height:1.4;margin-top:calc(1.5*var(--u))}
.cn-path li>span:last-child{font-size:calc(1.3*var(--u));line-height:1.65;color:var(--mu);max-width:12em;margin-top:calc(.3*var(--u))}
.ink .cn-half{padding:calc(3*var(--u)) calc(5*var(--u));display:flex;align-items:center}
.ink .cn-half.dark{background:${noise('.03 .06', [0.95, 0.9, 0.82], '0 0 0 .22 -.07', 3)},#211c19;color:#f4eee2}
.ink .cn-half.dark span{color:rgba(244,238,226,.72)}
.ink .cn-half.light{border:1px solid var(--line);border-left:0}.ink .cn-half.light span{color:var(--mu)}
.ink .cn-half.light b{color:var(--ac)}
.cn-seal.mid{position:absolute;left:50%;top:50%;margin:calc(-2.2*var(--u)) 0 0 calc(-2.2*var(--u));width:calc(4.4*var(--u));height:calc(4.4*var(--u));padding:0;font-size:calc(2.3*var(--u));letter-spacing:0}
.ink .cn-plan{display:grid;grid-template-columns:32fr 60fr;gap:calc(5*var(--u));align-items:center}
.ink .cn-plan .cn-seal{margin-top:calc(2.4*var(--u))}
.cn-slips{position:relative;width:min(100%,calc(var(--n)*15.5*var(--u)));justify-self:center;display:flex;justify-content:center;gap:calc(.5*var(--u));height:calc(39*var(--u))}
.cn-slips::before,.cn-slips::after{content:"";position:absolute;left:0;right:0;height:calc(.34*var(--u));background:repeating-linear-gradient(90deg,#6d4a2c 0 .5em,#8a6240 .5em 1em);z-index:2;opacity:.85}
.cn-slips::before{top:13%}.cn-slips::after{bottom:11%}
.cn-slip{flex:1;max-width:calc(15*var(--u));display:flex;flex-direction:column;align-items:center;text-align:center;padding:calc(1.5*var(--u)) calc(1.1*var(--u)) calc(6.4*var(--u));background:linear-gradient(90deg,#cbb183 0,#e2cda3 12%,#e6d3ad 50%,#dcc698 88%,#bfa474 100%);border-radius:calc(.3*var(--u));box-shadow:0 calc(.5*var(--u)) calc(1.2*var(--u)) rgba(60,40,20,.2)}
.cn-slip i{color:var(--ac);font-size:calc(1.6*var(--u));font-weight:700;height:calc(4.6*var(--u))}
.cn-slip b{flex:1;display:flex;align-items:center;line-height:1.3}
.cn-slip b.v{writing-mode:vertical-rl;letter-spacing:.16em;justify-content:flex-start}
.cn-slip span{font-size:calc(1.3*var(--u));line-height:1.6;color:#4a3a26;min-height:calc(6.4*var(--u))}
.nav-dot{width:4px;height:4px;border-radius:0;background:rgba(28,24,22,.25);border:0;padding:0;cursor:pointer;transition:all .3s}
.nav-dot.active{background:var(--ac);transform:scale(1.7)}`;

  const DH_CSS = `
:root{--bg:${P.wall};--ac:#e39a4a;--tx:#f6e9d2;--mu:#d9c6a5;--mu2:#a68d6a;--line:rgba(210,165,82,.5);--fd:'Noto Serif SC','Source Han Serif SC','Songti SC','STSong',Georgia,serif;--fb:var(--fd)}
body{background:var(--bg)}
.dh{background:${noise('.75', [0.95, 0.75, 0.5], '0 0 0 .2 -.06', 3)},${noise('.008 .012', [0.66, 0.38, 0.2], '0 0 0 .4 -.1', 5)},${P.wall}}
.dh .cn-h{color:#fbeed6;text-shadow:0 2px 14px rgba(30,16,8,.55)}
.dh .cn-p,.dh .cn-tags span{text-shadow:0 1px 8px rgba(30,16,8,.8)}
.dh .cn-open{width:44%;margin-bottom:calc(6*var(--u))}
.dh .cn-lead.off{width:60%;margin-left:36%;margin-bottom:calc(9*var(--u))}
.dh .cn-quote.low{width:70%;margin-top:calc(11*var(--u))}
.dh .cn-circle-in strong{color:#f3c272}
.dh .cn-circle-in{inset:24%}
.dh .cn-circle-in span{font-size:calc(1.25*var(--u))}
.cn-round{position:relative;display:inline-flex;align-items:center;justify-content:center;width:calc(8*var(--u));height:calc(8*var(--u));flex:none}
.cn-round svg{position:absolute;inset:0;width:100%;height:100%}
.dh .cn-round b{position:relative;font-family:var(--fd);font-size:calc(2.5*var(--u));color:#fbeed6;margin:0;line-height:1}
.cn-steps,.cn-arches{display:grid;grid-template-columns:repeat(var(--n),1fr)}
.cn-steps{gap:calc(2*var(--u));margin-top:calc(7.5*var(--u))}
.cn-steps li,.cn-arches li{display:flex;flex-direction:column;align-items:center;text-align:center}
.cn-steps li>b,.cn-arches li>b{font-family:var(--fd);font-size:calc(2.1*var(--u));line-height:1.4;color:#f3c272}
.cn-steps li>b{margin-top:calc(3.4*var(--u))}
.cn-steps li>span:last-child,.cn-arches li>span:last-child{font-size:calc(1.35*var(--u));line-height:1.7;color:var(--mu);margin-top:calc(.6*var(--u));max-width:13em}
.dh .cn-pair{gap:calc(4*var(--u));height:calc(33*var(--u))}
.cn-niche{position:relative;border:calc(.28*var(--u)) solid ${P.gold};border-radius:50% 50% 0 0/46% 46% 0 0;padding:calc(7*var(--u)) calc(6*var(--u)) calc(2*var(--u));display:flex;align-items:center;justify-content:center;text-align:center}
.cn-niche::before{content:"";position:absolute;inset:calc(.7*var(--u));border:1px solid ${P.gold};border-radius:inherit;opacity:.55}
.cn-niche.dim{background:rgba(20,12,7,.55);border-color:rgba(210,165,82,.38)}.cn-niche.dim span{color:#b9a585}.cn-niche.dim b{color:#d6c3a1}
.cn-niche.lit{background:radial-gradient(ellipse at 50% 30%,#37839f 0,#245f79 55%,#1b4a5f 100%)}.cn-niche.lit b{color:#f8d48e}.cn-niche.lit span{color:#e9efe9}
.cn-arches{gap:calc(2.6*var(--u));margin-top:calc(3.4*var(--u))}
.cn-arches li{padding:calc(3*var(--u)) calc(2*var(--u));min-height:calc(28*var(--u));border:calc(.2*var(--u)) solid ${P.gold};border-radius:calc(9*var(--u)) calc(9*var(--u)) 0 0;background:rgba(40,22,12,.72)}
.cn-arches li>b{margin-top:calc(1.6*var(--u))}
.nav-dot{width:5px;height:5px;border-radius:50%;background:rgba(246,233,210,.28);border:0;padding:0;cursor:pointer;transition:all .3s}
.nav-dot.active{background:${P.gold};transform:scale(1.5)}`;

  const FONT = '<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;700&display=swap" rel="stylesheet">';
  const STYLES = {
    'Chinese Ink': { fonts: FONT, css: BASE + INK_CSS, accentColor: RED, set: ink },
    'Dunhuang Palette': { fonts: FONT, css: BASE + DH_CSS, accentColor: P.gold, set: dh },
  };

  const api = {
    has: name => Object.prototype.hasOwnProperty.call(STYLES, name),
    style: name => STYLES[name],
    /** slide: {title, layout, insight, bullets:[{strong,desc}]}; num starts at 1. */
    slide(slide, num, total, name) {
      const set = STYLES[name].set, pad = x => String(x).padStart(2, '0');
      const s = { title: slide.title || '', insight: slide.insight || '', bullets: (slide.bullets || []).map(b => ({ strong: b.strong || '', desc: b.desc || '' })) };
      const draw = Object.prototype.hasOwnProperty.call(set, slide.layout) && slide.layout !== 'title' ? set[slide.layout] : set.insight;
      return draw(s, { i: num, n: pad(num), t: pad(total), id: 'm' + num });
    },
    title: (topic, name, subtitle) => STYLES[name].set.title(topic || '', subtitle || ''),
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else host.CNStyles = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
