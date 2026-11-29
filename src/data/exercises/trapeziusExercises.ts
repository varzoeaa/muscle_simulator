import type { DisplayRoleType, EvidenceLevel, Exercise, ExercisePhase, ExercisePhaseRole, LengthChange } from '../../types';

/**
 * A csuklyásizom gyakorlatai: vállvonogatás kézisúlyzóval (felső rész), evezés mellkastámasszal
 * (középső rész), hason fekvő Y-emelés (alsó rész) és fali karcsúsztatás (felfelé rotáció).
 * Az anatómiai állítások Gray (1918) és a StatPearls leírását, a részenkénti mechanika Neumann
 * (2017) erőpár-modelljét követi (oktatási modell). Az EMG-eredmények (Ekstrom 2003, Hardwick 2006)
 * az ellenőrzött absztraktok alapján, csak minőségileg és az eredeti protokollhoz kötve szerepelnek.
 */
const T = 'muscle-trapezius';
const DES = 'muscle-trapezius-descending';
const TRA = 'muscle-trapezius-transverse';
const ASC = 'muscle-trapezius-ascending';
const LS = 'muscle-levator-scapulae';
const RH = 'muscle-rhomboids';
const SA = 'muscle-serratus-anterior';
const ANAT = ['grays-1918', 'statpearls-trapezius'];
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

/** Emelés (koncentrikus) → megtartás (izometriás) → visszaengedés (excentrikus); a ciklus az alsó helyzetből indul. */
const liftHoldLower = (lift: [string, string], hold: [string, string], lower: [string, string], split: [number, number]): ExercisePhase[] => [
  { type: 'concentric', name: lift[0], from: 0, to: split[0], description: lift[1] },
  { type: 'isometric', name: hold[0], from: split[0], to: split[1], description: hold[1] },
  { type: 'eccentric', name: lower[0], from: split[1], to: 1, description: lower[1] }
];

/* ------------------------------------------------------------------ */
/* 1. Vállvonogatás kézisúlyzóval                                       */
/* ------------------------------------------------------------------ */

/** @param c a vállöv emelőinek hosszváltozása */
const shrugRoles = (c: LengthChange): ExercisePhaseRole[] => {
  const brake = c === 'lengthening';
  return [
    role(
      'agonist',
      brake ? 'Vállöv – a süllyedés fékezése (szegycsont–kulcscsonti és vállcsúcs–kulcscsonti ízület)' : 'Vállöv – emelés (szegycsont–kulcscsonti és vállcsúcs–kulcscsonti ízület)',
      [DES],
      c,
      brake ? 'educational-model' : 'anatomical-fact',
      ANAT,
      'A kulcscsont laterális harmadán és a vállcsúcson tapad: a kulcscsontot és vele a vállövet emeli.'
    ),
    role('agonist', brake ? 'Lapocka – a süllyedés fékezése' : 'Lapocka – emelés', [LS], c, brake ? 'educational-model' : 'anatomical-fact', ['grays-1918', ...KIN], 'A lapocka felső szögletét emeli; mélyen, a csuklyásizom alatt fekszik.'),
    role('synergist', brake ? 'Lapocka – a süllyedés fékezésének segítése' : 'Lapocka – az emelés segítése', [RH], c, 'educational-model', KIN, 'A lapocka belső szélét befelé és felfelé húzzák.'),
    role(
      'antagonist',
      'Vállöv – süllyesztők',
      [ASC, 'muscle-pectoralis-minor', 'muscle-latissimus-dorsi'],
      opposite(c),
      'educational-model',
      ['grays-1918', ...KIN],
      brake ? 'A süllyedést a súlyzó hozza létre; ezek az izmok rövidülnek, de nem ők mozgatnak.' : 'Hosszabbodnak, miközben a vállöv emelkedik; a modell csak a hosszváltozást jelzi.'
    ),
    role('stabilizer', 'Könyök – közel állandó szög (a kar lóg)', ['muscle-biceps-brachii', 'muscle-brachialis'], 'constant', 'educational-model', TECH, 'A könyök nem hajlik: a súly a lógó karon függ.'),
    role('stabilizer', 'Kéz – a súlyzó megtartása', ['muscle-forearm-flexors'], 'constant', 'educational-model', TECH),
    role('stabilizer', 'Törzs – egyenes testtartás', ['muscle-erector-spinae'], 'constant', 'educational-model', TECH)
  ];
};

