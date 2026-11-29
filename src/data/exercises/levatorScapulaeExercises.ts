import type { DisplayRoleType, EvidenceLevel, Exercise, ExercisePhaseRole, LengthChange } from '../../types';

/**
 * A lapockaemelő izom saját gyakorlata: széles fogású csigás lehúzás, ahol a lapocka lefelé rotációjában
 * dolgozik (a vállvonogatás a csuklyásizommal közös, lásd: trapeziusExercises). Az anatómiai állítások
 * Gray (1918) és a StatPearls leírását, a lefelé rotáció erőpárja Neumann (2017) modelljét követi
 * (oktatási modell); a kivitelezés az NSCA tankönyvét. A lapockaemelő izom aktivitását ebben a
 * gyakorlatban mérő vizsgálatot nem ellenőriztünk, ezért EMG-állítás nincs.
 */
const LS = 'muscle-levator-scapulae';
const T = 'muscle-trapezius';
const DES = 'muscle-trapezius-descending';
const ASC = 'muscle-trapezius-ascending';
const RH = 'muscle-rhomboids';
const SA = 'muscle-serratus-anterior';
const G = 'grays-1918';
const SPL = 'statpearls-levator-scapulae';
const KIN = ['neumann-kinesiology'];
const TECH = ['nsca-essentials'];

const role = (r: DisplayRoleType, joint: string, structureIds: string[], lengthChange: LengthChange, evidence: EvidenceLevel, sourceIds: string[], note?: string): ExercisePhaseRole => ({
  role: r,
  joint,
  structureIds,
  lengthChange,
  evidence,
  sourceIds,
  ...(note ? { note } : {})
});
const opposite = (c: LengthChange): LengthChange => (c === 'shortening' ? 'lengthening' : c === 'lengthening' ? 'shortening' : 'constant');

/** @param c a lehúzó izmok (vállközelítők, lefelé rotálók, könyökhajlítók) hosszváltozása */
const pulldownRoles = (c: LengthChange): ExercisePhaseRole[] => {
  const brake = c === 'lengthening';
  const ev: EvidenceLevel = brake ? 'educational-model' : 'anatomical-fact';
  return [
    role(
      'agonist',
      brake ? 'Lapocka – a felfelé rotáció fékezése' : 'Lapocka – lefelé rotáció',
      [LS, RH, 'muscle-pectoralis-minor'],
      c,
      'educational-model',
      [SPL, ...KIN],
      'A lapockaemelő izom a felső szöget, a rombuszizmok a belső szélt húzzák felfelé-befelé, a kis mellizom a hollócsőrnyúlványt lefelé: együtt fordítják lefelé az ízületi árkot. A szerepkiosztás oktatási modell.'
    ),
    role(
      'agonist',
      brake ? 'Vállízület – a karemelés fékezése' : 'Vállízület – közelítés (a felkar lehúzása)',
      ['muscle-latissimus-dorsi', 'muscle-teres-major'],
      c,
      ev,
      [G, ...KIN],
      'A gyakorlat fő mozgatója a széles hátizom: Gray (1918) szerint a felkarcsontot lefelé és hátra húzza.'
    ),
    role('agonist', brake ? 'Könyök – a nyújtás fékezése' : 'Könyök – hajlítás', ['muscle-biceps-brachii', 'muscle-brachialis', 'muscle-brachioradialis'], c, ev, KIN),
    role(
      'antagonist',
      'Lapocka – felfelé rotálók',
      [DES, ASC, SA],
      opposite(c),
      'educational-model',
      [G, ...KIN],
      brake ? 'A kar és a lapocka felfelé mozgását a kábel húzása hozza létre; ezek az izmok rövidülnek, de nem ők mozgatnak.' : 'A felfelé rotáció erőpárja; lehúzáskor hosszabbodnak.'
    ),
    role('antagonist', 'Vállízület – karemelők', ['muscle-deltoid', 'muscle-supraspinatus'], opposite(c), 'educational-model', KIN),
    role('stabilizer', 'Vállízület – a felkarcsontfej központosítása', ['muscle-rotator-cuff'], 'constant', 'educational-model', KIN),
    role('stabilizer', 'Kéz – a rúd megtartása', ['muscle-forearm-flexors'], 'constant', 'educational-model', TECH),
    role('stabilizer', 'Törzs – egyenes ülés, lendítés nélkül', ['muscle-erector-spinae'], 'constant', 'educational-model', TECH)
  ];
};

