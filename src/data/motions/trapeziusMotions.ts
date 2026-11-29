import type { Claim, JointMovementId, MotionDefinition } from '../../types';
import { trapezius } from '../muscles/trapezius';

/**
 * A csuklyásizom vállövi mozgásai a mozgó vállövű hátulnézetben (`posterior-girdle`): a kulcscsont
 * a szegycsont–kulcscsonti ízület körül fordul (`clavicleElevation`), a lapocka a kulcscsonthoz
 * kötve a vállcsúcs–kulcscsonti ízület körül (`scapularUpwardRotation`), a retrakciót a vállöv
 * vízszintes eltolása szemlélteti (`girdleRetraction`). A szerepek és a mozgásleírások az Anatómia
 * oldal adataiból (`trapezius.roles`, `trapezius.movementDetails`) származnak, így a két modul
 * ugyanazt állítja. A szögek és az eltolás szemléltető modellértékek.
 */
const M = 'muscle-trapezius';
const DES = 'muscle-trapezius-descending';
const TRA = 'muscle-trapezius-transverse';
const ASC = 'muscle-trapezius-ascending';
const NEU = 'neumann-kinesiology';
/** A vizsgált (jobb) oldal: a vállöv, a gerinc középvonala és a felemelt kar is beleférjen. */
const BOX: [number, number, number, number] = [150, -130, 470, 580];

const rolesFor = (movementId: JointMovementId) => trapezius.roles.filter((r) => r.movementId === movementId);
const detailClaims = (movementId: JointMovementId): Claim[] => trapezius.movementDetails?.find((d) => d.movementId === movementId)?.claims ?? [];

const MODEL_2D: Claim = {
  text: 'A 2D vetület egyszerűsít: a kulcscsont merev testként, a szegycsont–kulcscsonti ízület körül fordul, a lapocka a vállcsúcs–kulcscsonti ízület körül; a kulcscsont hossztengely körüli forgása, a lapocka belső–külső rotációja és billenése nem látszik. A szögek szemléltető modellértékek; az ábra nem mutat mért izomhosszt, erőt, nyomatékot vagy EMG-aktivitást.',
  evidence: 'educational-model',
  sourceIds: []
};

export const trapElevation: MotionDefinition = {
  id: 'trap-elevation',
  muscleId: M,
  movementId: 'scapular-elevation',
  relatedMovementIds: ['clavicular-elevation'],
  name: { hu: 'A vállöv és a kulcscsont emelése', en: 'Elevation of the shoulder girdle and clavicle', la: 'Elevatio' },
  viewId: 'posterior-girdle',
  viewBox: BOX,
  startPose: { clavicleElevation: -4, scapularUpwardRotation: 0, shoulderAbduction: 12 },
  endPose: { clavicleElevation: 12, scapularUpwardRotation: 0, shoulderAbduction: 12 },
  durationMs: 2800,
  targetIds: [DES],
  description:
    'Hátulnézet. A kulcscsont laterális vége a szegycsont–kulcscsonti ízület körül felfelé fordul, a lapocka – a vállcsúcs–kulcscsonti kapcsolaton át – vele együtt emelkedik, a felkar követi. A felső (leszálló) rész a kulcscsont laterális harmadán és a vállcsúcs közelében húz felfelé; a lapocka felső szögét a lapockaemelő izom emeli.',
  resistance:
    'Szemléltetett terhelés: a kézben tartott súly lefelé húzza a vállövet (pl. vállvonogatás súlyzóval), a fej és a nyak rögzített. Ha a vállöv rögzített, ugyanez a rész a fejet és a nyakat mozgathatja – ezt az Anatómia oldal „Fej és nyak” része írja le.',
  contraction: {
    concentric: {
      summary: 'A felső rész aktív és rövidül – a vállöv a teher ellenében emelkedik.',
      detail: 'A modell feltevése: a felső rész a kulcscsont laterális harmadát és a vállcsúcsot húzza felfelé; a kulcscsont a szegycsont–kulcscsonti ízületben emelkedik, a lapocka vele együtt mozog.'
    },
    eccentric: {
      summary: 'A felső rész aktív és hosszabbodik – a teher kontrolláltan visszaengedi a vállövet.',
      detail: 'A kézben tartott súly lefelé húzza a vállövet; a modell szerint az aktív felső rész ezt a süllyedést fékezi (kontrollált visszaengedés).'
    },
    isometric: {
      summary: 'A felső rész aktívan tartja a megemelt vállövet; a helyzet és a hossz közel változatlan.',
      detail: 'Feltételezett aktív tartás a teher ellenében, például a vállvonogatás felső helyzetének megtartásakor.'
    }
  },
  roles: rolesFor('scapular-elevation'),
  regionNotes: [
    { regionId: DES, text: 'A fő hozzájáruló rész: a kulcscsont laterális harmadán és a vállcsúcs közelében húz felfelé.' },
    { regionId: TRA, text: 'Rostjai közel vízszintesek – az emelésben nem ez a fő irány.' },
    { regionId: ASC, text: 'Felfelé-oldalra futó rostjai a lapockatövis mediális végét lefelé húzzák: a süllyesztés irányába hatnak (antagonista nyomatékirány).' }
  ],
  claims: [...detailClaims('scapular-elevation'), ...detailClaims('clavicular-elevation').slice(0, 1), MODEL_2D]
};