export const dumbbellShrug: Exercise = {
  id: 'dumbbell-shrug',
  name: { hu: 'Vállvonogatás kézisúlyzóval', en: 'Dumbbell shrug' },
  muscleIds: [T, LS],
  status: 'available',
  focusIds: [DES],
  // A lapockaemelő izom oldalán a lapockaemelő a kiemelt izom (közös gyakorlat).
  focusByMuscle: { [LS]: [LS] },
  animation: {
    kind: 'girdle',
    viewId: 'posterior-girdle',
    // A felkar emelési szöge a kulcscsont emelkedésével ellentétesen változik, így a kar végig függőlegesen lóg.
    startPose: { clavicleElevation: 12, shoulderAbduction: -4 },
    endPose: { clavicleElevation: -4, shoulderAbduction: 12 },
    viewBox: [-90, -110, 780, 920],
    implement: 'dumbbell',
    title: 'Hátulnézet – mozgó vállöv',
    viewNote:
      'Hátulnézet: a kulcscsont a szegycsont–kulcscsonti ízület körül emelkedik, a lapocka és a lógó kar követi. A súlyzó a vállövet lefelé húzza. A kar végig függőleges, a könyök nyújtott. Szemléltető szögek: a kulcscsont kb. −4°-ról +12°-ra.'
  },
  romText: 'a vállak az út {rom}%-áig ereszkednek vissza',
  startPosition: [
    'Egyenes állás, a lábak csípőszélességben; kézisúlyzó mindkét kézben, a karok lazán lógnak a test mellett, a tenyér a comb felé néz (semleges fogás).',
    'A könyök nyújtott, a fej és a nyak a törzs vonalában; a vállöv kissé lesüllyed a súlytól.'
  ],
  execution: [
    'Emelés: a vállakat egyenesen a fül felé húzzuk, a könyök nem hajlik, a súlyzó a karral együtt emelkedik.',
    'Megtartás (opcionális): a felső helyzetben rövid megállás.',
    'Visszaengedés: a vállak lassan, kontrolláltan ereszkednek vissza a kiinduló helyzetbe.'
  ],
  primaryMovers: [DES, LS],
  secondaryMovers: [RH],
  stabilizers: ['muscle-forearm-flexors', 'muscle-biceps-brachii', 'muscle-brachialis', 'muscle-erector-spinae'],
  commonMistakes: [
    'Könyökhajlítás az emelés közben – a karhajlító izmok is mozgatják a súlyt, és a vállöv emelése rövidebb lesz.',
    'A fej előretolása vagy lebiccentése a felső helyzetben.',
    'Lendítés térdből vagy a törzzsel.',
    'A váll körbeforgatása az egyenes emelés helyett – a mozgás nem a vállöv emelése lesz.'
  ],
  phases: liftHoldLower(
    ['Koncentrikus szakasz – a vállöv emelése', 'A felső rész és a lapockaemelő izom rövidülve emeli a vállövet a súly ellenében.'],
    ['Izometriás szakasz – megtartás fent', 'A vállöv emelt helyzetben; az emelők aktívak, a hosszuk közel változatlan.'],
    ['Excentrikus szakasz – kontrollált visszaengedés', 'A súly lefelé húzza a vállövet; az emelők hosszabbodva fékezik a süllyedést.'],
    [0.38, 0.55]
  ),
  phaseRoles: { concentric: shrugRoles('shortening'), eccentric: shrugRoles('lengthening') },
  anatomyExplanation: [
    { text: 'A csuklyásizom felső része a kulcscsont laterális harmadán és a vállcsúcson tapad, ezért a vállövet a kulcscsonton keresztül emeli.', evidence: 'anatomical-fact', sourceIds: ANAT },
    { text: 'A lapockaemelő izom a nyaki csigolyák harántnyúlványaitól a lapocka felső szögletéig fut, és a lapockát emeli. A csuklyásizom alatt fekszik, ezért az ábrán csak szerepnézetben látszik.', evidence: 'anatomical-fact', sourceIds: ['grays-1918', ...KIN] },
    {
      text: 'Egészséges résztvevőknél (30 fő, felszíni EMG) a vizsgált tíz gyakorlat közül az egykaros vállvonogatás adta a csuklyásizom felső részének legnagyobb EMG-aktivitását. A vizsgálat az egykaros változatot mérte; az ábra a kétkezes kivitelt mutatja.',
      evidence: 'documented-observation',
      sourceIds: ['ekstrom-2003']
    },
    {
      text: 'A súly a vállöv süllyesztésének irányába hat. A szemléltetett modellben az emelők emeléskor rövidülnek (koncentrikus), visszaengedéskor a süllyedést fékezik (excentrikus). Az EMG-ből nem következtetünk izomerőre, izomhosszra vagy izomnövekedésre.',
      evidence: 'educational-model',
      sourceIds: KIN
    }
  ],
  coachingNotes: [
    { text: 'Gondolj arra, hogy a vállakat egyenesen a fül felé emeled; a karok csak kötélként lógnak.', evidence: 'educational-model', sourceIds: TECH },
    { text: 'Kontrollált tempó, rövid megállás fent; a nyak maradjon laza.', evidence: 'educational-model', sourceIds: TECH }
  ],
  variants: [
    {
      name: 'Kézisúlyzó a test mellett',
      claims: [
        { text: 'A két súlyzó a test két oldalán lóg, a tenyér befelé néz. A súly vonala közel esik a test oldalsíkjához, így a karok függőlegesen lóghatnak.', evidence: 'educational-model', sourceIds: TECH }
      ]
    },
    {
      name: 'Rúd a comb előtt',
      claims: [
        { text: 'A rudat felső fogással, a comb előtt tartjuk. A súly a test előtt lóg, ezért a karok kissé előre tartanak. A vállöv emelése ugyanaz a mozgás.', evidence: 'educational-model', sourceIds: TECH },
        { text: 'A két változat csuklyásizom-aktivitását közvetlenül összehasonlító vizsgálatot nem ellenőriztünk, ezért aktivitáskülönbséget nem állítunk.', evidence: 'educational-model', sourceIds: [] }
      ]
    }
  ],
  parameters: {
    rangeOfMotion: { min: 0.3, max: 1, default: 1 },
    load: { min: 2, max: 40, default: 12, step: 1, mode: 'per-hand', implementKg: 0, implementName: 'kézisúlyzó' }
  },
  cycleDurationMs: 3600,
  sourceIds: ['grays-1918', 'statpearls-trapezius', 'neumann-kinesiology', 'ekstrom-2003', 'nsca-essentials']
};

