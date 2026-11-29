/**
 * Sematikus oldalnézeti vázlat a vállöv-gyakorlatokhoz (izomszínezés nélkül): a test helyzete, a
 * támasz (pad), a felkar, az alkar, a lapocka elmozdulása és az eszköz. A szögek és a pályák
 * szemléltető közelítések, nem mért értékek (lásd: MODEL_LIMITATIONS.md).
 */
export type SideSketchPreset = 'chest-supported-row' | 'prone-y-raise';

type Pt = { x: number; y: number };
const add = (a: Pt, b: Pt, k = 1): Pt => ({ x: a.x + b.x * k, y: a.y + b.y * k });
const deg = Math.PI / 180;
/** Irány a függőlegesen lefelé mutató iránytól `a` fokkal elforgatva (+: az óramutatóval ellentétesen, a kép jobb oldala felé). */
const dirFromDown = (a: number): Pt => ({ x: Math.sin(a * deg), y: Math.cos(a * deg) });

export const UPPER_ARM = 105;
export const FOREARM = 95;

/** Evezés: ferde pad (kb. 30°), a mellkas a padon, a fej a pad felső vége fölött. */
const ROW = {
  padLow: { x: 360, y: 250 },
  padHigh: { x: 130, y: 118 },
  floor: 372
};
const rowU = (() => {
  const dx = ROW.padHigh.x - ROW.padLow.x;
  const dy = ROW.padHigh.y - ROW.padLow.y;
  const l = Math.hypot(dx, dy);
  return { x: dx / l, y: dy / l };
})();
/** A pad felszínére merőleges, a hát felé mutató egységvektor. */
const rowN = { x: -rowU.y, y: rowU.x };

export interface SketchPose {
  shoulder: Pt;
  elbow: Pt;
  hand: Pt;
  /** A lapocka jelölőjének helye (a vállízület fölött, a hát felszínén). */
  scapula: Pt;
}

/**
 * Evezés mellkastámasszal. `depth` = 1: alsó helyzet (lógó kar, a lapocka előrecsúszva);
 * `depth` = 0: felső helyzet (a lapocka hátrahúzva, a felkar hátravíve, a könyök hajlítva).
 * Az alkar végig közel függőleges (a súlyzó a könyök alatt lóg).
 */
export function rowPose(depth: number): SketchPose {
  const up = 1 - depth;
  const base = add(ROW.padLow, { x: ROW.padHigh.x - ROW.padLow.x, y: ROW.padHigh.y - ROW.padLow.y }, 0.9);
  const retraction = 14 * up;
  const shoulder = add(base, rowN, 22 + retraction);
  // A felkar a függőlegestől a csípő felé (jobbra) fordul: 0° → 78°.
  const elbow = add(shoulder, dirFromDown(78 * up), UPPER_ARM);
  const hand = add(elbow, { x: 0, y: 1 }, FOREARM);
  const scapula = add(shoulder, rowN, 34);
  return { shoulder, elbow, hand, scapula };
}

/** Hason fekvő Y-emelés: vízszintes pad, a vállak a pad szélén; a nyújtott kar a fej fölött emelkedik. */
const Y = { padTop: 200, padLeft: 60, padRight: 470, floor: 380, shoulderX: 176 };

/**
 * `depth` = 1: a kar lazán, ferdén lefelé lóg a pad mellett (30° a függőlegestől a fej felé);
 * `depth` = 0: a kar a fej fölött, a pad síkja fölé emelve (100°). A könyök nyújtott.
 */
export function yRaisePose(depth: number): SketchPose {
  const up = 1 - depth;
  const shoulder = { x: Y.shoulderX, y: Y.padTop - 28 - 8 * up };
  const d = dirFromDown(-(30 + 70 * up));
  const elbow = add(shoulder, d, UPPER_ARM);
  const hand = add(elbow, d, FOREARM);
  const scapula = { x: shoulder.x + 14, y: shoulder.y - 30 };
  return { shoulder, elbow, hand, scapula };
}

export const sketchPose = (preset: SideSketchPreset, depth: number) => (preset === 'chest-supported-row' ? rowPose(depth) : yRaisePose(depth));

const VIEWBOX: Record<SideSketchPreset, [number, number, number, number]> = {
  'chest-supported-row': [40, 20, 470, 370],
  'prone-y-raise': [-90, 40, 580, 360]
};
export const sketchViewBox = (preset: SideSketchPreset) => VIEWBOX[preset];

const body = { fill: 'var(--an-body)', stroke: 'var(--an-body-stroke)' };