export const wideGripPulldown: Exercise = {
  id: 'wide-grip-pulldown',
  name: { hu: 'Széles fogású csigás lehúzás', en: 'Wide-grip lat pulldown' },
  muscleIds: [LS],
  status: 'available',
  focusIds: [LS],
  animation: {
    kind: 'girdle',
    viewId: 'posterior-girdle',
    // Alul: a felkar kb. 45°-ra a törzstől, a könyök hajlított; felül: a kar fej fölött, a lapocka felfelé rotált.
    // A könyökszög úgy változik, hogy az alkar végig közel függőleges maradjon (a rúd felett húz a kábel).
    startPose: { clavicleElevation: 0, scapularUpwardRotation: 0, shoulderAbduction: 45, elbowAngle: 135 },
    endPose: { clavicleElevation: 8, scapularUpwardRotation: 24, shoulderAbduction: 110, elbowAngle: 38 },
    // Felül bő hely: a rúd felső helyzete ne kerüljön az ábra bal felső állapotjelzője alá.
    viewBox: [-200, -540, 1000, 1020],
    drawnMuscleIds: [LS, RH, T],
    implement: 'cable',
    title: 'Hátulnézet – a lapocka lefelé rotációja lehúzáskor',
    viewNote:
      'Hátulnézet, ülő helyzet. A rúd a test előtt van, ezért hátulról halványan, a két kéz között látszik; a kábel a felső csigához fut. A kart a modell a frontális síkban mozgatja: lehúzáskor a felkar közelít, a könyök hajlik, a lapocka lefelé fordul és a kulcscsont süllyed. A lapocka süllyesztése és billenése nem látszik. Szemléltető szögek.'
  },
  romText: 'a rúd az út {rom}%-áig emelkedik vissza',
  startPosition: [
    'Ülés a lehúzógépnél, a combok a párna alatt rögzítve, a talp a talajon.',
    'A rudat vállszélességnél szélesebb, felső fogással fogjuk; a karok fent nyújtva, a törzs egyenes vagy enyhén hátradöntött.'
  ],
  execution: [
    'Lehúzás: a rudat a mellkas felső része elé húzzuk; a könyök lefelé és a törzs mellé halad, a lapockák lefelé fordulnak.',
    'Megtartás: rövid megállás lent, a vállak távol a fültől.',
    'Visszaengedés: a rúd kontrolláltan emelkedik vissza, amíg a karok fent nyújtva vannak.'
  ],
  primaryMovers: ['muscle-latissimus-dorsi', 'muscle-teres-major', LS, RH, 'muscle-biceps-brachii', 'muscle-brachialis'],
  secondaryMovers: ['muscle-pectoralis-minor', 'muscle-brachioradialis'],
  stabilizers: ['muscle-rotator-cuff', 'muscle-forearm-flexors', 'muscle-erector-spinae'],
  commonMistakes: [
    'Lendítés: a törzs erősen hátradől, és a testsúly viszi le a rudat.',
    'A vállak a fül felé húzódnak a lehúzás alatt.',
    'A rúd a tarkó mögé kerül; a leírt kivitelben a mellkas felső része elé érkezik.',
    'A rúd visszarántódik: a felső szakaszban elmarad a kontrollált visszaengedés.'
  ],
  phases: [
    { type: 'concentric', name: 'Koncentrikus szakasz – lehúzás', from: 0, to: 0.4, description: 'A vállközelítők, a lefelé rotálók és a könyökhajlítók rövidülve húzzák le a rudat; a lapocka lefelé fordul.' },
    { type: 'isometric', name: 'Izometriás szakasz – megtartás lent', from: 0.4, to: 0.55, description: 'A rúd a mellkas előtt; a húzó izmok aktívak, a hosszuk közel változatlan.' },
    { type: 'eccentric', name: 'Excentrikus szakasz – visszaengedés', from: 0.55, to: 1, description: 'A kábel felfelé húz; a húzó izmok hosszabbodva fékezik a kar emelkedését és a lapocka visszafordulását.' }
  ],
  phaseRoles: { concentric: pulldownRoles('shortening'), eccentric: pulldownRoles('lengthening') },
  anatomyExplanation: [
    { text: 'A lapockaemelő izom a C1–C4 harántnyúlványaitól a lapocka belső széléig fut, a felső szög és a tövis töve között; a csuklyásizom alatt fekszik.', evidence: 'anatomical-fact', sourceIds: [G, SPL] },
    { text: 'A lapockaemelő izom más izmokkal együtt lefelé rotálja a lapockát: az ízületi árok lefelé fordul. Fej fölé emelt karból a kar lehúzásakor a lapocka ebbe az irányba fordul vissza.', evidence: 'anatomical-fact', sourceIds: [SPL, ...KIN] },
    { text: 'A gyakorlat fő mozgatója a széles hátizom, amely a felkarcsontot lefelé és hátra húzza. A lapockaemelő izom a lapocka helyzetén keresztül vesz részt; a gyakorlat nem izolálja.', evidence: 'anatomical-fact', sourceIds: [G, SPL] },
    {
      text: 'A lapockaemelő izom aktivitását ebben a gyakorlatban mérő vizsgálatot nem ellenőriztünk, ezért aktivitási szintet nem állítunk. A koncentrikus és excentrikus címkék a szemléltetett terhelésre (felülről húzó kábel) vonatkozó modellfeltevések.',
      evidence: 'educational-model',
      sourceIds: KIN
    }
  ],
  coachingNotes: [
    { text: 'A lehúzást a vállak lefelé vezetésével kezdd, a könyököt a törzs mellé húzd; a nyak maradjon laza.', evidence: 'educational-model', sourceIds: TECH },
    { text: 'Kontrollált tempó felfelé is: a rúd ne rántsa fel a karokat.', evidence: 'educational-model', sourceIds: TECH }
  ],
  parameters: { rangeOfMotion: { min: 0.3, max: 1, default: 1 } },
  cycleDurationMs: 4000,
  sourceIds: [G, SPL, 'neumann-kinesiology', 'nsca-essentials']
};

export const levatorScapulaeExercises: Exercise[] = [wideGripPulldown];
