import type { ReactElement } from 'react';
import { maps } from '../data/content';
import { mapTrees, type Arr, type Curve } from '../data/mapTrees';

const W = 1400;
const H = 820;
const PAL = ['#c8ec91', '#e9b58f', '#9bcbd8', '#e7b5c6', '#baa8ec'];
const hand = { fontFamily: "'Patrick Hand', cursive, sans-serif" };
const mono = { fontFamily: 'monospace' };
const rows = [90, 250, 410, 570, 730];

type Slot = { x: number; y: number; d: 1 | -1 };

// c = centro do mapa | s = ponto de partida de cada ramo principal (d = lado: 1 direita, -1 esquerda)
const GEO: Record<Arr, { c: [number, number]; s: Slot[] }> = {
  A: { c: [700, 410], s: [{ x: 540, y: 130, d: -1 }, { x: 540, y: 410, d: -1 }, { x: 540, y: 690, d: -1 }, { x: 860, y: 250, d: 1 }, { x: 860, y: 570, d: 1 }] },
  B: { c: [150, 410], s: rows.map((y): Slot => ({ x: 400, y, d: 1 })) },
  C: { c: [1250, 410], s: rows.map((y): Slot => ({ x: 1000, y, d: -1 })) },
  D: { c: [700, 410], s: [{ x: 860, y: 110, d: 1 }, { x: 540, y: 260, d: -1 }, { x: 860, y: 410, d: 1 }, { x: 540, y: 560, d: -1 }, { x: 860, y: 710, d: 1 }] },
  E: { c: [150, 410], s: rows.map((y, i): Slot => ({ x: i % 2 ? 540 : 380, y, d: 1 })) },
};

// gerador pseudo-aleatório com semente: o "tremido" da mão é sempre o mesmo
const rnd = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

function wrap(text: string, max: number) {
  const out: string[] = [];
  let cur = '';
  for (const w of text.split(' ')) {
    if (cur && (cur + ' ' + w).length > max) {
      out.push(cur);
      cur = w;
    } else cur = cur ? cur + ' ' + w : w;
  }
  if (cur) out.push(cur);
  return out;
}

function link(x1: number, y1: number, x2: number, y2: number, curve: Curve, r: () => number) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (curve === 'straight') return `M ${x1} ${y1} Q ${x1 + dx / 2 + (r() - 0.5) * 8} ${y1 + dy / 2 + (r() - 0.5) * 8} ${x2} ${y2}`;
  if (curve === 'arc') return `M ${x1} ${y1} Q ${x1 + dx * 0.15} ${y2} ${x2} ${y2}`;
  if (curve === 'zig') {
    const j = () => (r() - 0.5) * 14;
    return `M ${x1} ${y1} L ${x1 + dx * 0.33} ${y1 + dy * 0.25 + j()} L ${x1 + dx * 0.66} ${y1 + dy * 0.75 + j()} L ${x2} ${y2}`;
  }
  return `M ${x1} ${y1} C ${x1 + dx * 0.55} ${y1}, ${x1 + dx * 0.45} ${y2}, ${x2} ${y2}`;
}

const under = (x0: number, x1: number, y: number, r: () => number) =>
  `M ${x0} ${y} Q ${(x0 + x1) / 2} ${y + (r() - 0.5) * 5} ${x1} ${y + (r() - 0.5) * 2.5}`;

function Tx(p: { x: number; y: number; lines: string[]; size: number; fill: string; anchor: 'start' | 'end' | 'middle'; gap: number }) {
  return (
    <text x={p.x} y={p.y} textAnchor={p.anchor} fontSize={p.size} fill={p.fill} style={hand}>
      {p.lines.map((l, i) => (
        <tspan key={i} x={p.x} dy={i ? p.gap : 0}>
          {l}
        </tspan>
      ))}
    </text>
  );
}

function CenterShape({ kind, color }: { kind: string; color: string }) {
  if (kind === 'cloud') {
    const bubbles = [[-70, 10, 48], [-30, -24, 52], [22, -26, 50], [68, 6, 46], [30, 30, 44], [-26, 32, 46]];
    return (
      <g>
        <ellipse rx="92" ry="42" fill={color} />
        {bubbles.map(([x, y, rad], i) => (
          <circle key={i} cx={x} cy={y} r={rad} fill={color} />
        ))}
      </g>
    );
  }
  if (kind === 'box') {
    return (
      <g>
        <rect x="-122" y="-62" width="244" height="124" rx="22" fill="none" stroke={color} strokeWidth="1.6" strokeDasharray="8 5" transform="rotate(2)" />
        <rect x="-112" y="-52" width="224" height="104" rx="22" fill={color} transform="rotate(-2)" />
      </g>
    );
  }
  if (kind === 'burst') {
    const pts = Array.from({ length: 28 }, (_, k) => {
      const a = (k * Math.PI) / 14;
      const rad = k % 2 ? 94 : 124;
      return `${(Math.cos(a) * rad).toFixed(1)},${(Math.sin(a) * rad * 0.62).toFixed(1)}`;
    }).join(' ');
    return <polygon points={pts} fill={color} strokeLinejoin="round" />;
  }
  return (
    <g>
      <ellipse rx="126" ry="68" fill="none" stroke={color} strokeWidth="1.6" strokeDasharray="9 5" transform="rotate(-2)" />
      <ellipse rx="112" ry="58" fill={color} transform="rotate(1.5)" />
    </g>
  );
}