export function GirdleSideSketch({ preset, depth, showLabels, ariaLabel }: { preset: SideSketchPreset; depth: number; showLabels: boolean; ariaLabel: string }) {
  const p = sketchPose(preset, depth);
  const path = Array.from({ length: 21 }, (_, i) => sketchPose(preset, i / 20).hand);
  const [vx, vy, vw, vh] = VIEWBOX[preset];
  return (
    <svg viewBox={`${vx} ${vy} ${vw} ${vh}`} className="h-full w-full" role="img" aria-label={ariaLabel}>
      {preset === 'chest-supported-row' ? <RowBackground showLabels={showLabels} /> : <YBackground showLabels={showLabels} />}
      <polyline points={path.map((q) => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(' ')} fill="none" stroke="var(--an-joint)" strokeDasharray="5 4" strokeWidth={1.5} opacity={0.8} />
      {/* Lapocka (sematikus jelölő a hát felszínén) */}
      <ellipse cx={p.scapula.x} cy={p.scapula.y} rx={17} ry={9} transform={preset === 'chest-supported-row' ? `rotate(${Math.atan2(rowU.y, rowU.x) / deg} ${p.scapula.x} ${p.scapula.y})` : undefined} fill="var(--an-bone)" stroke="var(--an-body-stroke)" data-testid="sketch-scapula" />
      {/* Kar */}
      <line x1={p.shoulder.x} y1={p.shoulder.y} x2={p.elbow.x} y2={p.elbow.y} stroke="var(--an-limb)" strokeWidth={20} strokeLinecap="round" />
      <line x1={p.elbow.x} y1={p.elbow.y} x2={p.hand.x} y2={p.hand.y} stroke="var(--an-limb)" strokeWidth={16} strokeLinecap="round" />
      {[p.shoulder, p.elbow].map((j, i) => (
        <circle key={i} cx={j.x} cy={j.y} r={5} fill="none" stroke="var(--an-joint)" strokeDasharray="2 1.5" />
      ))}
      {preset === 'chest-supported-row' && (
        <g data-testid="sketch-dumbbell">
          <rect x={p.hand.x - 24} y={p.hand.y - 3} width={48} height={7} rx={2} fill="var(--an-body-stroke)" />
          <rect x={p.hand.x - 30} y={p.hand.y - 15} width={10} height={31} rx={3} fill="var(--an-bench)" stroke="var(--an-body-stroke)" />
          <rect x={p.hand.x + 20} y={p.hand.y - 15} width={10} height={31} rx={3} fill="var(--an-bench)" stroke="var(--an-body-stroke)" />
          <line x1={p.hand.x} y1={p.hand.y + 20} x2={p.hand.x} y2={p.hand.y + 44} stroke="var(--an-antagonist)" strokeWidth={2} markerEnd="url(#sk-arrow)" />
        </g>
      )}
      <defs>
        <marker id="sk-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--an-antagonist)" />
        </marker>
      </defs>
      {showLabels && (
        <g className="an-label" style={{ fontSize: 12 }}>
          <text x={p.scapula.x + 22} y={p.scapula.y - 10}>lapocka</text>
          <text x={p.elbow.x + 12} y={p.elbow.y + 4}>könyök</text>
          {preset === 'chest-supported-row' && <text x={p.hand.x + 36} y={p.hand.y + 40}>a súly lefelé húz</text>}
        </g>
      )}
    </svg>
  );
}

function RowBackground({ showLabels }: { showLabels: boolean }) {
  const { padLow: a, padHigh: b, floor } = ROW;
  const t = 16;
  const pad = [a, b, add(b, rowN, -t), add(a, rowN, -t)];
  const hip = add(a, rowU, -26);
  const head = add(add(b, rowU, 38), rowN, 30);
  // A törzs kapszulaként a pad felszínén; a vállízület a felső végénél, a hát felé eső felén.
  const t0 = add(hip, rowN, 24);
  const t1 = add(add(b, rowU, -6), rowN, 24);
  return (
    <g>
      <line x1={0} y1={floor} x2={600} y2={floor} stroke="var(--ml-border)" strokeWidth={2} />
      <line x1={a.x - 10} y1={a.y + 10} x2={a.x - 10} y2={floor} stroke="var(--an-body-stroke)" strokeWidth={6} />
      <line x1={(a.x + b.x) / 2} y1={(a.y + b.y) / 2 + 10} x2={(a.x + b.x) / 2 + 20} y2={floor} stroke="var(--an-body-stroke)" strokeWidth={6} />
      <polygon points={pad.map((q) => `${q.x},${q.y}`).join(' ')} fill="var(--an-bench)" stroke="var(--an-body-stroke)" data-testid="sketch-support" />
      <line x1={t0.x} y1={t0.y} x2={t1.x} y2={t1.y} stroke="var(--an-body-stroke)" strokeWidth={46} strokeLinecap="round" />
      <line x1={t0.x} y1={t0.y} x2={t1.x} y2={t1.y} stroke="var(--an-body)" strokeWidth={44} strokeLinecap="round" />
      <line x1={hip.x} y1={hip.y + 30} x2={hip.x + 70} y2={floor - 4} stroke="var(--an-body)" strokeWidth={34} strokeLinecap="round" />
      <circle cx={head.x} cy={head.y} r={23} {...body} />
      {showLabels && (
        <text x={a.x - 70} y={a.y + 44} className="an-label" style={{ fontSize: 12 }}>
          mellkastámasz (ferde pad, kb. 30°)
        </text>
      )}
    </g>
  );
}

function YBackground({ showLabels }: { showLabels: boolean }) {
  const { padTop, padLeft, padRight, floor, shoulderX } = Y;
  return (
    <g>
      <line x1={-200} y1={floor} x2={700} y2={floor} stroke="var(--ml-border)" strokeWidth={2} />
      <rect x={padLeft} y={padTop} width={padRight - padLeft} height={16} rx={4} fill="var(--an-bench)" stroke="var(--an-body-stroke)" data-testid="sketch-support" />
      {[padLeft + 30, padRight - 30].map((x) => (
        <line key={x} x1={x} y1={padTop + 16} x2={x} y2={floor} stroke="var(--an-body-stroke)" strokeWidth={6} />
      ))}
      <rect x={shoulderX - 20} y={padTop - 56} width={padRight - shoulderX + 10} height={56} rx={24} {...body} />
      <circle cx={shoulderX - 48} cy={padTop - 26} r={23} {...body} />
      {showLabels && (
        <text x={padLeft + 150} y={padTop + 44} className="an-label" style={{ fontSize: 12 }}>
          pad – hason fekvés
        </text>
      )}
    </g>
  );
}
