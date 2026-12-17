import type { DiagramId } from '@/types';
import type { ReactNode } from 'react';

/**
 * Lightweight, theme-aware SVG diagrams. Colors come from CSS variables so
 * every diagram works in light and dark mode. viewBox 320 wide, scales to fit.
 */
const C = {
  text: 'var(--text)',
  muted: 'var(--muted)',
  line: 'var(--border)',
  surf: 'var(--surface-2)',
  pri: 'var(--primary)',
  priSoft: 'var(--primary-soft)',
  acc: 'var(--accent)',
  accSoft: 'var(--accent-soft)',
  warn: 'var(--warn)',
  warnSoft: 'var(--warn-soft)',
};

function Svg({ h, children, label }: { h: number; children: ReactNode; label: string }) {
  return (
    <svg viewBox={`0 0 320 ${h}`} className="h-auto w-full" role="img" aria-label={label} fontFamily="inherit">
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={C.muted} />
        </marker>
      </defs>
      {children}
    </svg>
  );
}

const T = ({ x, y, children, size = 11, fill = C.text, weight = 500, anchor = 'middle' }: { x: number; y: number; children: ReactNode; size?: number; fill?: string; weight?: number; anchor?: 'start' | 'middle' | 'end' }) => (
  <text x={x} y={y} fontSize={size} fill={fill} fontWeight={weight} textAnchor={anchor} dominantBaseline="middle">
    {children}
  </text>
);
const Box = ({ x, y, w, h, fill = C.surf, stroke = C.line, r = 8 }: { x: number; y: number; w: number; h: number; fill?: string; stroke?: string; r?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} />
);
const Arrow = ({ x1, y1, x2, y2, dashed }: { x1: number; y1: number; x2: number; y2: number; dashed?: boolean }) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.muted} strokeWidth={1.5} markerEnd="url(#arr)" strokeDasharray={dashed ? '4 3' : undefined} />
);

