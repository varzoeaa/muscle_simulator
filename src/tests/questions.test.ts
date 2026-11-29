import { describe, expect, it } from 'vitest';
import type { QuestionTopic, StudyQuestion } from '../types';
import { flashcards, questions, topicLabels } from '../data/questions';
import { viewGeometries } from '../data/geometry';
import { isStructureDrawn } from '../components/anatomy/AnatomyViewer';
import { gradeAnswer } from '../engines/study/studyEngine';
import { sourceById } from '../data/sources/sources';

describe('Feladatbank', () => {
  it('minden témakörben legalább öt feladat van, és összesen legalább 70', () => {
    expect(questions.length).toBeGreaterThanOrEqual(70);
    (Object.keys(topicLabels) as QuestionTopic[]).forEach((t) => expect(questions.filter((q) => q.topic === t).length, t).toBeGreaterThanOrEqual(5));
  });

  it('a feladatok és kártyák azonosítói egyediek, a forrásaik léteznek', () => {
    expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length);
    expect(new Set(flashcards.map((f) => f.id)).size).toBe(flashcards.length);
    [...questions, ...flashcards].forEach((q) => {
      expect(q.sourceIds.length, q.id).toBeGreaterThan(0);
      q.sourceIds.forEach((id) => expect(sourceById(id), `${q.id}: ${id}`).toBeDefined());
    });
  });

  it('az ábrás feladatok minden kattintható eleme ki van rajzolva a nézetben', () => {
    questions
      .filter((q): q is Extract<StudyQuestion, { type: 'diagram-identify' }> => q.type === 'diagram-identify')
      .forEach((q) => {
        const g = viewGeometries[q.viewId]!;
        expect(g, q.id).toBeDefined();
        const drawn = (id: string) => (id.startsWith('bone-') ? g.bones.some((b) => b.structureId === id) : isStructureDrawn(g, id));
        q.selectableStructureIds.forEach((id) => expect(drawn(id), `${q.id}: ${id}`).toBe(true));
      });
  });

  it('a feleletválasztós feladatoknál a válaszlehetőségek egyediek', () => {
    questions.forEach((q) => {
      if (q.type === 'multiple-choice') expect(new Set(q.options.map((o) => o.text)).size, q.id).toBe(q.options.length);
      if (q.type === 'fill-blank') expect(new Set(q.options).size, q.id).toBe(q.options.length);
    });
  });

  it('párosításnál az azonos szövegű jobb oldali válaszok bármelyike elfogadott', () => {
    const q = questions.find((x) => x.id === 'q-pm2-ex-chain') as Extract<StudyQuestion, { type: 'matching' }>;
    // A „Fekvőtámasz” és a „Tolódzkodás” is „Zárt lánc”: a két azonos válasz felcserélése is helyes.
    const mapping = { p1: 'p2', p2: 'p1', p3: 'p4', p4: 'p3' };
    expect(gradeAnswer(q, { type: 'matching', mapping })).toBe(true);
    expect(gradeAnswer(q, { type: 'matching', mapping: { p1: 'p3', p2: 'p2', p3: 'p1', p4: 'p4' } })).toBe(false);
  });
});

describe('Kis mellizom – feladatbank', () => {
  it('minden témakörben legalább négy feladat van, összesen legalább 50, és legalább 15 tanulókártya', () => {
    const pool = questions.filter((q) => q.muscleId === 'muscle-pectoralis-minor');
    expect(pool.length).toBeGreaterThanOrEqual(50);
    (Object.keys(topicLabels) as QuestionTopic[]).forEach((t) => expect(pool.filter((q) => q.topic === t).length, t).toBeGreaterThanOrEqual(4));
    expect(flashcards.filter((f) => f.muscleId === 'muscle-pectoralis-minor').length).toBeGreaterThanOrEqual(15);
  });
});