export function MindMap({ index, full = false }: { index: number; full?: boolean }) {
  const map = maps[index] || maps[0];
  const cfg = mapTrees[index] || mapTrees[0];
  const geo = GEO[cfg.arr];
  const [cx, cy] = geo.c;
  const r = rnd(index * 97 + 13);
  const lines: ReactElement[] = [];
  const texts: ReactElement[] = [];
  const dot = (x: number, y: number, c: string, k: string, rad = 4.5) => {
    if (cfg.node === 'dot') lines.push(<circle key={k} cx={x} cy={y} r={rad} fill={c} />);
  };

  cfg.tree.forEach((m, i) => {
    const s = geo.s[i];
    const d = s.d;
    const col = PAL[(i + index) % PAL.length];
    const anc = d === 1 ? 'start' : 'end';
    const k = `m${i}`;
    const w = Math.max(m.l.length * 9.5, (m.f?.length ?? 0) * 6.4, 125);
    const x0 = s.x;
    const y0 = s.y;
    const x1 = x0 + d * w;
    const tx = x0 + d * 4;

    lines.push(<path key={k + 'c'} d={link(cx + d * 100, cy + (y0 - cy) * 0.1, x0, y0, cfg.curve, r)} stroke={col} strokeWidth={4.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />);
    if (cfg.node === 'box') lines.push(<rect key={k + 'b'} x={Math.min(x0, x1) - 4} y={y0 - 30} width={w + 8} height={34} rx={9} fill="#182018" stroke={col} strokeWidth={1.8} />);
    lines.push(<path key={k + 'u'} d={under(x0, x1, y0, r)} stroke={col} strokeWidth={3} fill="none" strokeLinecap="round" />);
    dot(x0, y0, col, k + 'd', 5.5);

    texts.push(<text key={k + 't'} x={tx} y={y0 - 9} textAnchor={anc} fontSize={19} fontWeight={700} fill="#f0f1e9" style={hand}>{m.l}</text>);
    if (m.f) texts.push(<text key={k + 'f'} x={tx} y={y0 + 17} textAnchor={anc} fontSize={11.5} fill={col} style={mono}>{m.f}</text>);
    texts.push(<Tx key={k + 'n'} x={tx} y={y0 + (m.f ? 32 : 17)} lines={wrap(m.n, 20)} size={12.5} fill="#b9c0b5" anchor={anc} gap={14} />);

    m.c.forEach((c, j) => {
      const y = y0 + (j ? 40 : -40);
      const xs = x1 + d * 55;
      const w2 = Math.max(c.l.length * 8, 135);
      const x2 = xs + d * w2;
      const kk = `${k}c${j}`;
      lines.push(<path key={kk + 'l'} d={link(x1, y0, xs, y, cfg.curve, r)} stroke={col} strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />);
      lines.push(<path key={kk + 'u'} d={under(xs, x2, y, r)} stroke={col} strokeWidth={2} fill="none" strokeLinecap="round" />);
      dot(xs, y, col, kk + 'd', 4);
      texts.push(<text key={kk + 't'} x={xs + d * 3} y={y - 7} textAnchor={anc} fontSize={15.5} fontWeight={700} fill="#f0f1e9" style={hand}>{c.l}</text>);
      texts.push(<Tx key={kk + 'n'} x={xs + d * 3} y={y + 14} lines={wrap(c.n, 22)} size={12} fill="#b9c0b5" anchor={anc} gap={13} />);

      c.g?.forEach((g, q) => {
        const gy = y + (q - ((c.g?.length ?? 1) - 1) / 2) * 40;
        const gx = x2 + d * 38;
        const w3 = g.length * 6.8 + 12;
        const kg = `${kk}g${q}`;
        lines.push(<path key={kg + 'l'} d={link(x2, y, gx, gy, cfg.curve, r)} stroke={col} strokeWidth={1.7} fill="none" strokeLinecap="round" strokeLinejoin="round" />);
        lines.push(<path key={kg + 'u'} d={under(gx, gx + d * w3, gy, r)} stroke={col} strokeWidth={1.5} fill="none" strokeLinecap="round" />);
        dot(gx, gy, col, kg + 'd', 3);
        texts.push(<text key={kg + 't'} x={gx + d * 3} y={gy - 6} textAnchor={anc} fontSize={13} fill="#e2e7dc" style={hand}>{g}</text>);
      });
    });
  });

  // núcleo desenhado por cima do começo dos galhos
  lines.push(
    <g key="center" transform={`translate(${cx}, ${cy})`}>
      <CenterShape kind={cfg.center} color={map.color} />
    </g>
  );
  texts.push(
    <text key="ct" x={cx} y={cy - 2} textAnchor="middle" fontSize={map.center.length > 14 ? 21 : 26} fontWeight={700} fill="#101510" style={hand}>
      {map.center}
    </text>
  );
  texts.push(
    <text key="cs" x={cx} y={cy + 22} textAnchor="middle" fontSize={13} fontWeight={600} fill="#101510" style={hand}>
      {cfg.sub}
    </text>
  );

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={`w-full bg-[#131913] ${full ? 'max-h-[78vh]' : 'h-72'}`}
      role="img"
      aria-label={`Mapa mental feito à mão de ${map.center}`}
    >
      <defs>
        <pattern id={`paper-${index}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#ffffff" fillOpacity="0.05" />
        </pattern>
        <filter id={`rough-${index}`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed={index + 2} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="4" />
        </filter>
      </defs>
      <rect width={W} height={H} fill={`url(#paper-${index})`} />
      <g filter={`url(#rough-${index})`}>{lines}</g>
      {texts}
    </svg>
  );
}