/* ------------------------------------------------------------------ */
/* 2. Evezés mellkastámasszal                                           */
/* ------------------------------------------------------------------ */

const rowRoles = (c: LengthChange): ExercisePhaseRole[] => {
  const brake = c === 'lengthening';
  const ev: EvidenceLevel = brake ? 'educational-model' : 'anatomical-fact';
  return [
    role(
      'agonist',
      brake ? 'Lapocka – a protrakció fékezése' : 'Lapocka – retrakció (a gerinc felé)',
      [TRA, RH],
      c,
      ev,
      [...ANAT, ...KIN],
      'A középső rész rostjai közel vízszintesen futnak a gerinctől a vállcsúcsig és a lapockatövisig; a rombuszizmok a lapocka belső szélét húzzák a gerinc felé.'
    ),
    role(
      'synergist',
      brake ? 'Lapocka – a protrakció fékezésének segítése' : 'Lapocka – a retrakció segítése',
      [DES, ASC],
      c,
      'educational-model',
      ['grays-1918', ...KIN],
      'Gray (1918) szerint a teljes izom hátrahúzza a lapockát. A felső rész emelő, az alsó rész süllyesztő hatása a modellben kiegyenlíti egymást.'
    ),
    role('agonist', brake ? 'Vállízület – a hajlítás fékezése (a kar visszaengedése)' : 'Vállízület – feszítés (a felkar hátravitele)', ['muscle-latissimus-dorsi', 'muscle-teres-major', 'muscle-deltoid-posterior'], c, ev, KIN),
    role('agonist', brake ? 'Könyök – a nyújtás fékezése' : 'Könyök – hajlítás', ['muscle-biceps-brachii', 'muscle-brachialis', 'muscle-brachioradialis'], c, ev, KIN),
    role('antagonist', 'Lapocka – protraktorok', [SA, 'muscle-pectoralis-minor'], opposite(c), 'educational-model', KIN, brake ? 'A lapocka előrecsúszását a súly hozza létre; ezek az izmok rövidülnek, de nem ők mozgatnak.' : undefined),
    role('stabilizer', 'Vállízület – a felkarcsontfej központosítása', ['muscle-rotator-cuff'], 'constant', 'educational-model', KIN),
    role('stabilizer', 'Kéz – a súlyzó megtartása', ['muscle-forearm-flexors'], 'constant', 'educational-model', TECH)
  ];
};