export const trapRetraction: MotionDefinition = {
  id: 'trap-retraction',
  muscleId: M,
  movementId: 'scapular-retraction',
  name: { hu: 'A lapocka hátrahúzása (retrakció)', en: 'Scapular retraction', la: 'Retractio scapulae' },
  viewId: 'posterior-girdle',
  viewBox: BOX,
  startPose: { girdleRetraction: -6, shoulderAbduction: 12 },
  endPose: { girdleRetraction: 14, shoulderAbduction: 12 },
  durationMs: 2800,
  targetIds: [TRA],
  description:
    'Hátulnézet. A lapocka a mellkasfal mentén a gerinc felé mozdul, vele a kulcscsont laterális vége és a felkar. A középső (haránt) rész közel vízszintes rostjai a vállcsúcsot és a lapockatövist húzzák a gerinc felé. A valódi mozgás térbeli: a kulcscsont a szegycsont–kulcscsonti ízületben hátrafelé fordul, a lapocka el is fordulhat – az ábra ezt egyszerű vízszintes eltolással szemlélteti.',
  resistance: 'Szemléltetett terhelés: elölről, előre húzó erő (pl. kábel vagy súly), amely a vállat a gerinctől el, előre húzza.',
  contraction: {
    concentric: {
      summary: 'A középső rész aktív és rövidül – a lapocka a gerinc felé mozdul.',
      detail: 'A modell feltevése: a középső rész és a rombuszizmok a lapockát az előre húzó erő ellenében a gerinc felé viszik.'
    },
    eccentric: {
      summary: 'A középső rész aktív és hosszabbodik – az előre húzó erő kontrolláltan távolítja a lapockát a gerinctől.',
      detail: 'Az elölről húzó erő a vállat előre-oldalra viszi; a modell szerint az aktív középső rész ezt a mozgást fékezi.'
    },
    isometric: {
      summary: 'A középső rész aktívan tartja a hátrahúzott lapockát; a helyzet közel változatlan.',
      detail: 'Feltételezett aktív tartás az előre húzó erő ellenében.'
    }
  },
  roles: rolesFor('scapular-retraction'),
  regionNotes: [
    { regionId: TRA, text: 'A fő hozzájáruló rész: közel vízszintes rostjai a retrakció irányába húznak.' },
    { regionId: ASC, text: 'Gray (1918) szerint a rombuszizmokkal és a középső résszel együtt a retrakcióban is részt vesz.' },
    { regionId: DES, text: 'Rostjai lefelé-oldalra futnak; a retrakcióban nem ez a fő irány.' }
  ],
  claims: [
    ...detailClaims('scapular-retraction'),
    {
      text: 'A rombuszizmok a lapocka alsó szögét hátra és felfelé húzzák; a retrakcióban a középső és alsó csuklyásizommal együtt dolgoznak. A szerepkiosztás a szemléltetett, elölről húzó terhelésre vonatkozik.',
      evidence: 'educational-model',
      sourceIds: ['grays-1918', NEU]
    },
    {
      text: 'Az ábra a retrakciót a vállöv egyszerű, vízszintes eltolásával mutatja; a kulcscsont hátrafordulása és a lapocka elfordulása nem látszik.',
      evidence: 'educational-model',
      sourceIds: []
    },
    MODEL_2D
  ]
};

