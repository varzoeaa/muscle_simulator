import { describe, expect, it } from 'vitest';
import { muscleById } from '../data/muscles';
import { motionById } from '../data/motions';
import { viewGeometries } from '../data/geometry';
import { movementById } from '../data/joints/joints';
import { sourceById } from '../data/sources/sources';
import { computeFrameTransforms, toWorld } from '../utils/geometry';
import { motionPose } from '../engines/animation/animationEngine';
import type { AttachmentGeometry, Pose } from '../types';

const LS = 'muscle-levator-scapulae';
const g = viewGeometries['posterior-girdle']!;
const att = (type: 'origin' | 'insertion') => g.attachments.find((a) => a.structureId === LS && a.type === type)!;
const world = (a: AttachmentGeometry, pose: Pose) => {
  const t = computeFrameTransforms(g.frames, pose);
  return a.points.map((p) => toWorld(p, t));
};
const centre = (pts: { x: number; y: number }[]) => ({ x: pts.reduce((s, p) => s + p.x, 0) / pts.length, y: pts.reduce((s, p) => s + p.y, 0) / pts.length });
const span = (pose: Pose) => {
  const o = centre(world(att('origin'), pose));
  const i = centre(world(att('insertion'), pose));
  return Math.hypot(o.x - i.x, o.y - i.y);
};

describe('Lapockaemelő izom – Biomechanika', () => {
  const m = muscleById(LS)!;
  const motions = m.motionIds.map((id) => motionById(id)!);

  it('két vállövi mozgás a mozgó lapockás hátulnézetben; a szerepek és a leírások az Anatómia oldal adatai', () => {
    expect(motions.map((x) => x.movementId)).toEqual(['scapular-elevation', 'scapular-downward-rotation']);
    motions.forEach((x) => {
      expect(x.muscleId).toBe(LS);
      expect(x.viewId).toBe('posterior-girdle');
      expect(movementById(x.movementId), x.id).toBeDefined();
      expect(x.roles).toEqual(m.roles.filter((r) => r.movementId === x.movementId));
      m.movementDetails!.find((d) => d.movementId === x.movementId)!.claims.forEach((c) => expect(x.claims, x.id).toContainEqual(c));
      x.claims.flatMap((c) => c.sourceIds).forEach((id) => expect(sourceById(id), id).toBeDefined());
    });
  });

  it('a nyaki eredés helyben marad, a lapockai tapadás a lapockával mozog', () => {
    expect(att('origin').points.every((p) => p.frame === 'world')).toBe(true);
    expect(att('insertion').points.every((p) => p.frame === 'scapula')).toBe(true);
  });

  it('koncentrikus működésnél az eredés és a tapadás közeledik, excentrikusnál távolodik', () => {
    motions.forEach((x) => {
      const start = motionPose(x, 0, 'concentric');
      const end = motionPose(x, 0.5, 'concentric');
      expect(span(end), x.id).toBeLessThan(span(start));
      expect(span(x.endPose), x.id).toBeLessThan(span(x.startPose) - 3);
    });
  });

  it('az emelésnél a tapadás felfelé mozdul; a lefelé rotációnál a felső szög felfelé, a lapocka visszafordul', () => {
    const up = motionById('ls-elevation')!;
    expect(centre(world(att('insertion'), up.endPose)).y).toBeLessThan(centre(world(att('insertion'), up.startPose)).y);
    const down = motionById('ls-downward-rotation')!;
    expect(down.endPose.scapularUpwardRotation!).toBeLessThan(down.startPose.scapularUpwardRotation!);
    expect(down.drawnMuscleIds).toContain(LS);
    // A csuklyásizom felső részét nem jelöljük lefelé rotálóként.
    expect(down.roles.filter((r) => r.role === 'agonist').flatMap((r) => r.structureIds)).not.toContain('muscle-trapezius-descending');
  });
});