export const chestSupportedRow: Exercise = {
  id: 'chest-supported-row',
  name: { hu: 'Evezés mellkastámasszal kézisúlyzóval', en: 'Chest-supported dumbbell row' },
  muscleIds: [T],
  status: 'available',
  focusIds: [TRA],
  animation: {
    kind: 'girdle',
    viewId: 'posterior-girdle',
    // A lógó kar a hát felől nézve a padló felé mutat (erős rövidülés); felül a felkar a törzs mentén a csípő felé fekszik, az alkar a padló felé lóg.
    startPose: { girdleRetraction: 14, shoulderAbduction: 14, humerusScale: 0.95, forearmScale: 0.18 },
    endPose: { girdleRetraction: -6, shoulderAbduction: 14, humerusScale: 0.35, forearmScale: 0.35 },
    viewBox: [70, -80, 460, 600],
    drawnMuscleIds: [T, RH, LS],
    title: 'Hátulnézet – a lapocka retrakciója',
    viewNote:
      'Hátulnézet, merőlegesen a hátra: a lapockák a gerinc felé csúsznak (retrakció). A kar a padon fekvő testtől a padló felé lóg, ezért ebből a nézetből rövidülve látszik. Felül a felkar a törzs mentén a csípő felé fekszik. A retrakciót a modell egyszerű vízszintes eltolással ábrázolja.',
    extraView: {
      kind: 'side-sketch',
      preset: 'chest-supported-row',
      title: 'Oldalnézeti vázlat – mellkastámasz, felkar és könyök',
      note: 'A mellkas a ferde padon (kb. 30°) fekszik, ez megakadályozza, hogy a törzs felemelkedjen vagy lendüljön. Látszik a lapocka elmozdulása a hát felé, a felkar hátravitele (vállfeszítés) és a könyök hajlítása. A súlyzó a könyök alatt lóg. Sematikus vázlat, izomszínezés nélkül.'
    }
  },
  romText: 'a súlyzó az út {rom}%-áig ereszkedik vissza',
  startPosition: [
    'Ferde pad kb. 30–45°-ra állítva; hason fekvés úgy, hogy a mellkas a padon támaszkodik, a vállak a pad felső széle előtt szabadon vannak, a lábak a talajon.',
    'Kézisúlyzó mindkét kézben, a karok nyújtva a padló felé lógnak; a tenyér egymás felé néz (semleges fogás).'
  ],
  execution: [
    'Húzás: előbb a lapockákat húzzuk a gerinc felé, majd a könyököt hajlítva a felkart hátra, a csípő felé visszük. A könyök a törzs mellett halad.',
    'Megtartás: a felső helyzetben a lapockák hátrahúzva, a mellkas végig a padon.',
    'Visszaengedés: a karok kontrolláltan nyúlnak ki, végül a lapockák is előrecsúsznak.'
  ],
  primaryMovers: [TRA, RH, 'muscle-latissimus-dorsi', 'muscle-teres-major', 'muscle-deltoid-posterior', 'muscle-biceps-brachii', 'muscle-brachialis'],
  secondaryMovers: [DES, ASC, 'muscle-brachioradialis'],
  stabilizers: ['muscle-rotator-cuff', 'muscle-forearm-flexors'],
  commonMistakes: [
    'Törzslendítés: a mellkas elemelkedik a padról, és a lendület viszi a súlyt.',
    'A vállak a fül felé húzódnak – a vállöv emelkedik a retrakció helyett.',
    'Csak a könyök hajlik, a lapocka nem mozdul: a gyakorlat karhajlítássá rövidül.',
    'A fej hátrafeszítése vagy a nyak megemelése a felső helyzetben.'
  ],
  phases: liftHoldLower(
    ['Koncentrikus szakasz – húzás', 'A lapocka retrakciója, a vállízület feszítése és a könyök hajlítása együtt emeli a súlyzót.'],
    ['Izometriás szakasz – megtartás fent', 'A lapockák hátrahúzva; a húzó izmok aktívak, a hosszuk közel változatlan.'],
    ['Excentrikus szakasz – visszaengedés', 'A súly lefelé húz; a húzó izmok hosszabbodva fékezik a kar kinyúlását és a lapocka előrecsúszását.'],
    [0.4, 0.55]
  ),
  phaseRoles: { concentric: rowRoles('shortening'), eccentric: rowRoles('lengthening') },
  anatomyExplanation: [
    { text: 'A csuklyásizom középső része a felső háti csigolyák tövisnyúlványaitól a vállcsúcs mediális széléig és a lapockatövis felső ajkáig fut; a lapockát a gerinc felé húzza.', evidence: 'anatomical-fact', sourceIds: ANAT },
    {
      text: 'A retrakció a lapocka mozgása a mellkasfalon. A teljes evezés ezen felül a vállízület feszítéséből és a könyök hajlításából áll. A csuklyásizom a vállövet mozgatja, a felkart és az alkart nem mozgatja közvetlenül.',
      evidence: 'anatomical-fact',
      sourceIds: [...ANAT, ...KIN]
    },
    {
      text: 'A mellkastámasz megakadályozza, hogy a törzs felemelkedjen vagy lendüljön. Így a súlyt a vállöv, a váll és a könyök mozgása emeli, nem a törzs lendülete.',
      evidence: 'educational-model',
      sourceIds: TECH
    },
    {
      text: 'Ekstrom és mtsai (2003) a középső rész legnagyobb EMG-értékét két másik gyakorlatnál mérték: kifelé forgatott karú vízszintes karfeszítésnél és hason fekvő, fej fölötti karemelésnél. A mellkastámaszos evezésre ezért nem közlünk mért aktivitást.',
      evidence: 'documented-observation',
      sourceIds: ['ekstrom-2003']
    }
  ],
  coachingNotes: [
    { text: 'A húzást a lapockák mozgatásával kezdd, utána jöjjön a könyök; a mellkas maradjon a padon.', evidence: 'educational-model', sourceIds: TECH },
    { text: 'A könyököt a csípő felé vezesd, ne a fül felé.', evidence: 'educational-model', sourceIds: TECH }
  ],
  parameters: {
    rangeOfMotion: { min: 0.3, max: 1, default: 1 },
    load: { min: 2, max: 40, default: 12, step: 1, mode: 'per-hand', implementKg: 0, implementName: 'kézisúlyzó' }
  },
  cycleDurationMs: 3800,
  sourceIds: ['grays-1918', 'statpearls-trapezius', 'neumann-kinesiology', 'ekstrom-2003', 'nsca-essentials']
};