export const trapDepression: MotionDefinition = {
  id: 'trap-depression',
  muscleId: M,
  movementId: 'scapular-depression',
  name: { hu: 'A lapocka és a vállöv süllyesztése kéztámaszban', en: 'Depression of the scapula and shoulder girdle in hand support', la: 'Depressio' },
  viewId: 'posterior-girdle',
  viewBox: BOX,
  startPose: { clavicleElevation: 10, scapularUpwardRotation: 0, shoulderAbduction: 12 },
  endPose: { clavicleElevation: -6, scapularUpwardRotation: 0, shoulderAbduction: 12 },
  durationMs: 2800,
  targetIds: [ASC],
  description:
    'Hátulnézet, a vállöv törzshöz viszonyított elmozdulása. Rögzített kéztámaszban (pl. támasz korláton, nyújtott könyökkel) a testsúly a vállövet a fül felé tolja; a süllyesztők a vállövet a törzshöz képest lefelé húzzák. A valóságban a kéz rögzített, ezért a törzs emelkedik – az ábra a törzset tartja helyben. Az alsó (felszálló) rész a lapockatövis mediális végét húzza lefelé; mellette a kis mellizom és – a felkarcsonton át – a széles hátizom is részt vehet.',
  resistance: 'Szemléltetett terhelés: kéztámaszban a testsúly felfelé tolja a vállövet (a vállak a fül felé emelkednének).',
  contraction: {
    concentric: {
      summary: 'Az alsó rész aktív és rövidül – a vállöv a törzshöz képest lefelé mozdul (a test megemelkedik).',
      detail: 'A modell feltevése: a süllyesztők (köztük az alsó rész) a testsúly ellenében húzzák lefelé a vállövet.'
    },
    eccentric: {
      summary: 'Az alsó rész aktív és hosszabbodik – a testsúly kontrolláltan emeli a vállövet a fül felé.',
      detail: 'A testsúly felfelé tolja a vállövet (a test lejjebb kerül); a modell szerint az aktív süllyesztők ezt fékezik.'
    },
    isometric: {
      summary: 'Az alsó rész aktívan tartja a süllyesztett vállövet; a helyzet közel változatlan.',
      detail: 'Feltételezett aktív tartás támaszban, „lent tartott” vállakkal.'
    }
  },
  roles: rolesFor('scapular-depression'),
  regionNotes: [
    { regionId: ASC, text: 'Ebben a helyzetben a vállöv süllyesztésében vesz részt – nem kizárólagos fő mozgató: a kis mellizom és a széles hátizom is hozzájárulhat.' },
    { regionId: DES, text: 'A vállöv emelésének irányába hat (antagonista nyomatékirány).' },
    { regionId: TRA, text: 'Közel vízszintes rostjai a süllyesztésben nem a fő irányba húznak.' }
  ],
  claims: [...detailClaims('scapular-depression'), MODEL_2D]
};

