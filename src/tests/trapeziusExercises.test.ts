import { describe, expect, it } from 'vitest';
import { exerciseById } from '../data/exercises';
import { muscleById, structureById } from '../data/muscles';
import { sourceById } from '../data/sources/sources';
import { viewGeometries } from '../data/geometry';
import { cycleDepth } from '../engines/animation/animationEngine';
import { computeFrameTransforms, lerpPose, toWorld } from '../utils/geometry';
import { withDrawnMuscles } from '../components/anatomy/GirdleExerciseScene';
import { sketchPose, sketchViewBox, type SideSketchPreset } from '../components/anatomy/GirdleSideSketch';
import type { Exercise, ExerciseAnimation, Pose } from '../types';

type Girdle = Extract<ExerciseAnimation, { kind: 'girdle' }>;
const IDS = ['dumbbell-shrug', 'chest-supported-row', 'prone-y-raise', 'wall-slide'];
const ex = (id: string) => exerciseById(id)!;
const anim = (id: string) => ex(id).animation as Girdle;
const g = viewGeometries['posterior-girdle']!;
const poseAt = (a: Girdle, depth: number): Pose => lerpPose(a.startPose, a.endPose, depth);
const frameAngle = (pose: Pose, frame: string) => {
  const m = computeFrameTransforms(g.frames, pose)[frame]!;
  return (Math.atan2(m[1], m[0]) * 180) / Math.PI;
};
const point = (pose: Pose, frame: string, x: number, y: number) => toWorld({ frame, x, y }, computeFrameTransforms(g.frames, pose));
const depths = Array.from({ length: 11 }, (_, i) => i / 10);
const inside = (p: { x: number; y: number }, [x, y, w, h]: [number, number, number, number], margin = 0) =>
  p.x >= x + margin && p.x <= x + w - margin && p.y >= y + margin && p.y <= y + h - margin;
const allRoles = (e: Exercise) => Object.values(e.phaseRoles ?? {}).flat();