/* ------------------------------------------------------------------ */
/* 3. Hason fekvő Y-emelés                                              */
/* ------------------------------------------------------------------ */

const yRoles = (c: LengthChange): ExercisePhaseRole[] => {
  const brake = c === 'lengthening';
  return [
    role(
      'agonist',
      brake ? 'Lapocka – a protrakció és a lefelé rotáció fékezése' : 'Lapocka – süllyesztés, retrakció és felfelé rotáció',
      [ASC, TRA],
      c,
      'educational-model',
      ['grays-1918', ...KIN],
      'Az alsó rész a lapockatövis mediális végét húzza lefelé és befelé, a középső rész hátrahúz. Hozzájárulásuk a felkar és a lapocka együttmozgásából következik: oktatási modell.'
    ),
    role('synergist', 'Lapocka – felfelé rotáció', [SA, DES], c, 'educational-model', KIN, 'Az erőpár további tagjai: a fej fölötti karhelyzethez felfelé rotált lapocka kell.'),
    role(
      'agonist',
      brake ? 'Vállízület – a kar leengedésének fékezése' : 'Vállízület – a fej fölötti kar emelése a mennyezet felé',
      ['muscle-deltoid-posterior', 'muscle-deltoid-middle', 'muscle-supraspinatus'],
      c,
      'educational-model',
      KIN,
      'A kart a vállízület izmai emelik és tartják meg a gravitáció ellen; a csuklyásizom a lapockát igazítja a kar helyzetéhez.'
    ),
    role('stabilizer', 'Vállízület – kifelé forgatott helyzet (hüvelykujj felfelé)', ['muscle-infraspinatus', 'muscle-teres-minor'], 'constant', 'educational-model', KIN),
    role('stabilizer', 'Könyök – nyújtott helyzet', ['muscle-triceps-brachii'], 'constant', 'educational-model', TECH),
    role('antagonist', 'Lapocka – emelők és protraktorok', [LS, 'muscle-pectoralis-minor'], opposite(c), 'educational-model', KIN)
  ];
};

