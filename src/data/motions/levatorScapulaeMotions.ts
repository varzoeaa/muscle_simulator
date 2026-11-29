import type { Claim, JointMovementId, MotionDefinition } from '../../types';
import { levatorScapulae } from '../muscles/levatorScapulae';

/**
 * A lapockaemelő izom vállövi mozgásai a mozgó vállövű hátulnézetben (`posterior-girdle`), ugyanazzal
 * a csontmodellel, mint a csuklyásizom animációi. A lapockaemelő izom mély réteg: kiválasztva a
 * felületes izmok áttetszők. A szerepek és a mozgásleírások az Anatómia oldal adataiból
 * (`levatorScapulae.roles`, `levatorScapulae.movementDetails`) származnak. A szögek szemléltető
 * modellértékek.
 */
const M = 'muscle-levator-scapulae';
const NEU = 'neumann-kinesiology';
const SPL = 'statpearls-levator-scapulae';
/** A vizsgált (jobb) oldal: a nyak, a vállöv és a gerinc középvonala is beleférjen. */
const BOX: [number, number, number, number] = [150, -130, 470, 580];

const rolesFor = (movementId: JointMovementId) => levatorScapulae.roles.filter((r) => r.movementId === movementId);
const detailClaims = (movementId: JointMovementId): Claim[] => levatorScapulae.movementDetails?.find((d) => d.movementId === movementId)?.claims ?? [];

const MODEL_2D: Claim = {
  text: 'A 2D vetület egyszerűsít: a kulcscsont merev testként, a szegycsont–kulcscsonti ízület körül fordul, a lapocka a vállcsúcs–kulcscsonti ízület körül. A lapockaemelő izom nyaki eredése helyben marad, a lapockai tapadása a lapockával mozog. A lapocka belső–külső rotációja és billenése nem látszik. A szögek szemléltető modellértékek; az ábra nem mutat mért izomhosszt, erőt, nyomatékot vagy EMG-aktivitást.',
  evidence: 'educational-model',
  sourceIds: []
};

export const lsElevation: MotionDefinition = {
  id: 'ls-elevation',
  muscleId: M,
  movementId: 'scapular-elevation',
  name: { hu: 'A lapocka emelése', en: 'Scapular elevation', la: 'Elevatio scapulae' },
  viewId: 'posterior-girdle',
  viewBox: BOX,
  startPose: { clavicleElevation: -4, scapularUpwardRotation: 0, shoulderAbduction: 12 },
  endPose: { clavicleElevation: 12, scapularUpwardRotation: 0, shoulderAbduction: 12 },
  durationMs: 2800,
  description:
    'Hátulnézet. A lapockaemelő izom a nyaki csigolyák harántnyúlványaitól a lapocka felső szögéhez fut, és a felső szöget húzza felfelé. A lapocka a vállövvel együtt emelkedik: a kulcscsont laterális vége a szegycsont–kulcscsonti ízület körül felfelé fordul, a felkar követi. A csuklyásizom felső része eközben a kulcscsonton és a vállcsúcson keresztül emel; a két izom együtt dolgozik.',
  resistance:
    'Szemléltetett terhelés: a kézben tartott súly lefelé húzza a vállövet (pl. vállvonogatás súlyzóval), a fej és a nyak rögzített. Ha a vállöv rögzített, az izom a nyakat hajlítja oldalra és forgatja – ezt az Anatómia oldal „Nyak” része írja le.',
  contraction: {
    concentric: {
      summary: 'A lapockaemelő izom aktív és rövidül – a lapocka felső szöge a teher ellenében emelkedik.',
      detail: 'A modell feltevése: a nyaki eredés rögzített, a lapockai tapadás közeledik hozzá; a csuklyásizom felső része a kulcscsonton keresztül segít.'
    },
    eccentric: {
      summary: 'A lapockaemelő izom aktív és hosszabbodik – a teher kontrolláltan visszaengedi a lapockát.',
      detail: 'A kézben tartott súly lefelé húzza a vállövet; a modell szerint az aktív emelők ezt a süllyedést fékezik.'
    },
    isometric: {
      summary: 'A lapockaemelő izom aktívan tartja a megemelt lapockát; a helyzet és a hossz közel változatlan.',
      detail: 'Feltételezett aktív tartás a teher ellenében, például a vállvonogatás felső helyzetének megtartásakor.'
    }
  },
  roles: rolesFor('scapular-elevation'),
  regionNotes: [],
  claims: [...detailClaims('scapular-elevation'), ...levatorScapulae.functionSections![0]!.claims.slice(1, 2), MODEL_2D]
};