describe('Kulcscsont alatti izom – feladatbank', () => {
  it('minden témakörben legalább négy feladat van, összesen legalább 50, és legalább 12 tanulókártya', () => {
    const pool = questions.filter((q) => q.muscleId === 'muscle-subclavius');
    expect(pool.length).toBeGreaterThanOrEqual(50);
    (Object.keys(topicLabels) as QuestionTopic[]).forEach((t) => expect(pool.filter((q) => q.topic === t).length, t).toBeGreaterThanOrEqual(4));
    expect(flashcards.filter((f) => f.muscleId === 'muscle-subclavius').length).toBeGreaterThanOrEqual(12);
  });
});

describe('Elülső fűrészizom – feladatbank', () => {
  it('minden témakörben legalább négy feladat van, összesen legalább 50, és legalább 12 tanulókártya', () => {
    const pool = questions.filter((q) => q.muscleId === 'muscle-serratus-anterior');
    expect(pool.length).toBeGreaterThanOrEqual(50);
    (Object.keys(topicLabels) as QuestionTopic[]).forEach((t) => expect(pool.filter((q) => q.topic === t).length, t).toBeGreaterThanOrEqual(4));
    expect(flashcards.filter((f) => f.muscleId === 'muscle-serratus-anterior').length).toBeGreaterThanOrEqual(12);
  });

  it('az ábrás feladatoknál a helyes válasz kattintható, és az izom bármely része elfogadott', () => {
    const q = questions.find((x) => x.id === 'q-sa-diagram-anterior') as Extract<StudyQuestion, { type: 'diagram-identify' }>;
    ['muscle-serratus-anterior-superior', 'muscle-serratus-anterior-intermediate', 'muscle-serratus-anterior-inferior'].forEach((id) =>
      expect(gradeAnswer(q, { type: 'diagram-identify', structureId: id }), id).toBe(true)
    );
    expect(gradeAnswer(q, { type: 'diagram-identify', structureId: 'muscle-latissimus-dorsi' })).toBe(false);
    questions
      .filter((x): x is Extract<StudyQuestion, { type: 'diagram-identify' }> => x.type === 'diagram-identify' && x.muscleId === 'muscle-serratus-anterior')
      .forEach((x) => x.correctStructureIds.forEach((id) => expect(x.selectableStructureIds, x.id).toContain(id)));
  });
});

describe('Csuklyásizom – feladatbank', () => {
  const M = 'muscle-trapezius';
  const PARTS = ['muscle-trapezius-descending', 'muscle-trapezius-transverse', 'muscle-trapezius-ascending'];

  it('minden témakörben legalább négy feladat van, összesen legalább 50, és legalább 12 tanulókártya', () => {
    const pool = questions.filter((q) => q.muscleId === M);
    expect(pool.length).toBeGreaterThanOrEqual(50);
    (Object.keys(topicLabels) as QuestionTopic[]).forEach((t) => expect(pool.filter((q) => q.topic === t).length, t).toBeGreaterThanOrEqual(4));
    expect(flashcards.filter((f) => f.muscleId === M).length).toBeGreaterThanOrEqual(12);
  });

  it('az ábrás feladatok hátulnézetben vannak, a helyes válasz kattintható, és az izom bármely része elfogadott', () => {
    const diagrams = questions.filter((x): x is Extract<StudyQuestion, { type: 'diagram-identify' }> => x.type === 'diagram-identify' && x.muscleId === M);
    expect(diagrams.length).toBeGreaterThanOrEqual(8);
    diagrams.forEach((x) => {
      expect(x.viewId, x.id).toBe('posterior');
      x.correctStructureIds.forEach((id) => expect(x.selectableStructureIds, x.id).toContain(id));
    });
    const q = diagrams.find((x) => x.id === 'q-tr-diagram-posterior')!;
    PARTS.forEach((id) => expect(gradeAnswer(q, { type: 'diagram-identify', structureId: id }), id).toBe(true));
    expect(gradeAnswer(q, { type: 'diagram-identify', structureId: 'muscle-latissimus-dorsi' })).toBe(false);
    // A tapadásnál a felkarcsont zavaró elem, nem helyes válasz.
    const ins = diagrams.find((x) => x.id === 'q-tr-diagram-insertion')!;
    expect(ins.selectableStructureIds).toContain('bone-humerus');
    expect(ins.correctStructureIds).not.toContain('bone-humerus');
  });

  it('az EMG-re hivatkozó feladatok a vizsgálat forrását adják meg, és nem állítanak izolációt', () => {
    const pool = [...questions.filter((q) => q.muscleId === M), ...flashcards.filter((f) => f.muscleId === M)];
    const text = (q: (typeof pool)[number]) => JSON.stringify(q);
    pool.filter((q) => /EMG/.test(text(q))).forEach((q) => expect(q.sourceIds.some((s) => s === 'ekstrom-2003' || s === 'hardwick-2006'), q.id).toBe(true));
    // A Hardwick-vizsgálatból nem tanítunk csuklyásizom-adatot.
    const hw = questions.find((q) => q.id === 'q-tr-ex-hardwick')!;
    expect(hw.type === 'multiple-choice' && hw.options[0]!.text).toMatch(/elülső fűrészizom/);
    const iso = questions.find((q) => q.id === 'q-tr-ex-isolation')!;
    expect(iso.type === 'multiple-choice' && iso.options.find((o) => o.id === iso.correctOptionId)!.text).toMatch(/^Nem/);
  });
});