export const proneYRaise: Exercise = {
  id: 'prone-y-raise',
  name: { hu: 'Hason fekvő Y-emelés', en: 'Prone Y raise (prone overhead arm raise)' },
  muscleIds: [T],
  status: 'available',
  focusIds: [ASC],
  animation: {
    kind: 'girdle',
    viewId: 'posterior-girdle',
    // Felülről nézve a lógó kar a padló felé mutat (rövidülés); felemelve teljes hosszában, Y alakban látszik.
    startPose: { clavicleElevation: 6, scapularUpwardRotation: 20, girdleRetraction: 8, shoulderAbduction: 116, humerusScale: 1, forearmScale: 1 },
    endPose: { clavicleElevation: 4, scapularUpwardRotation: 10, girdleRetraction: -4, shoulderAbduction: 116, humerusScale: 0.5, forearmScale: 0.5 },
    viewBox: [-190, -330, 980, 820],
    drawnMuscleIds: [T],
    bodyweight: true,
    title: 'Felülnézet a hátra – a kar Y alakban',
    viewNote:
      'A test hason fekszik, felülről (a mennyezet felől) nézzük a hátat. A padló felé lógó kar rövidülve látszik, felemelve teljes hosszában, Y alakban. A lapocka közben hátrahúzódik és felfelé rotál. Csak a csuklyásizom és a csontok vannak megrajzolva. Szemléltető szögek.',
    extraView: {
      kind: 'side-sketch',
      preset: 'prone-y-raise',
      title: 'Oldalnézeti vázlat – hason fekvés a padon',
      note: 'A kar a pad mellett, ferdén lefelé lóg, majd nyújtott könyökkel a fej fölé, a pad síkja fölé emelkedik. A lapocka a hát felé mozdul. Sematikus vázlat, izomszínezés nélkül.'
    }
  },
  romText: 'a kar az út {rom}%-áig ereszkedik vissza',
  startPosition: [
    'Hason fekvés vízszintes padon vagy kezelőasztalon, a homlok alátámasztva; a vállak a pad széle mellett, hogy a karok szabadon lóghassanak.',
    'A kar a fej fölött, a csuklyásizom alsó rostjainak vonalában (Y alak, a test hossztengelyétől kb. 30–45°-ra) lóg; a könyök nyújtott, a hüvelykujj felfelé mutat.'
  ],
  execution: [
    'Emelés: a nyújtott kart Y irányban a mennyezet felé emeljük, amíg nagyjából a törzs síkjába ér; a lapocka közben hátra és lefelé mozdul.',
    'Megtartás: rövid megállás fent, a vállak távol a fültől.',
    'Visszaengedés: a kar lassan visszaereszkedik a kiinduló helyzetbe.'
  ],
  primaryMovers: [ASC, TRA, 'muscle-deltoid-posterior', 'muscle-deltoid-middle'],
  secondaryMovers: [SA, DES, 'muscle-supraspinatus'],
  stabilizers: ['muscle-infraspinatus', 'muscle-teres-minor', 'muscle-triceps-brachii'],
  commonMistakes: [
    'A vállak a fül felé húzódnak – a felső rész emelése veszi át a mozgást.',
    'A mellkas vagy a fej felemelése a padról, homorított derék.',
    'Könyökhajlítás: a kar rövidebb, könnyebb emelőkar.',
    'A kar a fej mellé (I alak) vagy vállmagasságba (T alak) kerül – ez más karhelyzet, mint a Y.'
  ],
  phases: liftHoldLower(
    ['Koncentrikus szakasz – a kar emelése', 'A vállízület izmai emelik a kart, az alsó és középső rész a lapockát hátra és lefelé vezeti.'],
    ['Izometriás szakasz – megtartás fent', 'A kar a törzs síkjában; a kart és a lapockát tartó izmok aktívak.'],
    ['Excentrikus szakasz – visszaengedés', 'A kar súlya lefelé húz; a kart és a lapockát tartó izmok hosszabbodva fékeznek.'],
    [0.35, 0.6]
  ),
  phaseRoles: { concentric: yRoles('shortening'), eccentric: yRoles('lengthening') },
  anatomyExplanation: [
    { text: 'Az alsó rész a középső és alsó háti csigolyák tövisnyúlványaitól ered, rostjai felfelé és oldalra futnak, és a lapockatövis mediális végének gumóján tapadnak.', evidence: 'anatomical-fact', sourceIds: ANAT },
    {
      text: 'Egészséges résztvevőknél (30 fő, felszíni EMG) a hason fekvő, fej fölötti karemelés a csuklyásizom alsó rostjainak vonalában adta a tíz gyakorlat közül az alsó rész legnagyobb EMG-aktivitását. A középső résznél ez a gyakorlat és a kifelé forgatott karú vízszintes karfeszítés adta a legnagyobb értéket. A kivitelezést ehhez a protokollhoz igazítottuk: hason fekvés, fej fölötti kar, az alsó rostok vonalában. A kiinduló kartartást és a terhelést az absztrakt nem írja le.',
      evidence: 'documented-observation',
      sourceIds: ['ekstrom-2003']
    },
    {
      text: 'A gyakorlat nem izolálja az alsó részt: ugyanekkor a középső rész is nagy aktivitást mutatott, a kart pedig a deltaizom és a rotátorköpeny emeli és tartja. Az EMG-ből nem következtetünk izomerőre, izomhosszra vagy izomnövekedésre.',
      evidence: 'educational-model',
      sourceIds: ['ekstrom-2003', ...KIN]
    }
  ],
  coachingNotes: [
    { text: 'Kis terheléssel vagy terhelés nélkül kezdj; a cél a lapocka helyzete, nem a súly.', evidence: 'educational-model', sourceIds: TECH },
    { text: 'A hüvelykujj mutasson a mennyezet felé, a nyak maradjon laza.', evidence: 'educational-model', sourceIds: TECH }
  ],
  parameters: { rangeOfMotion: { min: 0.3, max: 1, default: 1 } },
  cycleDurationMs: 4200,
  sourceIds: ['grays-1918', 'statpearls-trapezius', 'neumann-kinesiology', 'ekstrom-2003', 'nsca-essentials']
};