export const lsDownwardRotation: MotionDefinition = {
  id: 'ls-downward-rotation',
  muscleId: M,
  movementId: 'scapular-downward-rotation',
  name: { hu: 'A lapocka lefelé rotációja a kar lehúzásakor', en: 'Scapular downward rotation while pulling the arm down' },
  viewId: 'posterior-girdle',
  viewBox: [175, -185, 760, 755],
  extraViews: [
    {
      viewId: 'posterior-girdle',
      mapPose: (pose) => pose,
      viewBox: [280, 0, 275, 345],
      note: 'Vállövi közelkép. Kövesd a lapocka felső szögét és az alsó szöget. A teljes kar a fő nézetben látható.'
    }
  ],
  // Kiinduló helyzet: oldalra emelt kar, felfelé rotált lapocka (az izom megnyúlt); véghelyzet: a kar a test
  // mellett, a lapocka nyugalmi helyzetben (az izom rövidebb).
  startPose: { clavicleElevation: 8, scapularUpwardRotation: 24, shoulderAbduction: 88 },
  endPose: { clavicleElevation: 0, scapularUpwardRotation: 0, shoulderAbduction: 12 },
  durationMs: 3400,
  // Csak a lapockaemelő izom, a rombuszizmok és a csuklyásizom rajzolódik ki: a nagy lapockarotációnál a
  // többi hátizom merev keretekhez kötött kontúrja torzulna.
  drawnMuscleIds: [M, 'muscle-rhomboids', 'muscle-trapezius'],
  description:
    'Hátulnézet, oldalra emelt karból a kar lehúzása a test mellé. A lapocka visszafordul: az ízületi árok lefelé néz, az alsó szög a gerinc felé, a felső szög felfelé-befelé mozdul, a kulcscsont süllyed. A lapockaemelő izom a felső szöget húzza a nyak felé, a rombuszizmok a belső szélt felfelé-befelé, a kis mellizom (elölről, itt nem látszik) a hollócsőrnyúlványt lefelé. A kar lehúzását a vállízület izmai (pl. a széles hátizom) végzik – a lapockaemelő izom ezt a lapocka helyzetén keresztül, közvetve segíti.',
  resistance:
    'Szemléltetett terhelés: felülről húzó ellenállás (pl. csigás lehúzás), amely a kart és a lapockát felfelé rotált helyzet felé húzza. Terhelés nélküli leengedésnél a kar súlya maga is lefelé rotálná a lapockát; ekkor a mozgást inkább a felfelé rotálók fékezik.',
  contraction: {
    concentric: {
      summary: 'A lapockaemelő izom aktív és rövidül – a lapocka az ellenállással szemben lefelé fordul.',
      detail: 'A modell feltevése: a lefelé rotálók (lapockaemelő izom, rombuszizmok, kis mellizom) a felülről húzó erő ellenében fordítják vissza a lapockát, miközben a vállízület izmai lehúzzák a kart.'
    },
    eccentric: {
      summary: 'A lapockaemelő izom aktív és hosszabbodik – az ellenállás kontrolláltan viszi vissza a kart és a lapockát felfelé rotált helyzetbe.',
      detail: 'A felülről húzó erő a kart emeli és a lapockát felfelé fordítja; a modell szerint az aktív lefelé rotálók ezt fékezik. A rajz a csontok ellenkező irányú mozgását mutatja.'
    },
    isometric: {
      summary: 'A lapockaemelő izom aktívan tartja a lapocka helyzetét a húzó erővel szemben; a hossz közel változatlan.',
      detail: 'Feltételezett aktív tartás, például a lehúzás alsó helyzetének megtartásakor.'
    }
  },
  roles: rolesFor('scapular-downward-rotation'),
  regionNotes: [],
  claims: [
    ...detailClaims('scapular-downward-rotation'),
    {
      text: 'A StatPearls a lefelé rotálók között a csuklyásizom leszálló rostjait is felsorolja; ezt nem vesszük át, mert a kineziológiai leírásban a felső rész a felfelé rotációban vesz részt. Az animáció ezért a csuklyásizmot nem jelöli lefelé rotálóként.',
      evidence: 'educational-model',
      sourceIds: [SPL, NEU]
    },
    {
      text: 'A kiinduló helyzet a csuklyásizom felfelé rotációs animációjának véghelyzete: 8° kulcscsont-emelkedés, 24° lapockafordulás a kulcscsonthoz és 88° felkaremelés a lapockához képest. A véghelyzet a nyugalmi helyzet; a nyugalmi helyzeten túli lefelé rotációt az animáció nem mutatja. Szemléltető beállítások, nem mért pálya.',
      evidence: 'educational-model',
      sourceIds: []
    },
    MODEL_2D
  ]
};

export const levatorScapulaeMotions: MotionDefinition[] = [lsElevation, lsDownwardRotation];
