import { useMemo } from 'react';
import type { DisplayRoleType, ExerciseAnimation, Pose, ViewGeometry } from '../../types';
import { viewGeometries } from '../../data/geometry';
import { computeFrameTransforms, lerpPose, toWorld } from '../../utils/geometry';
import { AnatomyViewer, matchesStructure } from './AnatomyViewer';

type GirdleAnimation = Extract<ExerciseAnimation, { kind: 'girdle' }>;

export interface GirdleExerciseSceneProps {
  animation: GirdleAnimation;
  depth: number;
  roleMap: Record<string, DisplayRoleType>;
  activeIds: string[];
  showLabels: boolean;
  ariaLabel: string;
}

/** A nézet csak a felsorolt izmokkal (a csontok és a tájékozódási pontok változatlanok). */
export const withDrawnMuscles = (geometry: ViewGeometry, ids?: string[]): ViewGeometry =>
  ids ? { ...geometry, muscles: geometry.muscles.filter((m) => ids.some((id) => matchesStructure(m.structureId, id))) } : geometry;

/** A kéz helye (a hátulnézet alkarrendszerében az alkar vége) világkoordinátában. */
export function handPoint(geometry: ViewGeometry, pose: Pose) {
  const t = computeFrameTransforms(geometry.frames, pose);
  return toWorld({ frame: 'forearm', x: 0, y: 214 }, t);
}

/**
 * Vállöv-gyakorlat ábrája: a mozgó vállövű anatómiai nézet (a lapocka és a kulcscsont mozog),
 * a póz a gyakorlat „mélysége” szerint a két végpont között. A szerepek színezését és feliratait
 * az anatómiai nézet végzi; a mély izmok (pl. kis mellizom) szerepkörrel jelölve előtérbe kerülnek.
 * Hátulnézetben a kézisúlyzó (mindkét kézben), a fal vagy a csigás lehúzórúd is megjelenik.
 */
export function GirdleExerciseScene({ animation, depth, roleMap, activeIds, showLabels, ariaLabel }: GirdleExerciseSceneProps) {
  const geometry = useMemo(() => withDrawnMuscles(viewGeometries[animation.viewId]!, animation.drawnMuscleIds), [animation.viewId, animation.drawnMuscleIds]);
  const pose = lerpPose(animation.startPose, animation.endPose, depth);
  const extras = animation.viewId === 'posterior-girdle' && animation.implement ? <PosteriorImplement geometry={geometry} pose={pose} implement={animation.implement} showLabels={showLabels} /> : undefined;
  return (
    <AnatomyViewer
      geometry={geometry}
      pose={pose}
      mirrorPose={animation.unilateral ? animation.startPose : undefined}
      roleMap={roleMap}
      activeIds={activeIds}
      hideLabels={!showLabels}
      ariaLabel={ariaLabel}
      sceneExtras={extras}
      // Felülnézetben a kar messze oldalra (vagy előre) nyúlik: szélesebb kivágás, hogy végig látsszon.
      viewBoxOverride={animation.viewBox ?? (animation.viewId === 'superior-girdle' ? [-350, 40, 1300, 700] : undefined)}
    />
  );
}

/**
 * Hátulnézeti eszköz: kézisúlyzó mindkét kézben (semleges fogás, hátulról a tárcsa lapja látszik),
 * vagy a test előtti fal, amelyen az alkar csúszik. A tükrözött oldal a középvonalra (x = 300) tükrözve.
 */
function PosteriorImplement({ geometry, pose, implement, showLabels }: { geometry: ViewGeometry; pose: Pose; implement: 'dumbbell' | 'wall' | 'cable'; showLabels: boolean }) {
  const t = computeFrameTransforms(geometry.frames, pose);
  const hand = toWorld({ frame: 'forearm', x: 0, y: 214 }, t);
  const elbow = toWorld({ frame: 'forearm', x: 0, y: 0 }, t);
  const sides = [1, -1];
  const mx = (x: number, s: number) => (s === 1 ? x : 600 - x);
  if (implement === 'dumbbell') {
    return (
      <g data-testid="implement-dumbbell">
        {sides.map((s) => (
          <g key={s}>
            <circle cx={mx(hand.x, s)} cy={hand.y + 20} r={30} fill="var(--an-bench)" stroke="var(--an-body-stroke)" strokeWidth={2} />
            <circle cx={mx(hand.x, s)} cy={hand.y + 20} r={8} fill="var(--an-body-stroke)" />
          </g>
        ))}
        {showLabels && (
          <text x={hand.x + 40} y={hand.y + 28} className="an-label" style={{ fontSize: 20 }}>
            kézisúlyzó
          </text>
        )}
      </g>
    );
  }
  if (implement === 'cable') {
    // A rúd a test előtt van: hátulról a két kéz között, halványabban; a kábel a rúd közepétől a felső csigáig.
    return (
      <g data-testid="implement-cable">
        <line x1={300} y1={hand.y} x2={300} y2={-1200} stroke="var(--an-body-stroke)" strokeWidth={4} opacity={0.6} />
        <line x1={mx(hand.x, -1) - 40} y1={hand.y} x2={hand.x + 40} y2={hand.y} stroke="var(--an-bench)" strokeWidth={14} strokeLinecap="round" opacity={0.75} />
        {showLabels && (
          <text x={300} y={hand.y - 22} textAnchor="middle" className="an-label" style={{ fontSize: 20 }}>
            lehúzórúd (a test előtt)
          </text>
        )}
      </g>
    );
  }
  return (
    <g data-testid="implement-wall">
      <rect x={-400} y={-400} width={1400} height={1200} fill="var(--an-bench)" opacity={0.18} />
      {sides.map((s) => (
        <line key={s} x1={mx(elbow.x, s)} y1={elbow.y} x2={mx(hand.x, s)} y2={hand.y} stroke="var(--an-joint)" strokeWidth={30} strokeLinecap="round" opacity={0.28} />
      ))}
      {showLabels && (
        <text x={hand.x + 30} y={hand.y + 4} className="an-label" style={{ fontSize: 20 }}>
          alkar a falon
        </text>
      )}
    </g>
  );
}