/* ------------------------------------------------------------------ */
/* 4. Fali karcsúsztatás                                                */
/* ------------------------------------------------------------------ */

const wallSlideRoles = (c: LengthChange): ExercisePhaseRole[] => {
  const brake = c === 'lengthening';
  return [
    role(
      'agonist',
      brake ? 'Lapocka – a lefelé rotáció fékezése' : 'Lapocka – felfelé rotáció (erőpár)',
      [DES, ASC, SA],
      c,
      'educational-model',
      ['grays-1918', ...KIN],
      'A felső rész a kulcscsonton és a vállcsúcson, az alsó rész a lapockatövis mediális végén, az elülső fűrészizom a lapocka alsó szögletén hat. Együtt fordítják felfelé az ízületi árkot.'
    ),
    role('synergist', 'Lapocka – a felfelé rotáció segítése', [TRA], c, 'educational-model', ['grays-1918', ...KIN], 'Forráskülönbség: Gray (1918) szerint a rotációban is részt vesz, a mai leírások inkább stabilizálónak tartják.'),
    role('agonist', brake ? 'Vállízület – a karemelés fékezése' : 'Vállízület – a felkar emelése', ['muscle-deltoid', 'muscle-supraspinatus'], c, 'educational-model', KIN, 'Az alkar a falon csúszik: a fal vezeti, de nem tartja meg teljesen a kart. A nyomás mértékét a modell nem számolja.'),
    role('synergist', brake ? 'Könyök – hajlítás a lecsúsztatáskor' : 'Könyök – nyújtás a felcsúsztatáskor', ['muscle-triceps-brachii'], c, 'educational-model', KIN, 'Az alkar közel függőleges, ezért a könyökre ható nyomaték kicsi; az ábra csak a szögváltozást mutatja.'),
    role('antagonist', 'Lapocka – lefelé rotálók', [RH, LS, 'muscle-pectoralis-minor'], opposite(c), 'educational-model', KIN, brake ? 'A visszacsúszást a kar súlya hozza létre; ezek az izmok rövidülnek, de nem ők mozgatnak.' : undefined),
    role('antagonist', 'Vállízület – közelítők', ['muscle-latissimus-dorsi', 'muscle-teres-major'], opposite(c), 'educational-model', KIN),
    role('stabilizer', 'Vállízület – a felkarcsontfej központosítása', ['muscle-rotator-cuff'], 'constant', 'educational-model', KIN)
  ];
};