export const trapUpwardRotation: MotionDefinition = {
  id: 'trap-upward-rotation',
  muscleId: M,
  movementId: 'scapular-upward-rotation',
  name: { hu: 'A lapocka felfelé rotációja karemelés közben', en: 'Scapular upward rotation during arm elevation' },
  viewId: 'posterior-girdle',
  viewBox: [175, -185, 760, 755],
  extraViews: [
    {
      viewId: 'posterior-girdle',
      mapPose: (pose) => pose,
      viewBox: [280, 0, 275, 345],
      note: 'Vállövi közelkép. Kövesd a vállcsúcsot és a lapocka alsó szögét. A teljes kar a fő nézetben látható.'
    }
  ],
  startPose: { clavicleElevation: 0, scapularUpwardRotation: 0, shoulderAbduction: 12 },
  endPose: { clavicleElevation: 8, scapularUpwardRotation: 24, shoulderAbduction: 88 },
  durationMs: 3400,
  targetIds: [DES, ASC],
  // Csak a csuklyásizom rajzolódik ki: a 24°-os lapockarotációnál és a vízszintesig emelt karnál a többi
  // hátizom (széles hátizom, görgetegizmok, tövis alatti izom, deltaizom, háromfejű karizom) merev
  // keretekhez kötött kontúrja szétnyúlna, és nem létező izomfoltokat rajzolna.
  drawnMuscleIds: [M],
  contractionTypes: ['concentric', 'eccentric'],
  description:
    'Hátulnézet, karemelés oldalra. Három mozgás együtt: a felkar a vállízületben emelkedik, a lapocka a mellkason felfelé fordul (az ízületi árok felfelé néz, az alsó szög oldalra mozdul), a kulcscsont a szegycsont–kulcscsonti ízületben emelkedik. A felső rész a kulcscsonton és a vállcsúcson keresztül, az alsó rész a lapockatövis mediális végén át fordítja a lapockát; az elülső fűrészizom az alsó szöget viszi oldalra-előre. A felkar emelését a vállízület izmai (pl. deltaizom) végzik – a csuklyásizom ezt csak a lapocka helyzetén keresztül, közvetve segíti.',
  resistance: 'Szemléltetett terhelés: a kar súlya (gravitáció), amely a lapockát lefelé rotáló irányba fordítaná.',
  contraction: {
    concentric: {
      summary: 'Karemeléskor az ízületi árok felfelé fordul, a lapocka alsó szöge oldalra mozdul.',
      detail: 'A felső rész a kulcscsonton keresztül járul hozzá a vállöv emeléséhez. Az alsó rész a lapockatövis mediális végére hat, miközben az elülső fűrészizom az alsó szöget előre és oldalra vezeti. A középső részhez nem rendelünk működési típust. A lejátszás címkéje a szemléltetett mozgásirányt jelöli, az egyes rostcsoportok hosszváltozását nem becsüljük.'
    },
    eccentric: {
      summary: 'A kar kontrollált leengedésekor a lapocka és a kulcscsont visszatér a kiinduló helyzet felé.',
      detail: 'A modellben a kar súlya a leengedés irányába hat. A felfelé rotációhoz hozzájáruló izmok fékezhetik a visszafordulást. A rajz a csontok ellenkező irányú mozgását mutatja.'
    },
    isometric: { summary: 'Ennél a mozgásnál nem szemléltetjük.', detail: '' }
  },
  roles: rolesFor('scapular-upward-rotation'),
  regionNotes: [
    { regionId: DES, text: 'A kulcscsont laterális harmadán és a vállcsúcson keresztül hat: a kulcscsont emelkedik, a vállcsúcs vele együtt felfelé mozdul.' },
    { regionId: ASC, text: 'A lapockatövis mediális végét húzza lefelé és befelé – közvetlenül a lapockán hat.' },
    { regionId: TRA, text: 'Forráskülönbség: Gray (1918) szerint a rotációban is részt vesz, a modern leírás inkább stabilizálónak tartja; ezért az animáció nem rendel hozzá működési típust.' }
  ],
  claims: [
    ...detailClaims('scapular-upward-rotation'),
    {
      text: 'Karemeléskor (12 fő, csontba rögzített szenzorokkal mérve) a kulcscsont emelkedik, hátrahúzódik és hátrafelé forog; a lapocka a kulcscsonthoz képest felfelé és befelé fordul, és hátrabillen; a felkar a vállízületben emelkedik és kifelé forog. A vizsgálat kinematikai: izomaktivitásra nem következtethetünk belőle.',
      evidence: 'documented-observation',
      sourceIds: ['ludewig-2009']
    },
    {
      text: 'A véghelyzetben a kar kb. 120°-ra emelkedik a törzshöz képest. Ebben a 2D modellben a beállított szögek összeadódnak: 8° a kulcscsont emelkedése, 24° a lapocka kulcscsonthoz viszonyított fordulása, 88° a felkar lapockához viszonyított emelése. A lapocka így 32°-ot fordul a mellkashoz képest. Ezek szemléltető beállítások; a valódi arány a mozgás során változik.',
      evidence: 'educational-model',
      sourceIds: []
    },
    MODEL_2D
  ]
};

export const trapeziusMotions: MotionDefinition[] = [trapElevation, trapRetraction, trapDepression, trapUpwardRotation];