describe('Lapockaemelő izom – feladatbank', () => {
  const M = 'muscle-levator-scapulae';

  it('minden témakörben legalább négy feladat van, összesen legalább 50, és legalább 12 tanulókártya', () => {
    const pool = questions.filter((q) => q.muscleId === M);
    expect(pool.length).toBeGreaterThanOrEqual(50);
    (Object.keys(topicLabels) as QuestionTopic[]).forEach((t) => expect(pool.filter((q) => q.topic === t).length, t).toBeGreaterThanOrEqual(4));
    expect(flashcards.filter((f) => f.muscleId === M).length).toBeGreaterThanOrEqual(12);
  });

  it('az ábrás feladatok hátulnézetben vannak, a helyes válasz kattintható; a tapadásnál a felkarcsont csak zavaró elem', () => {
    const diagrams = questions.filter((x): x is Extract<StudyQuestion, { type: 'diagram-identify' }> => x.type === 'diagram-identify' && x.muscleId === M);
    expect(diagrams.length).toBeGreaterThanOrEqual(6);
    diagrams.forEach((x) => {
      expect(x.viewId, x.id).toBe('posterior');
      x.correctStructureIds.forEach((id) => expect(x.selectableStructureIds, x.id).toContain(id));
    });
    const q = diagrams.find((x) => x.id === 'q-ls-diagram-posterior')!;
    expect(gradeAnswer(q, { type: 'diagram-identify', structureId: M })).toBe(true);
    expect(gradeAnswer(q, { type: 'diagram-identify', structureId: 'muscle-rhomboids' })).toBe(false);
    const ins = diagrams.find((x) => x.id === 'q-ls-diagram-insertion')!;
    expect(ins.correctStructureIds).toEqual(['bone-scapula']);
    expect(ins.selectableStructureIds).toContain('bone-humerus');
  });

  it('nincs EMG-re hivatkozó feladat; a beidegzésnél mindkét forrás szerepel', () => {
    const pool = [...questions.filter((q) => q.muscleId === M), ...flashcards.filter((f) => f.muscleId === M)];
    pool.forEach((q) => expect(JSON.stringify(q), q.id).not.toMatch(/EMG-aktivitás(a|t)? (volt|adta|mérték)/));
    const innerv = pool.filter((q) => q.topic === 'innervation').flatMap((q) => q.sourceIds);
    expect(innerv).toContain('grays-1918');
    expect(innerv).toContain('statpearls-levator-scapulae');
  });
});