describe('Csuklyásizom – gyakorlatok (adat és integráció)', () => {
  it('a négy gyakorlat a csuklyásizom adatlapjáról elérhető, és minden hivatkozás létezik', () => {
    expect(muscleById('muscle-trapezius')!.exerciseIds).toEqual(IDS);
    IDS.forEach((id) => {
      const e = ex(id);
      expect(e.status).toBe('available');
      expect(e.name.hu && e.name.en).toBeTruthy();
      expect(e.focusIds!.length).toBeGreaterThan(0);
      e.focusIds!.forEach((f) => expect(f.startsWith('muscle-trapezius-'), f).toBe(true));
      [...e.primaryMovers, ...e.secondaryMovers, ...e.stabilizers, ...allRoles(e).flatMap((r) => r.structureIds)].forEach((s) => expect(structureById(s), s).toBeDefined());
      [...e.sourceIds, ...allRoles(e).flatMap((r) => r.sourceIds), ...e.anatomyExplanation.flatMap((c) => c.sourceIds), ...e.coachingNotes.flatMap((c) => c.sourceIds)].forEach((s) =>
        expect(sourceById(s), s).toBeDefined()
      );
      expect(e.commonMistakes.length).toBeGreaterThanOrEqual(3);
    });
    expect(sourceById('hardwick-2006')!.verification).toBe('verified-online');
  });

  it('a tárgyalt részek: felső – vonogatás, középső – evezés, alsó – Y-emelés, felső és alsó – fali csúsztatás', () => {
    expect(ex('dumbbell-shrug').focusIds).toEqual(['muscle-trapezius-descending']);
    expect(ex('chest-supported-row').focusIds).toEqual(['muscle-trapezius-transverse']);
    expect(ex('prone-y-raise').focusIds).toEqual(['muscle-trapezius-ascending']);
    expect(ex('wall-slide').focusIds).toEqual(['muscle-trapezius-descending', 'muscle-trapezius-ascending']);
  });

  it('a csuklyásizom csak a lapockát/vállövet mozgató sorokban szerepel, a kar és a könyök izmai külön sorban', () => {
    IDS.forEach((id) =>
      allRoles(ex(id)).forEach((r) => {
        if (r.structureIds.some((s) => s.startsWith('muscle-trapezius'))) expect(/^(Lapocka|Vállöv)/.test(r.joint), `${id}: ${r.joint}`).toBe(true);
        if (r.structureIds.some((s) => ['muscle-biceps-brachii', 'muscle-brachialis', 'muscle-deltoid', 'muscle-deltoid-posterior'].includes(s)))
          expect(/^(Vállízület|Könyök)/.test(r.joint), `${id}: ${r.joint}`).toBe(true);
      })
    );
    // Evezés: a lapocka retrakciója, a vállízület feszítése és a könyök hajlítása külön sor.
    const row = ex('chest-supported-row').phaseRoles!.concentric!;
    expect(row.some((r) => r.joint.startsWith('Lapocka – retrakció'))).toBe(true);
    expect(row.some((r) => r.joint.startsWith('Vállízület – feszítés'))).toBe(true);
    expect(row.some((r) => r.joint.startsWith('Könyök – hajlítás'))).toBe(true);
  });

  it('a szakaszok lefedik az ismétlést: emelés/húzás az alsó helyzetből, megtartás fent, visszaengedés', () => {
    IDS.forEach((id) => {
      const ph = ex(id).phases;
      expect(ph.map((p) => p.type)).toEqual(['concentric', 'isometric', 'eccentric']);
      expect(ph[0]!.from).toBe(0);
      expect(ph[2]!.to).toBe(1);
      ph.slice(1).forEach((p, i) => expect(p.from).toBe(ph[i]!.to));
      expect(cycleDepth(ph, 0)).toBeCloseTo(1); // alsó helyzet
      expect(cycleDepth(ph, (ph[1]!.from + ph[1]!.to) / 2)).toBe(0); // megtartás fent
      expect(cycleDepth(ph, 0.999)).toBeGreaterThan(0.95); // vissza az alsó helyzetbe
    });
  });

  it('az EMG-állítások megfigyelésként, a mért gyakorlathoz kötve szerepelnek, és nem állítanak izolálást', () => {
    IDS.forEach((id) =>
      ex(id).anatomyExplanation.forEach((c) => {
        if (c.sourceIds.some((s) => s === 'ekstrom-2003' || s === 'hardwick-2006') && c.evidence !== 'educational-model') expect(c.evidence).toBe('documented-observation');
        expect(/izolál(?!ja az alsó)/.test(c.text) && !/nem izolál/.test(c.text), c.text).toBe(false);
      })
    );
    expect(ex('prone-y-raise').anatomyExplanation.some((c) => /nem izolálja/.test(c.text))).toBe(true);
    expect(ex('dumbbell-shrug').anatomyExplanation.some((c) => c.sourceIds.includes('ekstrom-2003') && /egykaros/.test(c.text))).toBe(true);
  });
});

