import { describe, expect, it } from 'vitest';
import { muscleById } from '../data/muscles';
import { motionById } from '../data/motions';
import { viewGeometries } from '../data/geometry';
import { movementById } from '../data/joints/joints';
import { sourceById } from '../data/sources/sources';
import { computeFrameTransforms, toWorld } from '../utils/geometry';
import { motionPose } from '../engines/animation/animationEngine';
import type { AttachmentGeometry, MotionDefinition, Pose } from '../types';

const T = 'muscle-trapezius';
const DES = 'muscle-trapezius-descending';
const TRA = 'muscle-trapezius-transverse';
const ASC = 'muscle-trapezius-ascending';
const g = viewGeometries['posterior-girdle']!;
const att = (id: string, type: 'origin' | 'insertion') => g.attachments.find((a) => a.structureId === id && a.type === type)!;
const world = (a: AttachmentGeometry, pose: Pose) => {
  const t = computeFrameTransforms(g.frames, pose);
  return a.points.map((p) => toWorld(p, t));
};
const centre = (pts: { x: number; y: number }[]) => ({ x: pts.reduce((s, p) => s + p.x, 0) / pts.length, y: pts.reduce((s, p) => s + p.y, 0) / pts.length });
const span = (id: string, pose: Pose) => {
  const o = centre(world(att(id, 'origin'), pose));
  const i = centre(world(att(id, 'insertion'), pose));
  return Math.hypot(o.x - i.x, o.y - i.y);
};