function CentralVsDecentral() {
  const ring = Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
    return [240 + Math.cos(a) * 50, 85 + Math.sin(a) * 50] as const;
  });
  return (
    <Svg h={170} label="Centralized ledger versus decentralized network">
      <T x={80} y={14} weight={700} size={12}>Centralized</T>
      <T x={240} y={14} weight={700} size={12}>Decentralized</T>
      {[[20, 40], [140, 40], [20, 130], [140, 130]].map(([x, y], i) => (
        <g key={i}>
          <line x1={x} y1={y} x2={80} y2={85} stroke={C.line} strokeWidth={1.5} />
          <circle cx={x} cy={y} r={10} fill={C.surf} stroke={C.muted} />
        </g>
      ))}
      <Box x={55} y={65} w={50} h={40} fill={C.warnSoft} stroke={C.warn} />
      <T x={80} y={85} size={10}>Bank</T>
      {ring.map(([x, y], i) =>
        ring.slice(i + 1).map(([x2, y2], j) => <line key={`${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke={C.line} strokeWidth={1} />),
      )}
      {ring.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={12} fill={C.accSoft} stroke={C.acc} />
          <rect x={x - 5} y={y - 5} width={10} height={10} rx={2} fill={C.acc} opacity={0.8} />
        </g>
      ))}
      <T x={80} y={158} size={10} fill={C.muted}>One ledger, one controller</T>
      <T x={240} y={158} size={10} fill={C.muted}>Every node holds a copy</T>
    </Svg>
  );
}

function Chain() {
  const blocks = [
    { n: 'Block 1', prev: '0000…', hash: 'a3f9…' },
    { n: 'Block 2', prev: 'a3f9…', hash: '7c21…' },
    { n: 'Block 3', prev: '7c21…', hash: 'e08b…' },
  ];
  return (
    <Svg h={120} label="Blocks linked by previous hashes">
      {blocks.map((b, i) => {
        const x = 8 + i * 108;
        return (
          <g key={i}>
            <Box x={x} y={18} w={88} h={86} fill={C.priSoft} stroke={C.pri} />
            <T x={x + 44} y={34} weight={700}>{b.n}</T>
            <T x={x + 44} y={54} size={9} fill={C.muted}>prev: {b.prev}</T>
            <T x={x + 44} y={70} size={9} fill={C.muted}>txs…</T>
            <T x={x + 44} y={88} size={9} weight={700} fill={C.pri}>hash: {b.hash}</T>
            {i < 2 && <Arrow x1={x + 88} y1={61} x2={x + 106} y2={61} />}
          </g>
        );
      })}
    </Svg>
  );
}

function TxLifecycle() {
  const steps = ['Create', 'Sign', 'Broadcast', 'Mempool', 'Block', 'Confirmed'];
  return (
    <Svg h={110} label="Transaction lifecycle steps">
      {steps.map((s, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = 10 + col * 104;
        const y = 12 + row * 52;
        return (
          <g key={s}>
            <Box x={x} y={y} w={92} h={36} fill={i === 5 ? C.accSoft : C.surf} stroke={i === 5 ? C.acc : C.line} />
            <circle cx={x + 14} cy={y + 18} r={8} fill={C.pri} />
            <T x={x + 14} y={y + 18} size={9} fill="#fff" weight={700}>{i + 1}</T>
            <T x={x + 54} y={y + 18} size={11}>{s}</T>
            {col < 2 && <Arrow x1={x + 92} y1={y + 18} x2={x + 103} y2={y + 18} />}
          </g>
        );
      })}
      <Arrow x1={260} y1={48} x2={56} y2={63} dashed />
    </Svg>
  );
}

function KeyPair() {
  const items = [
    { t: 'Private key', s: 'secret', fill: C.warnSoft, stroke: C.warn },
    { t: 'Public key', s: 'shareable', fill: C.priSoft, stroke: C.pri },
    { t: 'Address', s: 'share to receive', fill: C.accSoft, stroke: C.acc },
  ];
  return (
    <Svg h={110} label="Private key to public key to address">
      {items.map((it, i) => {
        const x = 6 + i * 108;
        return (
          <g key={i}>
            <Box x={x} y={20} w={92} h={56} fill={it.fill} stroke={it.stroke} />
            <T x={x + 46} y={40} weight={700}>{it.t}</T>
            <T x={x + 46} y={58} size={9} fill={C.muted}>{it.s}</T>
            {i < 2 && <Arrow x1={x + 92} y1={48} x2={x + 106} y2={48} />}
          </g>
        );
      })}
      <T x={160} y={96} size={10} fill={C.muted}>Easy forwards → · Impossible backwards ✕</T>
    </Svg>
  );
}

function Halving() {
  const data = [
    ['2009', 50],
    ['2012', 25],
    ['2016', 12.5],
    ['2020', 6.25],
    ['2024', 3.125],
    ['2028*', 1.5625],
  ] as const;
  return (
    <Svg h={150} label="Bitcoin block reward halving over time">
      <line x1={30} y1={120} x2={310} y2={120} stroke={C.line} />
      {data.map(([y, v], i) => {
        const h = (v / 50) * 95;
        const x = 40 + i * 45;
        return (
          <g key={y}>
            <rect x={x} y={120 - h} width={28} height={h} rx={4} fill={i === 5 ? C.surf : C.pri} stroke={i === 5 ? C.muted : 'none'} strokeDasharray="3 2" />
            <T x={x + 14} y={120 - h - 8} size={9} weight={700}>{v}</T>
            <T x={x + 14} y={133} size={9} fill={C.muted}>{y}</T>
          </g>
        );
      })}
      <T x={14} y={70} size={9} fill={C.muted} anchor="start">BTC</T>
      <T x={310} y={146} size={8} fill={C.muted} anchor="end">*expected, around 2028</T>
    </Svg>
  );
}

function PowVsPos() {
  return (
    <Svg h={150} label="Proof of Work versus Proof of Stake">
      <Box x={6} y={8} w={150} h={134} fill={C.warnSoft} stroke={C.warn} />
      <Box x={164} y={8} w={150} h={134} fill={C.accSoft} stroke={C.acc} />
      <T x={81} y={26} weight={700} size={12}>Proof of Work</T>
      <T x={239} y={26} weight={700} size={12}>Proof of Stake</T>
      {['Miners compete', 'Spend electricity', 'Hash puzzle wins', 'Attack = buy hardware'].map((s, i) => (
        <T key={s} x={81} y={52 + i * 22} size={10}>{s}</T>
      ))}
      {['Validators lock coins', 'Chosen by stake', 'Others attest', 'Cheating = slashing'].map((s, i) => (
        <T key={s} x={239} y={52 + i * 22} size={10}>{s}</T>
      ))}
    </Svg>
  );
}

function StablecoinTypes() {
  const rows = [
    { t: 'Fiat-backed', s: 'Cash & bonds held by issuer', fill: C.priSoft, stroke: C.pri },
    { t: 'Crypto-backed', s: 'Extra crypto locked on-chain', fill: C.accSoft, stroke: C.acc },
    { t: 'Algorithmic', s: 'Code & incentives, little collateral', fill: C.warnSoft, stroke: C.warn },
  ];
  return (
    <Svg h={150} label="Three types of stablecoin">
      {rows.map((r, i) => (
        <g key={r.t}>
          <Box x={8} y={8 + i * 46} w={110} h={38} fill={r.fill} stroke={r.stroke} />
          <T x={63} y={27 + i * 46} weight={700}>{r.t}</T>
          <Arrow x1={120} y1={27 + i * 46} x2={140} y2={27 + i * 46} />
          <T x={146} y={27 + i * 46} size={10} anchor="start" fill={C.muted}>{r.s}</T>
        </g>
      ))}
    </Svg>
  );
}

function Amm() {
  const pts = Array.from({ length: 40 }, (_, i) => {
    const x = 4 + i * 0.6;
    const y = 200 / x;
    return [30 + (x - 4) * 11, 130 - (y - 7) * 2.3] as const;
  }).filter(([, y]) => y > 10);
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  return (
    <Svg h={150} label="Constant product curve x times y equals k">
      <line x1={30} y1={10} x2={30} y2={135} stroke={C.line} />
      <line x1={30} y1={135} x2={310} y2={135} stroke={C.line} />
      <path d={d} fill="none" stroke={C.pri} strokeWidth={2.5} />
      <T x={300} y={145} size={9} fill={C.muted} anchor="end">Token X reserve →</T>
      <T x={36} y={14} size={9} fill={C.muted} anchor="start">Token Y reserve</T>
      <T x={220} y={40} weight={700} fill={C.pri} size={13}>x × y = k</T>
      <T x={220} y={58} size={9} fill={C.muted}>add X → receive less Y</T>
    </Svg>
  );
}

function MarketCycle() {
  const d = 'M10 110 C 50 110, 60 100, 90 80 S 130 20, 160 22 S 200 70, 230 100 S 280 118, 310 108';
  const labels = [
    [40, 125, 'Accumulation'],
    [110, 60, 'Expansion'],
    [160, 10, 'Euphoria'],
    [235, 75, 'Contraction'],
  ] as const;
  return (
    <Svg h={140} label="Stylised market sentiment cycle">
      <path d={d} fill="none" stroke={C.pri} strokeWidth={2.5} />
      {labels.map(([x, y, t]) => (
        <T key={t} x={x} y={y} size={10} weight={600}>{t}</T>
      ))}
      <T x={160} y={134} size={9} fill={C.muted}>Illustration only: not a price chart or forecast</T>
    </Svg>
  );
}

function TokenSupply() {
  return (
    <Svg h={120} label="Circulating, total and maximum supply">
      <Box x={10} y={14} w={300} h={30} fill={C.surf} />
      <Box x={10} y={14} w={210} h={30} fill={C.priSoft} stroke={C.pri} />
      <Box x={10} y={14} w={110} h={30} fill={C.acc} stroke={C.acc} />
      <T x={65} y={29} size={10} fill="#fff" weight={700}>Circulating</T>
      <T x={170} y={29} size={10}>Locked</T>
      <T x={265} y={29} size={10} fill={C.muted}>Not issued</T>
      <line x1={10} y1={58} x2={220} y2={58} stroke={C.pri} />
      <T x={115} y={70} size={10}>Total supply</T>
      <line x1={10} y1={88} x2={310} y2={88} stroke={C.muted} />
      <T x={160} y={100} size={10}>Max supply</T>
    </Svg>
  );
}

function WalletTypes() {
  return (
    <Svg h={150} label="Custodial and self-custody wallets">
      <Box x={8} y={8} w={140} h={134} fill={C.warnSoft} stroke={C.warn} />
      <T x={78} y={26} weight={700}>Custodial</T>
      <T x={78} y={48} size={10}>Company holds keys</T>
      <T x={78} y={68} size={10} fill={C.muted}>+ password reset</T>
      <T x={78} y={86} size={10} fill={C.muted}>+ easy to use</T>
      <T x={78} y={104} size={10} fill={C.muted}>− trust the company</T>
      <T x={78} y={122} size={10} fill={C.muted}>− can freeze funds</T>
      <Box x={160} y={8} w={152} h={134} fill={C.accSoft} stroke={C.acc} />
      <T x={236} y={26} weight={700}>Self-custody</T>
      <Box x={170} y={40} w={64} h={92} fill="var(--surface)" />
      <Box x={240} y={40} w={64} h={92} fill="var(--surface)" />
      <T x={202} y={56} weight={700} size={10}>Hot</T>
      <T x={202} y={76} size={9} fill={C.muted}>online</T>
      <T x={202} y={92} size={9} fill={C.muted}>convenient</T>
      <T x={202} y={108} size={9} fill={C.muted}>more exposed</T>
      <T x={272} y={56} weight={700} size={10}>Cold</T>
      <T x={272} y={76} size={9} fill={C.muted}>offline</T>
      <T x={272} y={92} size={9} fill={C.muted}>safer</T>
      <T x={272} y={108} size={9} fill={C.muted}>less handy</T>
    </Svg>
  );
}

function Layers() {
  return (
    <Svg h={130} label="Layer 2 networks settle to Layer 1">
      {['Layer 2 A', 'Layer 2 B', 'Layer 2 C'].map((t, i) => (
        <g key={t}>
          <Box x={12 + i * 102} y={10} w={92} h={40} fill={C.accSoft} stroke={C.acc} />
          <T x={58 + i * 102} y={24} weight={700}>{t}</T>
          <T x={58 + i * 102} y={39} size={9} fill={C.muted}>fast, cheap</T>
          <Arrow x1={58 + i * 102} y1={52} x2={58 + i * 102} y2={78} />
        </g>
      ))}
      <T x={200} y={65} size={9} fill={C.muted} anchor="start">batches settle</T>
      <Box x={12} y={82} w={296} h={40} fill={C.priSoft} stroke={C.pri} />
      <T x={160} y={96} weight={700}>Layer 1 (base chain)</T>
      <T x={160} y={111} size={9} fill={C.muted}>security and final settlement</T>
    </Svg>
  );
}

const MAP: Record<DiagramId, () => ReactNode> = {
  'central-vs-decentral': CentralVsDecentral,
  chain: Chain,
  'tx-lifecycle': TxLifecycle,
  'key-pair': KeyPair,
  halving: Halving,
  'pow-vs-pos': PowVsPos,
  'stablecoin-types': StablecoinTypes,
  amm: Amm,
  'market-cycle': MarketCycle,
  'token-supply': TokenSupply,
  'wallet-types': WalletTypes,
  layers: Layers,
};

export function Diagram({ id, caption }: { id: DiagramId; caption?: string }) {
  const D = MAP[id];
  return (
    <figure className="card my-4 overflow-hidden p-3">
      <D />
      {caption && <figcaption className="mt-2 text-center text-xs text-muted">{caption}</figcaption>}
    </figure>
  );
}