describe('Csuklyásizom – gyakorlatanimációk (végpontok és kivágás)', () => {
  it('a kéz (és a tükrözött kéz) a teljes ismétlés alatt a fő kivágásban marad', () => {
    IDS.forEach((id) => {
      const a = anim(id);
      depths.forEach((d) => {
        const hand = point(poseAt(a, d), 'forearm', 0, 214);
        expect(inside(hand, a.viewBox!, 10), `${id} @${d}: ${hand.x.toFixed(0)},${hand.y.toFixed(0)}`).toBe(true);
        expect(inside({ x: 600 - hand.x, y: hand.y }, a.viewBox!, 10), `${id} tükör @${d}`).toBe(true);
      });
    });
    // A vállvonogatásnál a súlyzó (a kéz alatt) is a képben van.
    const s = anim('dumbbell-shrug');
    depths.forEach((d) => expect(inside({ ...point(poseAt(s, d), 'forearm', 0, 214), y: point(poseAt(s, d), 'forearm', 0, 214).y + 50 }, s.viewBox!)).toBe(true));
  });

  it('vállvonogatás: a kulcscsont fent emelkedett, a kar végig függőlegesen lóg', () => {
    const a = anim('dumbbell-shrug');
    expect(a.startPose.clavicleElevation!).toBeGreaterThan(a.endPose.clavicleElevation!);
    const angles = depths.map((d) => frameAngle(poseAt(a, d), 'humerus'));
    angles.forEach((x) => expect(x).toBeCloseTo(angles[0]!, 6));
    const top = point(poseAt(a, 0), 'clavicle', 440, 100).y;
    const bottom = point(poseAt(a, 1), 'clavicle', 440, 100).y;
    expect(top).toBeLessThan(bottom - 20);
  });

  it('evezés: fent a középső rész tapadása a gerinchez közelebb van (retrakció)', () => {
    const a = anim('chest-supported-row');
    const ins = g.attachments.find((x) => x.structureId === 'muscle-trapezius-transverse' && x.type === 'insertion')!;
    const meanX = (pose: Pose) => ins.points.map((p) => toWorld(p, computeFrameTransforms(g.frames, pose)).x).reduce((s, x) => s + x, 0) / ins.points.length;
    expect(meanX(poseAt(a, 0))).toBeLessThan(meanX(poseAt(a, 1)) - 15);
  });

  it('Y-emelés: felemelve a kar teljes hosszában, lógva rövidülve látszik; a lapocka fent jobban rotált', () => {
    const a = anim('prone-y-raise');
    const len = (pose: Pose) => {
      const sh = point(pose, 'humerus', 0, 0);
      const hand = point(pose, 'forearm', 0, 214);
      return Math.hypot(hand.x - sh.x, hand.y - sh.y);
    };
    expect(len(poseAt(a, 0))).toBeGreaterThan(len(poseAt(a, 1)) * 1.6);
    expect(a.startPose.scapularUpwardRotation!).toBeGreaterThan(a.endPose.scapularUpwardRotation!);
  });

  it('fali csúsztatás: az alkar végig függőleges, fent a felkar és a lapocka is magasabbra fordul', () => {
    const a = anim('wall-slide');
    depths.forEach((d) => {
      const pose = poseAt(a, d);
      const elbow = point(pose, 'forearm', 0, 0);
      const hand = point(pose, 'forearm', 0, 214);
      expect(Math.abs(hand.x - elbow.x), `@${d}`).toBeLessThan(1);
      expect(hand.y).toBeLessThan(elbow.y);
    });
    expect(point(poseAt(a, 0), 'forearm', 0, 214).y).toBeLessThan(point(poseAt(a, 1), 'forearm', 0, 214).y - 60);
    expect(a.startPose.scapularUpwardRotation!).toBe(24);
  });

  it('fali csúsztatás alapnézet: az elülső fűrészizom mély rétegben, a csuklyásizom alatt rajzolódik', () => {
    const a = anim('wall-slide');
    const drawn = withDrawnMuscles(g, a.drawnMuscleIds);
    const sa = drawn.muscles.filter((m) => m.structureId.startsWith('muscle-serratus-anterior'));
    const tr = drawn.muscles.filter((m) => m.structureId.startsWith('muscle-trapezius'));
    expect(sa.length).toBeGreaterThan(0);
    expect(tr.length).toBe(3);
    sa.forEach((m) => expect(m.layer).toBe('deep-muscles'));
    expect(Math.max(...sa.map((m) => m.z))).toBeLessThan(Math.min(...tr.map((m) => m.z)));
    expect(ex('wall-slide').focusIds).not.toContain('muscle-serratus-anterior');
    // Nagy szögű mozgásnál csak a felsorolt izmok rajzolódnak ki (nincs torzult izomfolt).
    expect(drawn.muscles.every((m) => /^muscle-(trapezius|serratus-anterior)/.test(m.structureId))).toBe(true);
  });

  it('az oldalnézeti vázlatok: a kéz a képben és a padló fölött marad; evezésnél az alkar függőleges, a könyök fent magasabban van', () => {
    (['chest-supported-row', 'prone-y-raise'] as SideSketchPreset[]).forEach((preset) => {
      const vb = sketchViewBox(preset);
      depths.forEach((d) => {
        const p = sketchPose(preset, d);
        expect(inside(p.hand, vb, 5), `${preset} @${d}`).toBe(true);
        expect(inside(p.elbow, vb, 5)).toBe(true);
      });
    });
    const top = sketchPose('chest-supported-row', 0);
    const bottom = sketchPose('chest-supported-row', 1);
    expect(Math.abs(top.hand.x - top.elbow.x)).toBeLessThan(0.01);
    expect(top.elbow.y).toBeLessThan(bottom.elbow.y - 60);
    // Retrakció: fent a vállízület a hát felé (felfelé–jobbra) mozdul.
    expect(top.shoulder.y).toBeLessThan(bottom.shoulder.y);
    const yTop = sketchPose('prone-y-raise', 0);
    const yBottom = sketchPose('prone-y-raise', 1);
    expect(yTop.hand.y).toBeLessThan(yBottom.hand.y - 150);
  });
});