export const wallSlide: Exercise = {
  id: 'wall-slide',
  name: { hu: 'Fali karcsúsztatás', en: 'Wall slide' },
  muscleIds: [T],
  status: 'available',
  focusIds: [DES, ASC],
  animation: {
    kind: 'girdle',
    viewId: 'posterior-girdle',
    // A felkar a törzshöz képest kb. 90°-ról kb. 142°-ra emelkedik; a könyökszög úgy változik, hogy az alkar végig függőleges maradjon.
    startPose: { clavicleElevation: 8, scapularUpwardRotation: 24, shoulderAbduction: 110, elbowAngle: 38 },
    endPose: { clavicleElevation: 0, scapularUpwardRotation: 0, shoulderAbduction: 90, elbowAngle: 90 },
    viewBox: [-170, -400, 940, 880],
    drawnMuscleIds: [T, SA],
    implement: 'wall',
    bodyweight: true,
    title: 'Hátulnézet – a fal a test előtt',
    viewNote:
      'Hátulnézet: a test a fal felé néz, az alkarok a falon csúsznak felfelé (a fal a test előtt, halványan jelölve). Az ábrázolt részmozgás a felkar emelése és a lapocka felfelé rotációja. A lapocka hátrabillenése és forgása, valamint az alkar falhoz nyomása nem látszik. Szemléltető szögek: a felkar kb. 90°-ról kb. 140°-ra emelkedik a törzshöz képest, a lapocka 24°-ot fordul.'
  },
  romText: 'a kezek az út {rom}%-áig csúsznak vissza',
  startPosition: [
    'Állás a fal felé fordulva, egy kis lépésnyire tőle; az alkarok függőlegesen, vállszélességben a falon, a kisujj felőli oldaluk érinti a falat.',
    'A könyök kb. vállmagasságban és derékszögben hajlítva; a felkar kb. 90°-ra emelve.'
  ],
  execution: [
    'Felcsúsztatás: az alkarokat a falon felfelé csúsztatjuk, a kezek felfelé és kissé kifelé haladnak; a könyök fokozatosan nyúlik.',
    'Megtartás: a felső helyzetben rövid megállás, a vállak távol a fültől.',
    'Visszacsúsztatás: kontrolláltan vissza a kiinduló helyzetbe, az alkar végig a falon marad.'
  ],
  primaryMovers: [DES, ASC, SA, 'muscle-deltoid', 'muscle-supraspinatus'],
  secondaryMovers: [TRA, 'muscle-triceps-brachii'],
  stabilizers: ['muscle-rotator-cuff'],
  commonMistakes: [
    'A vállak a fül felé húzódnak a felső szakaszban.',
    'Homorított derék vagy a borda előrebillentése, hogy a kar magasabbra jusson.',
    'Az alkar elválik a faltól, a kéz előre billen.',
    'A fej előretolása; erőltetés fájdalmas mozgástartományba.'
  ],
  phases: liftHoldLower(
    ['Koncentrikus szakasz – felcsúsztatás', 'A felfelé rotálók (felső és alsó rész, elülső fűrészizom) és a karemelők rövidülnek; a lapocka felfelé fordul.'],
    ['Izometriás szakasz – megtartás fent', 'A kar a legmagasabb helyzetben; a rotálók aktívak, a hosszuk közel változatlan.'],
    ['Excentrikus szakasz – visszacsúsztatás', 'A kar súlya lefelé húz; a felfelé rotálók és a karemelők hosszabbodva fékeznek.'],
    [0.42, 0.55]
  ),
  phaseRoles: { concentric: wallSlideRoles('shortening'), eccentric: wallSlideRoles('lengthening') },
  anatomyExplanation: [
    { text: 'A lapocka felfelé rotációját a csuklyásizom és az elülső fűrészizom végzi; ez teszi lehetővé a kar fej fölé emelését.', evidence: 'anatomical-fact', sourceIds: ['grays-1918', ...KIN] },
    {
      text: 'Egészséges résztvevőknél (20 fő) a fali karcsúsztatás, a fali fekvőtámasz plusz „plusz” szakasza és a lapocka síkjában végzett karemelés 90°-os felkaremelésnél nem különbözött szignifikánsan az elülső fűrészizom EMG-jében. A falnál és a lapocka síkjában végzett karemelésnél az aktivitás a karemelés szögével nőtt (120°, 140°), a két gyakorlat között nem volt különbség. A csuklyásizom adatait az absztrakt nem közli, ezért ezekre nem hivatkozunk.',
      evidence: 'documented-observation',
      sourceIds: ['hardwick-2006']
    },
    {
      text: 'Az ábra pályája szemléltető. A Biomechanika modul szabad karemelési animációja sem ennek a gyakorlatnak a mért pályája. A vizsgálat pontos kiinduló helyzetét és kéztartását az absztrakt nem írja le.',
      evidence: 'educational-model',
      sourceIds: ['hardwick-2006']
    }
  ],
  coachingNotes: [
    { text: 'Csak addig csúsztass felfelé, amíg az alkar a falon marad és a vállak lent vannak.', evidence: 'educational-model', sourceIds: TECH },
    { text: 'Lassú, egyenletes tempó; a bordák maradjanak lent, ne homoríts.', evidence: 'educational-model', sourceIds: TECH }
  ],
  parameters: { rangeOfMotion: { min: 0.3, max: 1, default: 1 } },
  cycleDurationMs: 4400,
  sourceIds: ['grays-1918', 'neumann-kinesiology', 'hardwick-2006', 'nsca-essentials']
};

export const trapeziusExercises: Exercise[] = [dumbbellShrug, chestSupportedRow, proneYRaise, wallSlide];
