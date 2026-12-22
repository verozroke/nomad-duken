// Рисует все украшения магазина: node scripts/draw-jewelry.mjs -> public/jewelry/*.svg
// Каждое украшение собрано из одних и тех же деталей: зернь, касты с камнями,
// цепочки, монеты, қошқар мүйіз. Поэтому они выглядят как одна коллекция.
import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '../public/jewelry')

const METALS = {
  silver: { hi: '#ffffff', light: '#eef0f0', mid: '#bfc3c5', dark: '#7d8387', line: '#3c4145', cut: '#5d6469' },
  gold: { hi: '#fff8df', light: '#f8e3a6', mid: '#d9ae55', dark: '#94692a', line: '#50350f', cut: '#7a5520' }
}
const STONES = {
  carnelian: ['#f39a74', '#c4452a', '#6b170f'],
  turquoise: ['#a5e6de', '#36a49f', '#125356'],
  onyx: ['#6f757b', '#24272b', '#08090a'],
  pearl: ['#ffffff', '#e6e6e2', '#a9adad'],
  lapis: ['#7f9be0', '#28469c', '#101e50']
}

const n = (v) => +v.toFixed(1)
const rad = (deg) => (deg * Math.PI) / 180
const polar = (cx, cy, r, deg, ry = r) => [cx + r * Math.cos(rad(deg)), cy + ry * Math.sin(rad(deg))]
const range = (count) => Array.from({ length: count }, (_, i) => i)