describe('Csuklyásizom – Biomechanika', () => {
  const m = muscleById(T)!;
  const motions = m.motionIds.map((id) => motionById(id)!);

  it('négy vállövi mozgás, a mozgó lapockás hátulnézetben; a szerepek és a leírások az Anatómia oldal adatai', () => {
    expect(motions.map((x) => x.movementId)).toEqual(['scapular-elevation', 'scapular-retraction', 'scapular-depression', 'scapular-upward-rotation']);
    motions.forEach((x) => {
      expect(x.muscleId).toBe(T);
      expect(x.viewId).toBe('posterior-girdle');
      expect(movementById(x.movementId), x.id).toBeDefined();
      expect(x.roles).toEqual(m.roles.filter((r) => r.movementId === x.movementId));
      const detail = m.movementDetails!.find((d) => d.movementId === x.movementId)!;
      detail.claims.forEach((c) => expect(x.claims, x.id).toContainEqual(c));
      x.claims.flatMap((c) => c.sourceIds).forEach((id) => expect(sourceById(id), id).toBeDefined());
      (x.targetIds ?? []).forEach((id) => expect(m.regions.map((r) => r.id), id).toContain(id));
    });
  });

  it('a célrész és a lejátszható működési típusok mozgásonként külön vannak megadva', () => {
    expect(motionById('trap-elevation')!.targetIds).toEqual([DES]);
    expect(motionById('trap-retraction')!.targetIds).toEqual([TRA]);
    expect(motionById('trap-depression')!.targetIds).toEqual([ASC]);
    const up = motionById('trap-upward-rotation')!;
    expect(up.targetIds).toEqual([DES, ASC]);
    expect(up.contractionTypes).toEqual(['concentric', 'eccentric']);
    expect(up.defaultRoleMode ?? 'selected').toBe('selected');
    // A középső részhez nem rendelünk működési típust: a szöveg ezt ki is mondja.
    expect(up.contraction.concentric.detail).toMatch(/középső részhez nem rendelünk/);
  });

  it('a koncentrikus mozgásban a célrész eredése és tapadása közeledik', () => {
    const cases: [MotionDefinition, string][] = [
      [motionById('trap-elevation')!, DES],
      [motionById('trap-retraction')!, TRA],
      [motionById('trap-depression')!, ASC],
      [motionById('trap-upward-rotation')!, DES]
    ];
    cases.forEach(([x, part]) => expect(span(part, x.endPose), x.id).toBeLessThan(span(part, x.startPose) - 2));
  });

  it('a mozgások iránya: emelés felfelé, retrakció a gerinc felé, süllyesztés lefelé, rotációnál az alsó szög oldalra', () => {
    const clav = (pose: Pose) => centre(world(att(DES, 'insertion'), pose));
    const el = motionById('trap-elevation')!;
    expect(clav(el.endPose).y).toBeLessThan(clav(el.startPose).y - 10);
    const de = motionById('trap-depression')!;
    expect(clav(de.endPose).y).toBeGreaterThan(clav(de.startPose).y + 10);
    const re = motionById('trap-retraction')!;
    const acr = (pose: Pose) => centre(world(att(TRA, 'insertion'), pose));
    // A tükrözött hátulnézetben a vizsgált oldal gerinc felé eső iránya a kisebb x (középvonal: x = 300).
    expect(acr(re.endPose).x).toBeLessThan(acr(re.startPose).x - 10);
    const up = motionById('trap-upward-rotation')!;
    const angle = (pose: Pose) => world(att('muscle-serratus-anterior-inferior', 'insertion'), pose).at(-1)!;
    expect(angle(up.endPose).x).toBeGreaterThan(angle(up.startPose).x);
  });

  it('a tapadási jelölők a saját csontjukkal mozognak, az eredések a törzshöz kötöttek (célzott teszt)', () => {
    expect(att(DES, 'insertion').points.every((p) => p.frame === 'clavicle')).toBe(true);
    expect(att(TRA, 'insertion').points.every((p) => p.frame === 'scapula')).toBe(true);
    expect(att(ASC, 'insertion').points.every((p) => p.frame === 'scapula')).toBe(true);
    [DES, TRA, ASC].forEach((id) => expect(att(id, 'origin').points.every((p) => p.frame === 'world'), id).toBe(true));
    const clavBone = g.bones.find((b) => b.structureId === 'bone-clavicle')!;
    const scapBones = g.bones.filter((b) => b.structureId === 'bone-scapula');
    expect(clavBone.frame).toBe('clavicle');
    scapBones.forEach((b) => expect(b.frame).toBe('scapula'));
    // Mozgás közben az eredések helyben maradnak, a tapadások elmozdulnak.
    const pose0: Pose = { clavicleElevation: 0, scapularUpwardRotation: 0, girdleRetraction: 0 };
    const pose1: Pose = { clavicleElevation: 10, scapularUpwardRotation: 8, girdleRetraction: 8 };
    [DES, TRA, ASC].forEach((id) => {
      expect(world(att(id, 'origin'), pose1), id).toEqual(world(att(id, 'origin'), pose0));
      expect(world(att(id, 'insertion'), pose1), id).not.toEqual(world(att(id, 'insertion'), pose0));
    });
    // Az izomrégiók kontúrjának tapadási vége is a csonttal mozog (nem válik el a jelölőtől).
    const shape = g.muscles.find((s) => s.structureId === DES)!;
    expect(shape.outline.some((p) => p.frame === 'clavicle')).toBe(true);
    const asc = g.muscles.find((s) => s.structureId === ASC)!;
    expect(asc.outline.some((p) => p.frame === 'scapula')).toBe(true);
  });

  it('karemeléskor az alkar teljes pályája belefér a fő nézetbe, a közelkép ugyanazt a pózt mutatja', () => {
    const motion = motionById('trap-upward-rotation')!;
    const [left, top, width, height] = motion.viewBox!;
    for (let step = 0; step <= 20; step++) {
      const pose = motionPose(motion, step / 20, 'concentric');
      const transforms = computeFrameTransforms(g.frames, pose);
      for (const x of [-20, 19]) {
        const wrist = toWorld({ frame: 'forearm', x, y: 198 }, transforms);
        expect(wrist.x).toBeGreaterThan(left);
        expect(wrist.x).toBeLessThan(left + width);
        expect(wrist.y).toBeGreaterThan(top);
        expect(wrist.y).toBeLessThan(top + height);
      }
      expect(motion.extraViews?.[0]?.mapPose(pose)).toEqual(pose);
    }
  });

  it('a meglévő fűrészizom-animáció ugyanebben a nézetben változatlan alaphelyzetű marad', () => {
    const rest = computeFrameTransforms(g.frames, {});
    const p = toWorld({ frame: 'scapula', x: 400, y: 200 }, rest);
    expect(p.x).toBeCloseTo(400, 6);
    expect(p.y).toBeCloseTo(200, 6);
  });
});

describe('Csuklyásizom – Anatómia → Biomechanika linkek', () => {
  it('az Anatómia oldal minden részletezett mozgásához létező animáció tartozik', () => {
    const m = muscleById(T)!;
    const motions = m.motionIds.map((id) => motionById(id)!);
    m.movementDetails!.forEach((d) => {
      const target = motions.find((x) => x.movementId === d.movementId || x.relatedMovementIds?.includes(d.movementId));
      expect(target, d.movementId).toBeDefined();
    });
    expect(motionById('trap-elevation')!.relatedMovementIds).toContain('clavicular-elevation');
  });

  it('a felfelé rotációnál csak a csuklyásizom kontúrja rajzolódik ki (nincs torzult, nem létező izomfolt)', () => {
    expect(motionById('trap-upward-rotation')!.drawnMuscleIds).toEqual([T]);
    const drawn = g.muscles.filter((m) => m.structureId === T || m.structureId.startsWith(`${T}-`));
    expect(drawn.length).toBeGreaterThan(0);
    // A kisebb szögű mozgások a teljes hátulnézetet mutatják.
    for (const id of ['trap-elevation', 'trap-retraction', 'trap-depression']) expect(motionById(id)!.drawnMuscleIds).toBeUndefined();
  });
});
