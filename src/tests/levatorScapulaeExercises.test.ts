import { describe, expect, it } from 'vitest';
import { exerciseById } from '../data/exercises';
import { muscleById, structureById } from '../data/muscles';
import { sourceById } from '../data/sources/sources';
import { viewGeometries } from '../data/geometry';
import { computeFrameTransforms, lerpPose, toWorld } from '../utils/geometry';
import type { Exercise, ExerciseAnimation, Pose } from '../types';

type Girdle = Extract<ExerciseAnimation, { kind: 'girdle' }>;
const LS = 'muscle-levator-scapulae';
const g = viewGeometries['posterior-girdle']!;
const ex = (id: string) => exerciseById(id)!;
const anim = (id: string) => ex(id).animation as Girdle;
const poseAt = (a: Girdle, depth: number): Pose => lerpPose(a.startPose, a.endPose, depth);
const point = (pose: Pose, frame: string, x: number, y: number) => toWorld({ frame, x, y }, computeFrameTransforms(g.frames, pose));
const depths = Array.from({ length: 11 }, (_, i) => i / 10);
const inside = (p: { x: number; y: number }, [x, y, w, h]: [number, number, number, number], margin = 0) =>
  p.x >= x + margin && p.x <= x + w - margin && p.y >= y + margin && p.y <= y + h - margin;
const allRoles = (e: Exercise) => Object.values(e.phaseRoles ?? {}).flat();
const lsSpan = (pose: Pose) => {
  const t = computeFrameTransforms(g.frames, pose);
  const c = (type: 'origin' | 'insertion') => {
    const pts = g.attachments.find((a) => a.structureId === LS && a.type === type)!.points.map((p) => toWorld(p, t));
    return { x: pts.reduce((s, p) => s + p.x, 0) / pts.length, y: pts.reduce((s, p) => s + p.y, 0) / pts.length };
  };
  const o = c('origin');
  const i = c('insertion');
  return Math.hypot(o.x - i.x, o.y - i.y);
};

describe('Lapockaemelő izom – gyakorlatok', () => {
  it('két gyakorlat: a közös vállvonogatás és a széles fogású csigás lehúzás; minden hivatkozás létezik', () => {
    expect(muscleById(LS)!.exerciseIds).toEqual(['dumbbell-shrug', 'wide-grip-pulldown']);
    ['dumbbell-shrug', 'wide-grip-pulldown'].forEach((id) => {
      const e = ex(id);
      expect(e.status).toBe('available');
      expect(e.muscleIds).toContain(LS);
      [...e.primaryMovers, ...e.secondaryMovers, ...e.stabilizers, ...allRoles(e).flatMap((r) => r.structureIds)].forEach((s) => expect(structureById(s), s).toBeDefined());
      [...e.sourceIds, ...allRoles(e).flatMap((r) => r.sourceIds), ...e.anatomyExplanation.flatMap((c) => c.sourceIds), ...e.coachingNotes.flatMap((c) => c.sourceIds)].forEach((s) =>
        expect(sourceById(s), s).toBeDefined()
      );
      expect(e.commonMistakes.length).toBeGreaterThanOrEqual(3);
    });
  });

  it('a közös vállvonogatás a lapockaemelő oldalán a lapockaemelőt, a csuklyásizom oldalán a felső részt emeli ki', () => {
    const shrug = ex('dumbbell-shrug');
    expect(shrug.focusIds).toEqual(['muscle-trapezius-descending']);
    expect(shrug.focusByMuscle?.[LS]).toEqual([LS]);
    expect(ex('wide-grip-pulldown').focusIds).toEqual([LS]);
  });

  it('a lapockaemelő csak lapockát mozgató sorban szerepel; a lehúzásban lefelé rotáló agonista, a felső csuklyásizom antagonista', () => {
    ['dumbbell-shrug', 'wide-grip-pulldown'].forEach((id) =>
      allRoles(ex(id)).forEach((r) => {
        if (r.structureIds.includes(LS)) expect(/^Lapocka/.test(r.joint), `${id}: ${r.joint}`).toBe(true);
      })
    );
    const con = ex('wide-grip-pulldown').phaseRoles!.concentric!;
    const ls = con.find((r) => r.structureIds.includes(LS))!;
    expect(ls.role).toBe('agonist');
    expect(ls.lengthChange).toBe('shortening');
    expect(ls.joint).toMatch(/lefelé rotáció/);
    expect(con.find((r) => r.structureIds.includes('muscle-trapezius-descending'))!.role).toBe('antagonist');
  });

  it('lehúzás: nincs EMG-állítás, a gyakorlat nem izolálja a lapockaemelőt', () => {
    const e = ex('wide-grip-pulldown');
    const text = e.anatomyExplanation.map((c) => c.text).join(' ');
    expect(text).not.toMatch(/EMG-aktivitás(a|t) (volt|adta)/);
    expect(text).toMatch(/nem izolálja/);
    expect(e.anatomyExplanation.every((c) => c.evidence !== 'documented-observation')).toBe(true);
  });

  it('lehúzás: a kéz és a tükrözött kéz végig a képben, az alkar közel függőleges, fent a lapocka felfelé rotált', () => {
    const a = anim('wide-grip-pulldown');
    expect(a.implement).toBe('cable');
    depths.forEach((d) => {
      const pose = poseAt(a, d);
      const elbow = point(pose, 'forearm', 0, 0);
      const hand = point(pose, 'forearm', 0, 214);
      expect(inside(hand, a.viewBox!, 10), `@${d}: ${hand.x.toFixed(0)},${hand.y.toFixed(0)}`).toBe(true);
      expect(inside({ x: 600 - hand.x, y: hand.y }, a.viewBox!, 10), `tükör @${d}`).toBe(true);
      expect(Math.abs(hand.x - elbow.x), `@${d}`).toBeLessThan(1);
      expect(hand.y).toBeLessThan(elbow.y);
    });
    // depth = 1: a célizom leghosszabb helyzete (kar fent, lapocka felfelé rotált).
    expect(a.endPose.scapularUpwardRotation!).toBeGreaterThan(a.startPose.scapularUpwardRotation!);
    expect(point(poseAt(a, 1), 'forearm', 0, 214).y).toBeLessThan(point(poseAt(a, 0), 'forearm', 0, 214).y - 100);
  });

  it('a lapockaemelő eredés–tapadás távolsága fent nagyobb (lehúzás: rövidül), vonogatásnál fent kisebb', () => {
    const p = anim('wide-grip-pulldown');
    expect(lsSpan(p.endPose)).toBeGreaterThan(lsSpan(p.startPose) + 3);
    const s = anim('dumbbell-shrug');
    // A vonogatásnál a súly lefelé húz: depth = 1 a leengedett helyzet, ahol az emelők a leghosszabbak.
    expect(lsSpan(s.endPose)).toBeGreaterThan(lsSpan(s.startPose));
  });
});