// Набор деталей для одного украшения
function kit(metal = 'silver', stone = 'carnelian') {
  const m = METALS[metal]
  const s = STONES[stone]

  const defs =
    `<linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${m.hi}"/><stop offset=".35" stop-color="${m.light}"/><stop offset=".68" stop-color="${m.mid}"/><stop offset="1" stop-color="${m.dark}"/></linearGradient>` +
    `<linearGradient id="deep" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${m.dark}"/><stop offset=".5" stop-color="${m.mid}"/><stop offset="1" stop-color="${m.light}"/></linearGradient>` +
    `<radialGradient id="stone" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="${s[0]}"/><stop offset=".5" stop-color="${s[1]}"/><stop offset="1" stop-color="${s[2]}"/></radialGradient>`

  const shape = (d, { fill = 'url(#metal)', w = 2, stroke = m.line, extra = '' } = {}) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`
  const line = (d, w = 2, color = m.cut) => shape(d, { fill: 'none', w, stroke: color })
  const circle = (x, y, r, fill = 'url(#metal)', w = 2, stroke = m.line) =>
    `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
  const oval = (x, y, rx, ry, fill = 'url(#metal)', w = 2, stroke = m.line) =>
    `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
  const group = (transform, body) => `<g transform="${transform}">${body}</g>`
  const mirror = (cx, body) => body + group(`translate(${n(cx * 2)} 0) scale(-1 1)`, body)

  // зернь
  const grain = (x, y, r = 3.4) =>
    circle(x, y, r, m.mid, 1, m.line) + `<circle cx="${n(x - r * 0.28)}" cy="${n(y - r * 0.32)}" r="${n(r * 0.42)}" fill="${m.hi}"/>`
  const grains = (points, r) => points.map(([x, y]) => grain(x, y, r)).join('')
  const grainRing = (cx, cy, rx, count, r, ry = rx, from = 0, to = 360) =>
    grains(range(count).map((i) => polar(cx, cy, rx, from + ((to - from) * i) / (to - from === 360 ? count : count - 1), ry)), r)
  const grainLine = (x1, y1, x2, y2, count, r) =>
    grains(range(count).map((i) => [x1 + ((x2 - x1) * i) / (count - 1), y1 + ((y2 - y1) * i) / (count - 1)]), r)
  // пирамидка из зерни, частый мотив западноказахстанских мастеров
  const pyramid = (x, y, rows, r = 3, dir = 1) =>
    grains(range(rows).flatMap((row) => range(rows - row).map((i) => [x + (i - (rows - row - 1) / 2) * r * 2, y - dir * row * r * 1.75])), r)

  // камень в касте
  const gem = (x, y, rx, ry = rx, { ring = true, fill = 'url(#stone)' } = {}) => {
    const count = Math.round((Math.PI * (rx + ry + 14)) / 7.4)
    return (
      (ring ? grainRing(x, y, rx + 8.5, count, 3, ry + 8.5) : '') +
      oval(x, y, rx + 4, ry + 4) +
      oval(x, y, rx, ry, fill, 1.6) +
      `<ellipse cx="${n(x - rx * 0.32)}" cy="${n(y - ry * 0.42)}" rx="${n(rx * 0.3)}" ry="${n(ry * 0.17)}" fill="#ffffff" opacity=".6" transform="rotate(-24 ${n(x - rx * 0.32)} ${n(y - ry * 0.42)})"/>`
    )
  }

  // қошқар мүйіз, бараньи рога: завитки от общего стебля
  const horn = (x, y, k = 1, deg = 0, w = 3.4, color = m.cut) =>
    group(
      `translate(${n(x)} ${n(y)}) rotate(${deg}) scale(${k})`,
      [1, -1]
        .map((f) => line(`M0 22 C0 6 ${f * 2} -14 ${f * 18} -18 C${f * 34} -21 ${f * 41} -4 ${f * 31} 5 C${f * 23} 12 ${f * 12} 4 ${f * 19} -4`, w, color))
        .join('') + shape('M0 20 L5 28 L0 36 L-5 28 Z', { fill: color, w: 0.6, stroke: color })
    )

  // звенья цепочки по ломаной или кривой, заданной функцией
  const chainOn = (at, count, size = 5) =>
    range(count)
      .map((i) => {
        const [x, y] = at((i + 0.5) / count)
        const [x0, y0] = at(i / count)
        const [x1, y1] = at((i + 1) / count)
        const angle = n((Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI)
        const flat = i % 2 ? size * 0.28 : size * 0.62
        return `<g transform="translate(${n(x)} ${n(y)}) rotate(${angle})"><ellipse rx="${n(size * 1.05)}" ry="${n(flat)}" fill="none" stroke="${m.line}" stroke-width="3.6"/><ellipse rx="${n(size * 1.05)}" ry="${n(flat)}" fill="none" stroke="${m.light}" stroke-width="1.7"/></g>`
      })
      .join('')
  const chain = (x1, y1, x2, y2, size = 5) => {
    const count = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / (size * 1.55)))
    return chainOn((t) => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t], count, size)
  }

  const coin = (x, y, r) =>
    circle(x, y, r) +
    circle(x, y, r * 0.78, 'none', 1.2, m.cut) +
    range(8).map((i) => {
      const [ax, ay] = polar(x, y, r * 0.3, i * 45)
      const [bx, by] = polar(x, y, r * 0.6, i * 45)
      return line(`M${n(ax)} ${n(ay)} L${n(bx)} ${n(by)}`, 1.6)
    }).join('') +
    circle(x, y, r * 0.16, m.cut, 0.6, m.cut)
  // подвеска-лепесток
  const leaf = (x, y, h = 24, w = 9) =>
    shape(`M${n(x)} ${n(y)} C${n(x + w)} ${n(y + h * 0.35)} ${n(x + w)} ${n(y + h * 0.8)} ${n(x)} ${n(y + h)} C${n(x - w)} ${n(y + h * 0.8)} ${n(x - w)} ${n(y + h * 0.35)} ${n(x)} ${n(y)} Z`, { w: 1.6 }) +
    line(`M${n(x)} ${n(y + h * 0.3)} L${n(x)} ${n(y + h * 0.75)}`, 1.3)
  // бубенчик
  const bell = (x, y, r = 9) =>
    circle(x, y + r, r, 'url(#metal)', 1.8) +
    line(`M${n(x - r * 0.95)} ${n(y + r)} Q${n(x)} ${n(y + r * 1.4)} ${n(x + r * 0.95)} ${n(y + r)}`, 1.6) +
    line(`M${n(x)} ${n(y + r * 1.25)} L${n(x)} ${n(y + r * 1.8)}`, 2.2, m.line)
  const drop = (x, y, length, end = 'leaf', size) => {
    const tail = { leaf: () => leaf(x, y + length, size ?? 24, (size ?? 24) * 0.38), bell: () => bell(x, y + length, size ?? 8), coin: () => coin(x, y + length + (size ?? 12), size ?? 12), gem: () => gem(x, y + length + (size ?? 9) + 4, size ?? 9, (size ?? 9) * 1.25, { ring: false }) }
    return (length > 6 ? chain(x, y, x, y + length, 4) : '') + tail[end]()
  }
  const loop = (x, y, r = 7) => circle(x, y, r, 'none', 5, m.line) + circle(x, y, r, 'none', 2.4, m.light)

  // шинка кольца
  const band = (cx, cy, r, w = 18, ry = r) =>
    oval(cx, cy, r, ry, 'none', w + 4, m.line) +
    oval(cx, cy, r, ry, 'none', w, 'url(#metal)') +
    line(`M${n(cx - r - w * 0.12)} ${n(cy - ry * 0.35)} A${n(r + w * 0.15)} ${n(ry + w * 0.15)} 0 0 0 ${n(cx + r * 0.35)} ${n(cy + ry * 0.96 + w * 0.12)}`, 2.6, m.hi)

  return { m, defs, shape, line, circle, oval, group, mirror, grain, grains, grainRing, grainLine, pyramid, gem, horn, chain, chainOn, coin, leaf, bell, drop, loop, band }
}

// Дуга цепочки на шее
const hang = (x1, x2, top, depth) => (t) => [x1 + (x2 - x1) * t, top + depth * (1 - Math.pow(Math.abs(2 * t - 1), 2.1))]

const pieces = {
  // ---------- жүзік, кольца ----------
  'juzik-otau': ['silver', 'carnelian', (k) => {
    const dome = 'M112 176 C112 104 148 76 200 72 C252 76 288 104 288 176 Z'
    return k.band(200, 262, 84) +
      k.shape('M120 176 L280 176 L262 200 L138 200 Z', { fill: 'url(#deep)' }) +
      k.shape(dome) +
      k.line('M126 128 Q200 106 274 128', 2) +
      range(7).map((i) => k.pyramid(131 + i * 23, 168, 3, 3.1)).join('') +
      range(5).map((i) => k.pyramid(148 + i * 26, 118 - (2 - Math.abs(i - 2)) * 4, 3, 2.6)).join('') +
      k.grainLine(108, 180, 292, 180, 27, 3.8) + k.gem(200, 66, 17)
  }],
  'juzik-kudagi': ['silver', 'turquoise', (k) =>
    k.band(138, 268, 56, 15) + k.band(262, 268, 56, 15) +
    k.shape('M42 160 C42 104 112 84 200 84 C288 84 358 104 358 160 C358 212 288 228 200 228 C112 228 42 212 42 160 Z') +
    k.grainRing(200, 157, 146, 74, 3.2, 62) +
    k.gem(200, 157, 32, 36) + k.mirror(200, k.gem(82, 157, 13) + k.horn(132, 157, 0.82, -90))
  ],
  'juzik-mor': ['gold', 'onyx', (k) =>
    k.band(200, 262, 86, 20) +
    k.shape('M116 236 C120 196 132 176 146 164 L254 164 C268 176 280 196 284 236 C262 214 240 206 200 206 C160 206 138 214 116 236 Z', { fill: 'url(#deep)' }) +
    k.shape('M200 60 L262 82 L284 134 L262 186 L200 208 L138 186 L116 134 L138 82 Z') +
    k.shape('M200 78 L249 95 L266 134 L249 173 L200 190 L151 173 L134 134 L151 95 Z', { fill: 'url(#stone)' }) +
    k.horn(200, 122, 1.15, 0, 4.4, k.m.light) + k.horn(200, 160, 0.5, 180, 4.6, k.m.light) +
    k.mirror(200, k.line('M128 214 Q134 196 146 186', 2))
  ],
  'juzik-qustumsyq': ['silver', 'carnelian', (k) =>
    k.band(200, 278, 78, 16) +
    k.shape('M200 30 C236 74 262 104 262 146 C262 188 234 216 200 232 C166 216 138 188 138 146 C138 104 164 74 200 30 Z') +
    k.shape('M200 56 C228 90 248 114 248 146 C248 178 226 202 200 216 C174 202 152 178 152 146 C152 114 172 90 200 56 Z', { fill: 'none', w: 1.6, stroke: k.m.cut }) +
    k.gem(200, 148, 27, 34) + k.grain(200, 34, 6) + k.pyramid(200, 90, 3, 3) +
    k.mirror(200, k.gem(150, 212, 8, 8, { ring: false }) + k.grain(134, 222, 4.5))
  ],

  // ---------- білезік, браслеты ----------
  'bilezik-jumyr': ['silver', 'carnelian', (k) => {
    const arc = (r) => { const [x1, y1] = polar(200, 196, r, 118); const [x2, y2] = polar(200, 196, r, 62); return `M${n(x1)} ${n(y1)} A${r} ${r} 0 1 1 ${n(x2)} ${n(y2)}` }
    const cuts = [190, 215, 240, 300, 325, 350].map((a) => [-4, 0, 4].map((d) => {
      const [x1, y1] = polar(200, 196, 113, a + d); const [x2, y2] = polar(200, 196, 143, a + d)
      return k.line(`M${n(x1)} ${n(y1)} L${n(x2)} ${n(y2)}`, 2)
    }).join('')).join('')
    const [ex, ey] = polar(200, 196, 128, 118)
    return k.line(arc(128), 36, k.m.line) + k.line(arc(128), 32, 'url(#metal)') + k.line(arc(137), 3, k.m.hi) + cuts +
      k.horn(200, 74, 0.5, 0, 5) + k.mirror(200, k.horn(103, 116, 0.42, -50, 5)) +
      k.mirror(200, k.gem(ex, ey + 2, 20))
  }],
  'bilezik-topsaly': ['silver', 'turquoise', (k) =>
    k.shape('M52 144 A148 58 0 0 1 348 144 L348 178 A148 58 0 0 0 52 178 Z', { fill: 'url(#deep)' }) +
    k.shape('M52 144 A148 58 0 0 0 348 144 L348 256 A148 58 0 0 1 52 256 Z') +
    k.grains(range(33).map((i) => polar(200, 157, 146, 6 + i * 5.25, 58)), 3.4) + k.grains(range(33).map((i) => polar(200, 245, 146, 6 + i * 5.25, 58)), 3.4) +
    k.gem(200, 258, 25) + k.mirror(200, k.gem(98, 240, 17, 19) + k.horn(146, 253, 0.62, 6, 4.4)) +
    k.mirror(200, k.shape('M46 146 L58 150 L58 262 L46 254 Z') + k.grain(52, 142, 6) + k.grain(52, 262, 6))
  ],
  'bilezik-bes': ['silver', 'carnelian', (k) => {
    const ends = [[92, 92], [200, 62], [308, 92]]
    const from = [[98, 284], [200, 300], [302, 284]]
    return ends.map(([x, y], i) => k.chain(x, y + 38, 200 + (from[i][0] - 200) * 0.36, 196, 5) + k.chain(200 + (from[i][0] - 200) * 0.36, 206, from[i][0], from[i][1], 5)).join('') +
      ends.map(([x, y]) => k.oval(x, y, 32, 24, 'none', 13, k.m.line) + k.oval(x, y, 32, 24, 'none', 9, 'url(#metal)') + k.gem(x, y + 26, 12)).join('') +
      k.shape('M200 158 L244 200 L200 242 L156 200 Z') + k.grainLine(200, 166, 236, 200, 8, 2.6) + k.grainLine(200, 166, 164, 200, 8, 2.6) + k.grainLine(200, 234, 236, 200, 8, 2.6) + k.grainLine(200, 234, 164, 200, 8, 2.6) + k.gem(200, 200, 13) +
      k.shape('M42 262 Q200 318 358 262 L358 318 Q200 376 42 318 Z') +
      k.line('M48 272 Q200 327 352 272', 2) + k.line('M48 310 Q200 366 352 310', 2) +
      k.gem(200, 318, 17) + k.mirror(200, k.gem(76, 298, 12) + k.horn(136, 308, 0.56, 12, 4.6))
  }],
  'bilezik-burama': ['gold', 'turquoise', (k) => {
    const strands = range(44).filter((i) => i * 7.2 > 6 && i * 7.2 < 312).map((i) => {
      const a = 114 + i * 7.2
      const [x, y] = polar(200, 192, 124, a)
      return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(a + 90)})">${k.oval(0, 0, 9.5, 19, 'url(#metal)', 1.8).replace('/>', ' transform="rotate(38)"/>')}</g>`
    }).join('')
    const [ex, ey] = polar(200, 192, 124, 113)
    return strands + k.mirror(200, k.gem(ex, ey, 19, 22) + k.grain(ex + 27, ey + 10, 6))
  }],

  // ---------- сырға, серьги (рисуется одна, вторая зеркально) ----------
  'syrga-ai': ['silver', 'turquoise', (k) => k.mirror(200,
    k.line('M108 92 C108 44 76 40 74 72', 5, k.m.line) + k.line('M108 92 C108 44 76 40 74 72', 2.4, k.m.light) +
    k.loop(108, 98, 6) +
    k.shape('M50 136 C44 206 78 236 108 236 C138 236 172 206 166 136 C158 176 136 192 108 192 C80 192 58 176 50 136 Z') +
    k.grains(range(13).map((i) => polar(108, 148, 50, 168 - i * 13, 72)), 3) +
    k.chain(108, 106, 108, 138, 4) + k.chain(104, 104, 54, 136, 4) + k.chain(112, 104, 162, 136, 4) + k.gem(108, 156, 14) +
    [62, 85, 108, 131, 154].map((x, i) => k.drop(x, [212, 230, 238, 230, 212][i], [22, 30, 38, 30, 22][i], 'leaf', 26)).join('')
  )],
  'syrga-salpynshaq': ['silver', 'carnelian', (k) => k.mirror(200,
    k.line('M108 74 C108 30 76 28 74 58', 5, k.m.line) + k.line('M108 74 C108 30 76 28 74 58', 2.4, k.m.light) + k.loop(108, 80, 6) +
    k.gem(108, 114, 18) + k.loop(108, 146, 5) +
    k.shape('M108 150 L152 206 L64 206 Z') + k.grainLine(68, 210, 148, 210, 13, 3.2) + k.pyramid(108, 198, 5, 3.4) + 
    range(5).map((i) => k.drop(72 + i * 18, 214, [36, 50, 64, 50, 36][i], i % 2 ? 'bell' : 'gem', i % 2 ? 8 : 7)).join('')
  )],
  'syrga-kumbez': ['gold', 'pearl', (k) => k.mirror(200,
    k.line('M108 84 C108 38 76 36 74 66', 5, k.m.line) + k.line('M108 84 C108 38 76 36 74 66', 2.4, k.m.light) + k.loop(108, 90, 6) +
    k.gem(108, 114, 11, 11, { ring: false }) +
    k.shape('M54 194 C54 150 78 130 108 128 C138 130 162 150 162 194 Z') + k.line('M66 158 Q108 142 150 158', 1.8) +
    range(5).map((i) => k.pyramid(68 + i * 20, 188, 3, 2.8)).join('') + k.grainLine(50, 198, 166, 198, 19, 3.4) +
    range(7).map((i) => k.drop(57 + i * 17, 202, 26 + (i % 2) * 16, 'gem', 6.5)).join('')
  )],
  'syrga-tumarsha': ['silver', 'lapis', (k) => k.mirror(200,
    k.line('M108 76 C108 30 76 28 74 58', 5, k.m.line) + k.line('M108 76 C108 30 76 28 74 58', 2.4, k.m.light) + k.loop(108, 82, 6) +
    k.shape('M108 92 L166 206 L50 206 Z') + k.shape('M108 116 L150 197 L66 197 Z', { fill: 'none', w: 1.8, stroke: k.m.cut }) +
    k.gem(108, 172, 15) + k.grain(108, 94, 5) + k.pyramid(108, 143, 3, 3) +
    k.shape('M44 206 L172 206 L172 224 L44 224 Z', { fill: 'url(#deep)' }) + k.grainLine(50, 215, 166, 215, 18, 3) +
    range(6).map((i) => k.drop(53 + i * 22, 226, 34, i % 5 === 0 ? 'bell' : 'leaf', i % 5 === 0 ? 8 : 34)).join('')
  )],

  // ---------- алқа, ожерелья ----------
  'alqa-onirjiek': ['silver', 'carnelian', (k) => {
    const plate = (y, w, h, r) => k.shape(`M${200 - w / 2} ${y} L${200 + w / 2} ${y} L${200 + w / 2 + 12} ${y + h / 2} L${200 + w / 2} ${y + h} L${200 - w / 2} ${y + h} L${200 - w / 2 - 12} ${y + h / 2} Z`) +
      k.grainLine(200 - w / 2 + 4, y + 6, 200 + w / 2 - 4, y + 6, Math.round(w / 8), 2.8) + k.grainLine(200 - w / 2 + 4, y + h - 6, 200 + w / 2 - 4, y + h - 6, Math.round(w / 8), 2.8) + k.gem(200, y + h / 2, r, r, { ring: r > 11 })
    const links = (y, w1, w2, h) => range(5).map((i) => k.chain(200 + (i - 2) * (w1 / 5), y, 200 + (i - 2) * (w2 / 5), y + h, 4)).join('')
    return k.mirror(200, k.chainOn((t) => [62 + 74 * t, 18 + 66 * Math.pow(t, 0.75)], 15, 5.5)) +
      links(130, 130, 176, 32) + links(210, 190, 236, 32) +
      range(11).map((i) => k.drop(70 + i * 26, 288, 18 + (5 - Math.abs(i - 5)) * 6, i % 2 ? 'leaf' : 'bell', i % 2 ? 28 : 8)).join('') +
      plate(82, 128, 50, 14) + plate(160, 190, 52, 15) + plate(238, 262, 54, 15) +
      k.mirror(200, k.horn(158, 187, 0.5, -90, 5) + k.gem(98, 265, 11, 11, { ring: false }) + k.horn(148, 265, 0.52, -90, 5) + k.gem(120, 186, 8, 8, { ring: false }) + k.gem(156, 107, 8, 8, { ring: false }))
  }],
  'alqa-tenge': ['gold', 'carnelian', (k) => {
    const curve = hang(52, 348, 30, 176)
    return k.chainOn(curve, 74, 5) +
      [0.1, 0.18, 0.27, 0.73, 0.82, 0.9].map((t) => { const [x, y] = curve(t); return k.loop(x, y + 5, 5) + k.coin(x, y + 27, 18) }).join('') +
      k.loop(200, 214, 7) + k.coin(200, 262, 44) + k.gem(200, 262, 13) +
      [-28, 0, 28].map((d) => k.drop(200 + d, 304 - Math.abs(d) * 0.35, 22, 'gem', 7)).join('')
  }],
  'alqa-tamaqsha': ['silver', 'turquoise', (k) => {
    const c = (t) => { const a = 172 - t * 164; return polar(200, 108, 150, a, 150) }
    return k.mirror(200, k.chainOn((t) => { const a = 164 + t * 80; return polar(200, 116, 147, a, 108) }, 20, 5.5)) +
      range(9).map((i) => {
        const t = (i + 0.5) / 9; const [x, y] = c(t); const a = 172 - t * 164 - 90
        const body = k.shape('M-24 -26 L24 -26 L21 26 L-21 26 Z') + k.grainLine(-18, -20, 18, -20, 7, 2.6) + k.grainLine(-16, 20, 16, 20, 6, 2.6) + (i % 2 ? k.horn(0, -4, 0.42, 0, 5.6) : k.gem(0, 0, 9, 9, { ring: false }))
        return k.group(`translate(${n(x)} ${n(y)}) rotate(${n(a)})`, body)
      }).join('') +
      range(9).map((i) => { const [x, y] = polar(200, 108, 178, 172 - ((i + 0.5) / 9) * 164); return k.drop(x, y, i === 4 ? 30 : 14, i === 4 ? 'gem' : 'leaf', i === 4 ? 11 : 24) }).join('')
  }],
  'alqa-monshaq': ['silver', 'carnelian', (k) => {
    const curve = hang(58, 342, 28, 214)
    const len = range(401).map((i) => curve(i / 400))
    const beads = []; let acc = 0; let next = 0
    len.forEach((p, i) => {
      if (i) acc += Math.hypot(p[0] - len[i - 1][0], p[1] - len[i - 1][1])
      if (acc >= next) { beads.push(p); next += beads.length % 4 === 0 ? 17.5 : 18.5 }
    })
    return k.line('M' + len.map((p) => `${n(p[0])} ${n(p[1])}`).join(' L'), 2.4, k.m.line) +
      beads.map(([x, y], i) => i % 4 === 3 ? k.circle(x, y, 7.4) + k.grainRing(x, y, 7, 8, 1.9) : k.circle(x, y, 9.4, 'url(#stone)', 1.6) + `<circle cx="${n(x - 3)}" cy="${n(y - 3.4)}" r="2.2" fill="#ffffff" opacity=".65"/>`).join('') +
      k.shape('M200 246 L240 318 L160 318 Z') + k.grain(200, 248, 6) + k.gem(200, 294, 12, 12, { ring: false }) + k.grainLine(156, 321, 244, 321, 14, 3.3) +
      range(5).map((i) => k.drop(166 + i * 17, 324, 14 + (2 - Math.abs(i - 2)) * 6, 'leaf', 22)).join('')
  }],

  // ---------- тұмар, амулеты ----------
  'tumar-ushburysh': ['silver', 'carnelian', (k) =>
    k.mirror(200, k.chainOn((t) => [118 + 72 * t, 10 + 88 * t], 14, 5)) + k.loop(200, 102, 9) +
    k.shape('M200 112 L314 278 L86 278 Z') + k.shape('M200 142 L288 266 L112 266 Z', { fill: 'none', w: 2, stroke: k.m.cut }) +
    k.gem(200, 226, 24) + k.horn(200, 174, 0.62, 0, 4.4) + k.mirror(200, k.gem(142, 250, 8, 8, { ring: false })) +
    k.grainLine(82, 282, 318, 282, 34, 3.8) +
    range(9).map((i) => k.drop(96 + i * 26, 288, 20 + (4 - Math.abs(i - 4)) * 5, i % 2 ? 'bell' : 'leaf', i % 2 ? 8 : 28)).join('')
  ],
  'tumar-boi': ['gold', 'turquoise', (k) =>
    k.mirror(200, k.chainOn((t) => [150 - 50 * t, 12 + 134 * t], 19, 5) + k.loop(100, 152, 8)) +
    k.shape('M72 164 L328 164 L328 232 L72 232 Z') +
    k.mirror(200, k.shape('M72 160 C48 160 40 178 40 198 C40 218 48 236 72 236 Z', { fill: 'url(#deep)' }) + k.shape('M70 156 L88 156 L88 240 L70 240 Z') + k.gem(136, 198, 14) + k.grain(37, 198, 6) + k.grainLine(79, 163, 79, 233, 10, 3.2)) +
    k.gem(200, 198, 19) + k.line('M94 172 L306 172', 1.8) + k.line('M94 224 L306 224', 1.8) +
    range(9).map((i) => k.drop(92 + i * 27, 242, 26 + (i % 2) * 18, i % 2 ? 'coin' : 'leaf', i % 2 ? 11 : 30)).join('')
  ],
  'tumar-kun': ['silver', 'lapis', (k) =>
    k.mirror(200, k.chainOn((t) => [122 + 70 * t, 8 + 60 * t], 12, 5)) + k.loop(200, 74, 9) +
    range(16).map((i) => k.group(`translate(200 196) rotate(${n(i * 22.5)})`, k.shape('M-12 -92 L0 -112 L12 -92 Z', { w: 1.8 }))).join('') +
    k.circle(200, 196, 96) + k.grainRing(200, 196, 87, 52, 3.4) + k.circle(200, 196, 78, 'none', 1.8, k.m.cut) +
    [0, 90, 180, 270].map((a) => { const [x, y] = polar(200, 196, 55, a - 90); return k.horn(x, y, 0.66, a, 4.4) }).join('') +
    [45, 135, 225, 315].map((a) => { const [x, y] = polar(200, 196, 60, a); return k.gem(x, y, 6.5, 6.5, { ring: false }) }).join('') +
    k.gem(200, 196, 21) +
    [-40, -20, 0, 20, 40].map((d) => k.drop(200 + d, 306 - Math.abs(d) * 0.45, 20 - Math.abs(d) * 0.1, 'leaf', 30)).join('')
  ],
  'tumar-tamshy': ['silver', 'turquoise', (k) =>
    k.mirror(200, k.chainOn((t) => [116 + 76 * t, 10 + 72 * t], 14, 5)) + k.loop(200, 88, 9) +
    k.shape('M200 98 C232 156 288 190 288 252 C288 304 250 334 200 334 C150 334 112 304 112 252 C112 190 168 156 200 98 Z') +
    k.shape('M200 132 C226 176 270 206 270 252 C270 294 240 318 200 318 C160 318 130 294 130 252 C130 206 174 176 200 132 Z', { fill: 'none', w: 1.8, stroke: k.m.cut }) +
    k.gem(200, 254, 34, 42) + k.horn(200, 176, 0.58, 0, 4.6) + k.grain(200, 102, 5) +
    k.grains([[142, 252], [146, 230], [146, 274], [158, 294], [258, 252], [254, 230], [254, 274], [242, 294]], 4) +
    [-34, 0, 34].map((d) => k.drop(200 + d, 336 - Math.abs(d) * 0.12, 8, 'bell', 8)).join('')
  ],

  // ---------- шолпы, украшения для кос ----------
  'sholpy-tenge': ['silver', 'carnelian', (k) =>
    k.loop(200, 26, 9) + k.gem(200, 62, 18) +
    range(3).map((c) => {
      const x = 140 + c * 60
      return k.chain(200 + (c - 1) * 16, 84, x, 122, 5) + [136, 194, 252].map((y, i) => k.coin(x, y + 6, 22) + (i < 2 ? k.chain(x, y + 28, x, y + 42, 5) : '')).join('') + k.drop(x, 280, 24, 'bell', 11)
    }).join('')
  ],
  'sholpy-shashbau': ['gold', 'pearl', (k) =>
    k.loop(200, 20, 9) + k.shape('M160 32 L240 32 L250 74 L200 92 L150 74 Z') + k.gem(200, 58, 13) + k.mirror(200, k.gem(168, 56, 5, 5, { ring: false })) +
    range(4).map((i) => k.chain(200, 92 + i * 62, 200, 106 + i * 62, 5) + k.shape(`M200 ${104 + i * 62} L${234 + i * 6} ${128 + i * 62} L200 ${152 + i * 62} L${166 - i * 6} ${128 + i * 62} Z`) + k.gem(200, 128 + i * 62, 9) + k.mirror(200, k.drop(170 - i * 6, 134 + i * 62, 12, 'leaf', 20))).join('') +
    [-14, 0, 14].map((d) => k.drop(200 + d, 338 - Math.abs(d) * 0.6, 18, 'leaf', 26)).join('')
  ],
  'sholpy-saqina': ['silver', 'turquoise', (k) =>
    k.loop(200, 24, 9) + k.shape('M200 34 L236 62 L200 90 L164 62 Z') + k.gem(200, 62, 12) + k.chain(200, 90, 200, 112, 5) +
    k.circle(200, 158, 42, 'none', 18, k.m.line) + k.circle(200, 158, 42, 'none', 14, 'url(#metal)') + k.grainRing(200, 158, 42, 26, 3) + k.gem(200, 158, 14) +
    range(5).map((i) => { const x = 136 + i * 32; const [sx, sy] = polar(200, 158, 50, 140 - i * 25); return k.chain(sx, sy, x, 236, 5) + k.gem(x, 246, 8, 8, { ring: false }) + k.drop(x, 258, 26 + (2 - Math.abs(i - 2)) * 14, 'leaf', 40) }).join('')
  ],
  'sholpy-qonyrau': ['silver', 'onyx', (k) =>
    k.loop(200, 22, 9) + k.shape('M168 34 L232 34 L244 58 L232 82 L168 82 L156 58 Z') + k.gem(200, 58, 13) +
    k.mirror(200, k.chain(172, 84, 122, 152, 5)) + k.chain(200, 82, 200, 128, 5) +
    [[122, 156], [200, 132], [278, 156]].map(([x, y]) =>
      k.shape(`M${x - 32} ${y + 54} C${x - 32} ${y + 14} ${x - 14} ${y + 2} ${x} ${y} C${x + 14} ${y + 2} ${x + 32} ${y + 14} ${x + 32} ${y + 54} Z`) + k.gem(x, y + 30, 8, 8, { ring: false }) + k.grainLine(x - 32, y + 57, x + 32, y + 57, 11, 3.4) +
      [-20, 0, 20].map((d) => k.drop(x + d, y + 62, d ? 36 : 58, 'bell', 10)).join('')
    ).join('')
  ]
}

fs.mkdirSync(OUT, { recursive: true })
for (const [name, [metal, stone, draw]] of Object.entries(pieces)) {
  const k = kit(metal, stone)
  fs.writeFileSync(path.join(OUT, `${name}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs>${k.defs}</defs>${draw(k)}</svg>\n`)
}
console.log(Object.keys(pieces).length, 'украшений ->', path.relative(process.cwd(), OUT))

// Полоса орнамента для шапок разделов: рога, повёрнутые вверх и вниз
const curl = (x, flip) => `<g transform="translate(${x} 32) scale(1 ${flip})">` +
  [1, -1].map((f) => `<path d="M0 22C0 6 ${f * 2} -14 ${f * 14} -18C${f * 28} -21 ${f * 33} -4 ${f * 25} 4C${f * 18} 10 ${f * 10} 3 ${f * 15} -4"/>`).join('') + '</g>'
fs.writeFileSync(path.join(OUT, '../ornament.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="64" viewBox="0 0 120 64"><g fill="none" stroke="#8d9296" stroke-width="3" stroke-linecap="round">${curl(30, 1)}${curl(90, -1)}</g></svg>\n`)
