import { describe, expect, it } from 'vitest';
import { muscleById, muscleBySlug, structureById } from '../data/muscles';
import { viewGeometries } from '../data/geometry';
import { nerveById } from '../data/nerves/nerves';
import { sourceById } from '../data/sources/sources';
import { movementById } from '../data/joints/joints';

describe('Lapockaemelő izom – anatómiai adatlap', () => {
  const m = muscleById('muscle-levator-scapulae')!;

  it('elérhető a meglévő azonosítóval, a „lapockaemelo-izom” útvonalon, hátulnézettel; két mozgásanimációval és két gyakorlattal', () => {
    expect(m.status).toBe('available');
    expect(muscleBySlug('lapockaemelo-izom')?.id).toBe('muscle-levator-scapulae');
    expect(m.defaultViewId).toBe('posterior');
    expect(m.atlasViewIds).toEqual(['posterior']);
    expect(m.motionIds).toEqual(['ls-elevation', 'ls-downward-rotation']);
    expect(m.exerciseIds).toEqual(['dumbbell-shrug', 'wide-grip-pulldown']);
  });

  it('eredése a C1–C4 harántnyúlványokon, tapadása a lapocka belső szélén (felső szög – tövis töve) van', () => {
    expect(m.origin.flatMap((a) => a.structureIds)).toEqual(['bone-cervical-transverse-processes']);
    expect(m.insertion.flatMap((a) => a.structureIds)).toEqual(['bone-scapula-medial-border', 'bone-scapula-superior-angle']);
    [...m.origin, ...m.insertion].forEach((a) => a.structureIds.forEach((id) => expect(structureById(id), id).toBeDefined()));
    expect(m.insertion[0]!.description.hu).toMatch(/felső szög/);
    expect(m.origin[0]!.description.hu).toMatch(/C3 és C4/);
  });

  it('a beidegzés a lapocka háti ideg és a C3–C4 nyaki idegek; mindkét forrás szerepel', () => {
    expect(m.nerveIds).toEqual(['nerve-dorsal-scapular', 'nerve-cervical-c3-c4']);
    m.nerveIds.forEach((id) => expect(nerveById(id), id).toBeDefined());
    const sources = m.innervation.flatMap((c) => c.sourceIds);
    expect(sources).toContain('grays-1918');
    expect(sources).toContain('statpearls-levator-scapulae');
  });

  it('minden állítás forrása létezik és az izom forráslistáján szerepel; a szerepek feloldhatók', () => {
    const claims = [
      ...m.innervation,
      ...m.functions,
      ...m.stabilization,
      ...m.notes,
      ...(m.functionSections ?? []).flatMap((s) => s.claims),
      ...(m.movementDetails ?? []).flatMap((d) => d.claims),
      ...Object.values(m.jointNotes ?? {}).flatMap((v) => (typeof v === 'string' ? [] : v)),
      ...m.roles,
      ...[...m.origin, ...m.insertion]
    ];
    claims.flatMap((c) => c.sourceIds).forEach((id) => {
      expect(sourceById(id), id).toBeDefined();
      expect(m.sourceIds, id).toContain(id);
    });
    m.roles.forEach((r) => {
      expect(movementById(r.movementId), r.movementId).toBeDefined();
      r.structureIds.forEach((id) => expect(structureById(id), id).toBeDefined());
    });
  });

  it('egy mozgásban egy izom csak egy szerepet kap; emelő és lefelé rotáló, a felfelé rotációnak antagonistája', () => {
    new Set(m.roles.map((r) => r.movementId)).forEach((mv) => {
      const ids = m.roles.filter((r) => r.movementId === mv).flatMap((r) => r.structureIds);
      expect(new Set(ids).size, mv).toBe(ids.length);
    });
    const roleOf = (mv: string) => m.roles.find((r) => r.movementId === mv && r.structureIds.includes(m.id))?.role;
    expect(roleOf('scapular-elevation')).toBe('agonist');
    expect(roleOf('scapular-downward-rotation')).toBe('agonist');
    expect(roleOf('scapular-upward-rotation')).toBe('antagonist');
  });

  it('a csuklyásizom felső részét nem sorolja a lefelé rotálók közé (forráskülönbség jelölve)', () => {
    const down = m.roles.filter((r) => r.movementId === 'scapular-downward-rotation' && r.role === 'agonist').flatMap((r) => r.structureIds);
    expect(down).not.toContain('muscle-trapezius-descending');
    const texts = (m.functionSections ?? []).flatMap((s) => s.claims).map((c) => c.text).join(' ');
    expect(texts).toMatch(/nem vesszük át/);
  });

  it('hátulnézetben mély rétegként, eredés- és tapadásjelöléssel; a rostok a nyaktól lefelé-oldalra futnak', () => {
    const g = viewGeometries.posterior!;
    const shape = g.muscles.find((s) => s.structureId === m.id)!;
    expect(shape.layer).toBe('deep-muscles');
    const o = g.attachments.find((a) => a.structureId === m.id && a.type === 'origin')!;
    const i = g.attachments.find((a) => a.structureId === m.id && a.type === 'insertion')!;
    expect(o).toBeDefined();
    expect(i).toBeDefined();
    const avg = (pts: { x: number; y: number }[], k: 'x' | 'y') => pts.reduce((s, p) => s + p[k], 0) / pts.length;
    // Az eredés magasabban (kisebb y) és a középvonalhoz (x = 300) közelebb van, mint a tapadás.
    expect(avg(o.points, 'y')).toBeLessThan(avg(i.points, 'y'));
    expect(Math.abs(avg(o.points, 'x') - 300)).toBeLessThan(Math.abs(avg(i.points, 'x') - 300));
    shape.fibers.forEach(([a, b]) => expect(b.y).toBeGreaterThan(a.y));
    // A mozgó vállövű hátulnézetben a tapadás a lapockával mozog.
    viewGeometries['posterior-girdle']!.attachments
      .filter((a) => a.structureId === m.id && a.type === 'insertion')
      .forEach((a) => a.points.forEach((p) => expect(p.frame).toBe('scapula')));
  });
});
