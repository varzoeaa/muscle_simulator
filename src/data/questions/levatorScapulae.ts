import type { AnatomicalViewId, Flashcard, StudyQuestion } from '../../types';

/**
 * A lapockaemelő izom tanulókártyái és feladatai. Minden feladat az alkalmazásban már megjelenő,
 * forrással ellátott tartalomra épül: az Anatómia modul adatlapjára (Gray 1918, StatPearls
 * „Levator Scapulae Muscles”, Neumann), a Biomechanika modul két mozgására és a Gyakorlatok modul
 * két gyakorlatára (NSCA). EMG-állítás nincs, mert ilyen vizsgálatot nem ellenőriztünk.
 */
const M = 'muscle-levator-scapulae';
const G = 'grays-1918';
const SPL = 'statpearls-levator-scapulae';
const ANAT = [G, SPL];
const KIN = ['neumann-kinesiology'];
const TECH = ['nsca-essentials'];
const DES = 'muscle-trapezius-descending';
const TRA = 'muscle-trapezius-transverse';
const ASC = 'muscle-trapezius-ascending';
const SA_PARTS = ['muscle-serratus-anterior-superior', 'muscle-serratus-anterior-intermediate', 'muscle-serratus-anterior-inferior'];

const mc = (id: string, topic: StudyQuestion['topic'], prompt: string, options: string[], correct: number, explanation: string, sourceIds: string[], relatedPath: string): StudyQuestion => ({
  id,
  muscleId: M,
  topic,
  type: 'multiple-choice',
  prompt,
  options: options.map((text, i) => ({ id: String.fromCharCode(97 + i), text })),
  correctOptionId: String.fromCharCode(97 + correct),
  explanation,
  sourceIds,
  relatedPath
});

const fill = (id: string, topic: StudyQuestion['topic'], text: string, options: string[], answer: string, explanation: string, sourceIds: string[], relatedPath: string): StudyQuestion => ({
  id,
  muscleId: M,
  topic,
  type: 'fill-blank',
  prompt: 'Egészítsd ki a mondatot!',
  text,
  options,
  answer,
  explanation,
  sourceIds,
  relatedPath
});

const match = (id: string, topic: StudyQuestion['topic'], prompt: string, pairs: [string, string][], explanation: string, sourceIds: string[], relatedPath: string): StudyQuestion => ({
  id,
  muscleId: M,
  topic,
  type: 'matching',
  prompt,
  pairs: pairs.map(([left, right], i) => ({ id: `p${i + 1}`, left, right })),
  explanation,
  sourceIds,
  relatedPath
});

const diagram = (
  id: string,
  topic: StudyQuestion['topic'],
  task: 'muscle' | 'origin' | 'insertion',
  viewId: AnatomicalViewId,
  prompt: string,
  correctStructureIds: string[],
  selectableStructureIds: string[],
  explanation: string,
  sourceIds: string[],
  relatedPath: string
): StudyQuestion => ({ id, muscleId: M, topic, type: 'diagram-identify', task, viewId, prompt, correctStructureIds, selectableStructureIds, explanation, sourceIds, relatedPath });

/* ------------------------------------------------------------------ */
/* Tanulókártyák                                                       */
/* ------------------------------------------------------------------ */

export const lsFlashcards: Flashcard[] = [
  { id: 'fc-ls-name', muscleId: M, topic: 'name', front: 'Lapockaemelő izom – angol és latin név? Mit jelent a név?', back: 'Levator scapulae – Musculus levator scapulae. A „levare” latinul emelni: az izom fő működése a lapocka emelése.', sourceIds: ['fipat-ta2', SPL] },
  { id: 'fc-ls-shape', muscleId: M, topic: 'regions', front: 'Hol fekszik a lapockaemelő izom, és mi takarja?', back: 'A nyak hátsó és oldalsó részén. Felső részét a fejbiccentő izom, alsó részét a csuklyásizom takarja; a nyak hátsó háromszögének alját alkotja. Külön elnevezett részei nincsenek.', sourceIds: [SPL] },
  { id: 'fc-ls-origin', muscleId: M, topic: 'origin', front: 'Hol ered a lapockaemelő izom?', back: 'Ínas nyúlványokkal az atlasz és az axis (C1–C2) harántnyúlványáról, valamint a C3 és C4 harántnyúlványának hátsó gumójáról.', sourceIds: ANAT },
  { id: 'fc-ls-insertion', muscleId: M, topic: 'insertion', front: 'Hol tapad a lapockaemelő izom?', back: 'A lapocka belső szélén, a felső szög és a lapockatövis tövénél lévő sima, háromszögletű felszín között.', sourceIds: ANAT },
  { id: 'fc-ls-innervation', muscleId: M, topic: 'innervation', front: 'Mi idegzi be a lapockaemelő izmot?', back: 'Gray (1918): a 3. és 4. nyaki ideg, gyakran a lapocka háti idegének ágával. StatPearls: jellemzően a lapocka háti ideg (C4–C5), emellett a C3–C4 a nyaki fonatból. Mindkét leírást tanítjuk.', sourceIds: ANAT },
  { id: 'fc-ls-function', muscleId: M, topic: 'function', front: 'Melyek a lapockaemelő izom funkciói?', back: 'Rögzített fej mellett a lapocka felső szögét emeli; részt vesz a lapocka lefelé rotációjában. Rögzített vállöv mellett a nyakat az azonos oldal felé hajlítja és forgatja, és segít a feszítésében.', sourceIds: ANAT },
  { id: 'fc-ls-joints', muscleId: M, topic: 'joints', front: 'Mely ízületekre hat a lapockaemelő izom?', back: 'Közvetlenül a lapocka-mellkasi kapcsolatra; a lapocka mozgásán keresztül közvetve a vállcsúcs–kulcscsonti és a szegycsont–kulcscsonti ízületre. A felkarcsonton nem tapad.', sourceIds: [...ANAT, ...KIN] },
  { id: 'fc-ls-roles', muscleId: M, topic: 'roles', front: 'Lefelé rotáció: kik a lapockaemelő társai, és kik az antagonisták?', back: 'Agonisták: a lapockaemelő izom, a rombuszizmok és a kis mellizom. Antagonisták: a csuklyásizom felső és alsó része és az elülső fűrészizom (a felfelé rotálók).', sourceIds: [SPL, ...KIN] },
  { id: 'fc-ls-source-diff', muscleId: M, topic: 'roles', front: 'Melyik StatPearls-állítást nem vette át az alkalmazás a lefelé rotációról?', back: 'Hogy a csuklyásizom leszálló rostjai is lefelé rotálnak. A kineziológiai leírásban a felső rész a felfelé rotációban vesz részt.', sourceIds: [SPL, ...KIN] },
  { id: 'fc-ls-stab', muscleId: M, topic: 'stabilization', front: 'Miért fontosak a lapocka izmai a stabilitásban?', back: 'A lapockát nem rögzíti szalag a mellkashoz: helyzetét a rajta tapadó izmok – köztük a lapockaemelő – dinamikusan stabilizálják.', sourceIds: [SPL] },
  { id: 'fc-ls-blood', muscleId: M, topic: 'stabilization', front: 'Honnan kapja a vérellátását a lapockaemelő izom?', back: 'Főként a lapocka háti artériából (a nyaki haránt artéria mély ága); ennek eredését a szakirodalom eltérően írja le.', sourceIds: [SPL] },
  { id: 'fc-ls-syndrome', muscleId: M, topic: 'stabilization', front: 'Mi a lapockaemelő-szindróma?', back: 'Nyomásérzékenység a lapocka felső-belső szögénél; az izmot nyújtó mozdulatok fokozzák a panaszt.', sourceIds: [SPL] },
  { id: 'fc-ls-variants', muscleId: M, topic: 'regions', front: 'Milyen változatai vannak a lapockaemelő izomnak (Gray 1918)?', back: 'A csigolyai eredések száma változó; nyúlvány érheti a nyakszirtcsontot vagy a csecsnyúlványt, a csuklyásizmot, a lépcsőizmokat, az elülső fűrészizmot vagy az 1–2. bordát; több részre is oszolhat.', sourceIds: [G] },
  { id: 'fc-ls-pulldown', muscleId: M, topic: 'exercise', front: 'Csigás lehúzásnál mit csinál a lapockaemelő izom?', back: 'A lapocka lefelé rotációjában vesz részt (a rombuszizmokkal és a kis mellizommal). A fő mozgató a széles hátizom; a gyakorlat nem izolálja a lapockaemelőt.', sourceIds: [G, SPL, ...KIN] },
  { id: 'fc-ls-shrug-phases', muscleId: M, topic: 'contraction', front: 'Vállvonogatásnál hogyan dolgozik a lapockaemelő az emelés és a visszaengedés alatt?', back: 'Emeléskor koncentrikusan (rövidül), fent izometriásan tart, visszaengedéskor excentrikusan fékez (szemléltető modell).', sourceIds: KIN }
];

/* ------------------------------------------------------------------ */
/* Feladatok                                                           */
/* ------------------------------------------------------------------ */

const BONES_POST = ['bone-skull', 'bone-vertebral-column', 'bone-ribs', 'bone-scapula', 'bone-clavicle', 'bone-humerus'];

export const lsQuestions: StudyQuestion[] = [
  /* --- Elnevezés --- */
  mc('q-ls-name-la', 'name', 'Mi a lapockaemelő izom latin neve?', ['Musculus levator scapulae', 'Musculus rhomboideus minor', 'Musculus trapezius', 'Musculus serratus anterior'], 0, 'A „levator” emelőt jelent, a „scapulae” a lapockára utal.', ['fipat-ta2', SPL], 'anatomia'),
  fill('q-ls-name-levare', 'name', 'A „levator” a latin „levare” igéből származik, jelentése: ___.', ['emelni', 'húzni', 'fordítani', 'süllyeszteni'], 'emelni', 'A név az izom fő működésére, a lapocka emelésére utal.', [SPL], 'anatomia'),
  match('q-ls-name-matching', 'name', 'Párosítsd a magyar nevet a latin névvel!', [['Lapockaemelő izom', 'M. levator scapulae'], ['Rombuszizmok', 'Mm. rhomboidei'], ['Csuklyásizom', 'M. trapezius'], ['Kis mellizom', 'M. pectoralis minor']], 'Mindegyik a lapocka helyzetét szabályozza; a lapockaemelő, a rombuszizmok és a kis mellizom a lefelé rotálók.', ['fipat-ta2'], 'anatomia'),
  mc('q-ls-name-angle', 'name', 'Gray (1918) melyik régi nevét is megadja a lapockaemelő izomnak?', ['Levator anguli scapulae', 'Elevator claviculae', 'Rhomboideus occipitalis', 'Serratus posticus'], 0, 'A „levator anguli scapulae” a lapocka szögének emelőjére utal: az izom a lapocka felső (mediális) szögét emeli.', [G], 'anatomia'),

  /* --- Eredés --- */
  mc('q-ls-origin', 'origin', 'Honnan ered a lapockaemelő izom?', ['A C1–C4 csigolyák harántnyúlványairól', 'A C7–T5 tövisnyúlványokról', 'Az 1–8. borda külső felszínéről', 'A nyakszirtcsont felső tarkóvonaláról'], 0, 'A tövisnyúlványokon a rombuszizmok és a csuklyásizom, a bordákon az elülső fűrészizom ered.', ANAT, 'anatomia'),
  mc('q-ls-origin-c34', 'origin', 'A C3 és C4 csigolyán a harántnyúlvány melyik részén ered?', ['A hátsó gumón', 'Az elülső gumón', 'A tövisnyúlvány csúcsán', 'A csigolyatesten'], 0, 'Gray (1918) és a StatPearls szerint a C3–C4 harántnyúlványának hátsó gumóján; az atlaszon és az axison a harántnyúlványon.', ANAT, 'anatomia'),
  fill('q-ls-origin-slips', 'origin', 'A lapockaemelő izom ___ nyúlványokkal ered a nyaki csigolyákon.', ['ínas', 'csontos', 'porcos', 'izmos'], 'ínas', 'Gray (1918): „tendinous slips” – ínas nyúlványok.', [G], 'anatomia'),
  mc('q-ls-origin-atlas', 'origin', 'Melyik két csigolyán ered még a C3–C4 mellett?', ['Az atlaszon és az axison (C1–C2)', 'A C5 és C6 csigolyán', 'A T1 és T2 csigolyán', 'A C7 és T1 csigolyán'], 0, 'Az eredés a felső négy nyaki csigolyára terjed ki.', ANAT, 'anatomia'),
  diagram('q-ls-diagram-origin', 'origin', 'origin', 'posterior', 'Hátulnézet: jelöld meg azt a csontos képletet, amelynek nyaki szakaszán a lapockaemelő izom ered!', ['bone-vertebral-column'], BONES_POST, 'A C1–C4 harántnyúlványok a gerincoszlop részei. A koponyán csak ritka változatként érhet nyúlvány (nyakszirtcsont, csecsnyúlvány).', ANAT, 'anatomia'),

  /* --- Tapadás --- */
  mc('q-ls-insertion', 'insertion', 'Hol tapad a lapockaemelő izom?', ['A lapocka belső szélén, a felső szög és a tövis töve között', 'A lapockatövis felső ajkán és a vállcsúcson', 'A lapocka alsó szögén', 'A hollócsőrnyúlványon'], 0, 'A vállcsúcson és a tövisen a csuklyásizom, a hollócsőrnyúlványon a kis mellizom tapad.', ANAT, 'anatomia'),
  fill('q-ls-insertion-angle', 'insertion', 'A tapadás felső határa a lapocka ___ szöge.', ['felső', 'alsó', 'oldalsó', 'elülső'], 'felső', 'Gray (1918) „mediális szögnek” nevezi; az izom ezt a szöget emeli.', ANAT, 'anatomia'),
  match('q-ls-insertion-matching', 'insertion', 'Párosítsd az izmot a lapockai tapadásával!', [['Lapockaemelő izom', 'Belső szél, a felső szög és a tövis töve között'], ['Csuklyásizom alsó része', 'A lapockatövis mediális végének gumója'], ['Kis mellizom', 'Hollócsőrnyúlvány']], 'A lapockaemelő a belső szél legfelső szakaszán tapad; a csuklyásizom a tövisen, a kis mellizom elöl, a hollócsőrnyúlványon.', [G, SPL, 'statpearls-pectoral'], 'anatomia'),
  mc('q-ls-insertion-humerus', 'insertion', 'Tapad-e a lapockaemelő izom a felkarcsonton?', ['Nem – ezért vállízületi mozgást nem végez', 'Igen, a nagy gumón', 'Igen, a kis gumón', 'Csak emelt karnál'], 0, 'A kar mozgását csak a lapocka helyzetén keresztül befolyásolja.', [...ANAT, ...KIN], 'anatomia'),
  diagram('q-ls-diagram-insertion', 'insertion', 'insertion', 'posterior', 'Hátulnézet: jelöld meg azt a csontot, amelyen a lapockaemelő izom tapad!', ['bone-scapula'], BONES_POST, 'A lapocka belső szélén, a felső szög és a tövis töve között tapad – sem a kulcscsonton, sem a felkarcsonton nem.', ANAT, 'anatomia'),

  /* --- Beidegzés --- */
  mc('q-ls-innerv-dsn', 'innervation', 'A StatPearls szerint melyik ideg látja el jellemzően a lapockaemelő izmot?', ['A lapocka háti ideg (n. dorsalis scapulae)', 'A járulékos ideg (XI. agyideg)', 'A hosszú mellkasi ideg', 'A lapocka feletti ideg'], 0, 'Ugyanez az ideg a rombuszizmokat is beidegzi. A járulékos ideg a csuklyásizmot, a hosszú mellkasi ideg az elülső fűrészizmot látja el.', [SPL], 'anatomia'),
  mc('q-ls-innerv-gray', 'innervation', 'Mit ír Gray (1918) a lapockaemelő izom beidegzéséről?', ['A 3. és 4. nyaki ideg látja el, gyakran a lapocka háti idegének ágával', 'Kizárólag a járulékos ideg', 'A hosszú mellkasi ideg', 'A C8–T1 gyökök'], 0, 'A két forrás ugyanazt a két idegforrást nevezi meg eltérő hangsúllyal; az alkalmazás mindkettőt tanítja.', [G, SPL], 'anatomia'),
  fill('q-ls-innerv-shared', 'innervation', 'A lapocka háti ideg a lapockaemelő izom mellett a ___ is beidegzi.', ['rombuszizmokat', 'csuklyásizmot', 'elülső fűrészizmot', 'deltaizmot'], 'rombuszizmokat', 'A StatPearls és Gray (1918) szerint a rombuszizmok fő idege.', ANAT, 'anatomia'),
  match('q-ls-innerv-matching', 'innervation', 'Párosítsd az izmot a (fő) beidegző idegével!', [['Lapockaemelő izom', 'N. dorsalis scapulae (és C3–C4)'], ['Csuklyásizom', 'N. accessorius (XI.)'], ['Elülső fűrészizom', 'N. thoracicus longus']], 'A lapocka három mozgatója három különböző idegforrásból kap motoros beidegzést.', [SPL, 'statpearls-trapezius', 'statpearls-serratus'], 'anatomia'),

  /* --- Funkció --- */
  mc('q-ls-func-main', 'function', 'Mi a lapockaemelő izom fő működése?', ['A lapocka emelése (rögzített fej mellett a felső szöget emeli)', 'A lapocka protrakciója', 'A felkar távolítása', 'A könyök hajlítása'], 0, 'A StatPearls szerint a csuklyásizommal és a rombuszizmokkal együtt emeli a lapockát.', ANAT, 'biomechanika'),
  mc('q-ls-func-rotation', 'function', 'Melyik rotációban vesz részt a lapockaemelő izom?', ['A lefelé rotációban – az ízületi árok lefelé fordul', 'A felfelé rotációban', 'A felkar külső rotációjában', 'A felkar belső rotációjában'], 0, 'A felfelé rotációban antagonista; a felkart nem forgatja, mert nem tapad rajta.', [SPL, ...KIN], 'biomechanika'),
  mc('q-ls-func-neck', 'function', 'Mit tesz a lapockaemelő izom rögzített vállöv mellett (egyoldali működés)?', ['A nyakat az azonos oldal felé hajlítja és ugyanabba az irányba forgatja', 'A nyakat az ellenkező oldal felé hajlítja', 'A fejet előre hajlítja', 'A bordákat emeli'], 0, 'Gray (1918) és a StatPearls egyaránt leírja; a StatPearls a nyak feszítésében is segítőnek tartja.', ANAT, 'anatomia'),
  mc('q-ls-func-not', 'function', 'Melyik NEM funkciója a lapockaemelő izomnak?', ['A lapocka felfelé rotációja', 'A lapocka emelése', 'A lapocka lefelé rotációja', 'A nyak oldalra hajlítása'], 0, 'A felfelé rotációt a csuklyásizom és az elülső fűrészizom végzi; ebben a lapockaemelő antagonista.', [SPL, ...KIN], 'biomechanika'),
  match('q-ls-func-matching', 'function', 'Párosítsd a helyzetet a lapockaemelő izom hatásával!', [['Rögzített fej és nyak', 'A lapocka felső szögét emeli'], ['Rögzített vállöv', 'A nyakat oldalra hajlítja és forgatja'], ['Fej fölötti karból lehúzás', 'Lefelé rotálja a lapockát']], 'Hogy melyik vége mozog, az attól függ, melyik vége rögzített.', [...ANAT, ...KIN], 'biomechanika'),

  /* --- Érintett ízületek --- */
  mc('q-ls-joint-st', 'joints', 'Melyik kapcsolaton hat közvetlenül a lapockaemelő izom?', ['A lapocka-mellkasi kapcsolaton', 'A vállízületen', 'A könyökízületen', 'A szegycsont–kulcscsonti ízületen'], 0, 'A lapockán tapad, ezért a lapocka mellkashoz viszonyított mozgását végzi; a kulcscsonti ízületekre csak közvetve hat.', [...ANAT, SPL], 'anatomia'),
  mc('q-ls-joint-ligament', 'joints', 'Rögzíti-e szalag a lapockát a mellkashoz?', ['Nem – helyzetét a rajta tapadó izmok dinamikusan stabilizálják', 'Igen, a lapocka-mellkasi szalag', 'Igen, a kulcscsont-borda szalag', 'Csak gyermekkorban'], 0, 'A StatPearls szerint a lapockának nincs szalagos kapcsolata a mellkassal.', [SPL], 'anatomia'),
  fill('q-ls-joint-sc', 'joints', 'A lapocka emelésekor a kulcscsont laterális vége is emelkedik; ez a ___ ízületben jön létre.', ['szegycsont–kulcscsonti', 'vállcsúcs–kulcscsonti', 'váll', 'könyök'], 'szegycsont–kulcscsonti', 'A lapockaemelő izom a kulcscsonton nem tapad: ezt az ízületet csak közvetve érinti.', [...KIN, G], 'biomechanika'),
  mc('q-ls-joint-gh', 'joints', 'Hogyan befolyásolja a lapockaemelő izom a vállízületet?', ['Közvetve, a lapocka (az ízületi árok) helyzetén keresztül', 'Közvetlenül, a felkarcsonton tapadva', 'A felkart kifelé forgatja', 'Sehogy, mert a lapocka mozgása nem hat a vállízületre'], 0, 'A felkarcsonton nem tapad, ezért vállízületi mozgást nem végez.', [...KIN, G], 'anatomia'),

  /* --- Izomrészek --- */
  mc('q-ls-regions-parts', 'regions', 'Hány külön elnevezett része van a lapockaemelő izomnak?', ['Nincsenek külön elnevezett részei', 'Kettő', 'Három', 'Négy'], 0, 'Egységes izom; változatként azonban több részre is oszolhat (Gray 1918).', ANAT, 'anatomia'),
  mc('q-ls-regions-cover', 'regions', 'Mely izmok takarják a lapockaemelő izmot?', ['Felül a fejbiccentő izom, alul a csuklyásizom', 'A nagy mellizom', 'A deltaizom', 'A széles hátizom'], 0, 'Ezért a hátulnézeti ábrán mély rétegként, a csuklyásizom alatt jelenik meg.', [SPL], 'anatomia'),
  mc('q-ls-regions-triangle', 'regions', 'Melyik nyaki régió alját alkotja (részben) a lapockaemelő izom?', ['A nyak hátsó háromszögéét', 'A nyak elülső háromszögéét', 'A hónaljüreget', 'A szegycsont feletti árkot'], 0, 'A hátsó háromszöget elöl a fejbiccentő izom, hátul a csuklyásizom, alul a kulcscsont határolja.', [SPL], 'anatomia'),
  mc('q-ls-regions-variant', 'regions', 'Melyik a lapockaemelő izom leírt változata (Gray 1918)?', ['Nyúlvány a nyakszirtcsontra vagy a csecsnyúlványra, illetve az 1–2. bordára', 'Tapadás a felkarcsonton', 'Eredés a keresztcsonton', 'Két fej a könyöknél'], 0, 'A csigolyai eredések száma is változó, és az izom összenőhet az elülső fűrészizommal.', [G], 'anatomia'),

  /* --- Szerepek --- */
  match('q-ls-roles-down', 'roles', 'A lapocka lefelé rotációja: párosítsd az izmot a szerepével!', [['Lapockaemelő izom', 'Agonista'], ['Rombuszizmok', 'Agonista'], ['Csuklyásizom felső része', 'Antagonista'], ['Elülső fűrészizom', 'Antagonista']], 'A lefelé rotálókkal a felfelé rotáció erőpárja áll szemben. Szemléltető szerepkiosztás.', [SPL, ...KIN], 'biomechanika'),
  mc('q-ls-roles-elev', 'roles', 'A lapocka emelésében melyik felületes izom(rész) a lapockaemelő agonistatársa?', ['A csuklyásizom felső része', 'A csuklyásizom alsó része', 'A széles hátizom', 'A kis mellizom'], 0, 'A felső rész a kulcscsonton és a vállcsúcson, a lapockaemelő a lapocka felső szögén keresztül emel.', [G, SPL], 'biomechanika'),
  mc('q-ls-roles-elev-antag', 'roles', 'Melyik izom NEM antagonistája a lapocka emelésének?', ['A rombuszizmok', 'A csuklyásizom alsó része', 'A kis mellizom', 'A széles hátizom'], 0, 'A rombuszizmok az alsó szöget hátra és felfelé húzzák, ezért az emelésben szinergisták; a többi a vállöv süllyesztője.', [G, ...KIN], 'biomechanika'),
  mc('q-ls-roles-upward', 'roles', 'Milyen szerepe van a lapockaemelő izomnak a lapocka felfelé rotációjában?', ['Antagonista – a lefelé rotálók közé tartozik', 'Agonista', 'Szinergista', 'Stabilizáló, mindig izometriásan'], 0, 'Az antagonista címke a nyomaték irányát jelöli, nem biztos aktivitást.', [SPL, ...KIN], 'biomechanika'),
  mc('q-ls-roles-statpearls', 'roles', 'Miért nem jelöli az alkalmazás a csuklyásizom felső részét lefelé rotálónak, holott a StatPearls felsorolja?', ['Mert a kineziológiai leírásban a felső rész a felfelé rotációban vesz részt', 'Mert a csuklyásizomnak nincs felső része', 'Mert a felső rész a felkarcsonton tapad', 'Mert a StatPearls-fejezet nem foglalkozik a lapockával'], 0, 'Az adatlap ezt forráskülönbségként jelzi.', [SPL, ...KIN], 'biomechanika'),

  /* --- Stabilizáló működés --- */
  mc('q-ls-stab-dynamic', 'stabilization', 'Mi a lapockaemelő izom szerepe a lapocka stabilitásában?', ['A többi lapockaizommal együtt dinamikusan tartja a lapocka helyzetét', 'Szalagként rögzíti a lapockát a bordákhoz', 'A felkarcsontfejet húzza az ízületi árokba', 'Nincs szerepe'], 0, 'A lapockát nem rögzíti szalag a mellkashoz.', [SPL], 'anatomia'),
  mc('q-ls-stab-syndrome', 'stabilization', 'Mi jellemző a lapockaemelő-szindrómára?', ['Nyomásérzékenység a lapocka felső-belső szögénél, amit az izom nyújtása fokoz', 'A lapocka belső szélének elemelkedése fekvőtámaszban', 'A könyök zsibbadása', 'A felkar kifelé forgatásának gyengesége'], 0, 'A belső szél elemelkedése (mediális szárnyaslapocka) az elülső fűrészizom kiesésére jellemző.', [SPL, 'statpearls-serratus'], 'anatomia'),
  mc('q-ls-stab-eden', 'stabilization', 'Mi történik az Eden–Lange-műtétben?', ['Csuklyásizom-bénulásnál a lapockaemelő inát a vállcsúcsra helyezik át', 'Eltávolítják a lapockaemelő izmot', 'A lapockaemelőt a felkarcsontra varrják', 'A lapocka háti ideget átvágják'], 0, 'Az áthelyezett lapockaemelő a kiesett csuklyásizom működését pótolja.', [SPL], 'anatomia'),
  fill('q-ls-stab-iso', 'stabilization', 'Vállvonogatás felső helyzetének megtartásakor a lapockaemelő ___ működik.', ['izometriásan', 'koncentrikusan', 'excentrikusan', 'passzívan'], 'izometriásan', 'Aktív tartás, a hossz közel változatlan (szemléltető modell).', KIN, 'gyakorlatok'),

  /* --- Izomműködési típusok --- */
  mc('q-ls-contr-shrug-up', 'contraction', 'Vállvonogatásnál a súly emelésekor hogyan dolgozik a lapockaemelő?', ['Koncentrikusan – rövidül', 'Excentrikusan – hosszabbodik', 'Izometriásan', 'Nem aktív'], 0, 'A lapocka felső szöge (tapadás) a nyaki csigolyák (eredés) felé közeledik.', KIN, 'gyakorlatok'),
  mc('q-ls-contr-shrug-down', 'contraction', 'Vállvonogatásnál a visszaengedéskor hogyan dolgozik a lapockaemelő?', ['Excentrikusan – fékezve hosszabbodik', 'Koncentrikusan', 'Nem aktív, a súly szabadon esik', 'Izometriásan'], 0, 'A súly lefelé húz; az emelők aktívak maradnak és fékeznek (szemléltető modell).', KIN, 'gyakorlatok'),
  match('q-ls-contr-pulldown', 'contraction', 'Széles fogású csigás lehúzás: párosítsd a szakaszt a lapockaemelő működésével!', [['Lehúzás', 'Koncentrikus'], ['Megtartás lent', 'Izometriás'], ['Visszaengedés', 'Excentrikus']], 'Lehúzáskor a lapocka lefelé fordul (rövidül), visszaengedéskor a kábel húzását fékezi.', KIN, 'gyakorlatok'),
  mc('q-ls-contr-gravity', 'contraction', 'Terhelés nélkül, a kar saját súlyával leengedve melyik izomcsoport fékezi a lapocka visszafordulását?', ['Inkább a felfelé rotálók (excentrikusan)', 'Kizárólag a lapockaemelő, koncentrikusan', 'A könyökhajlítók', 'Egyik sem, a mozgás passzív és fékezetlen'], 0, 'A Biomechanika modul ezért felülről húzó ellenállást szemléltet a lapockaemelő koncentrikus munkájához.', KIN, 'biomechanika'),

  /* --- Gyakorlatok --- */
  mc('q-ls-ex-pulldown-main', 'exercise', 'Ki a széles fogású csigás lehúzás fő mozgatója?', ['A széles hátizom', 'A lapockaemelő izom', 'A csuklyásizom felső része', 'Az elülső fűrészizom'], 0, 'Gray (1918) szerint a széles hátizom a felkarcsontot lefelé és hátra húzza; a lapockaemelő a lapocka lefelé rotációjában vesz részt.', [G, SPL], 'gyakorlatok'),
  mc('q-ls-ex-isolation', 'exercise', 'Izolálja-e a csigás lehúzás a lapockaemelő izmot?', ['Nem – a lapocka helyzetén keresztül vesz részt, más izmokkal együtt', 'Igen, csak a lapockaemelő dolgozik', 'Igen, ha a rudat a tarkó mögé húzzuk', 'Nem, mert a lapockaemelő ilyenkor egyáltalán nem működhet'], 0, 'A lapockaemelő aktivitását ebben a gyakorlatban mérő vizsgálatot nem ellenőriztünk, ezért aktivitási szintet sem állítunk.', [G, SPL, ...KIN], 'gyakorlatok'),
  mc('q-ls-ex-shrug-role', 'exercise', 'Vállvonogatásnál milyen szerepe van a lapockaemelő izomnak?', ['A csuklyásizom felső részével együtt agonista – a lapockát emeli', 'Antagonista', 'A könyököt hajlítja', 'Csak a markolást segíti'], 0, 'A felső rész a kulcscsonton, a lapockaemelő a lapocka felső szögén keresztül emel.', [G, SPL], 'gyakorlatok'),
  mc('q-ls-ex-pulldown-mistake', 'exercise', 'Csigás lehúzásnál melyik hiba?', ['A vállak a fül felé húzódnak a lehúzás alatt', 'A rudat a mellkas felső része elé húzzuk', 'A könyök a törzs mellé halad', 'A rúd kontrolláltan emelkedik vissza'], 0, 'A többi válasz a helyes kivitelt írja le.', TECH, 'gyakorlatok'),
  match('q-ls-ex-matching', 'exercise', 'Párosítsd a gyakorlatot a lapocka mozgásával, amelyben a lapockaemelő dolgozik!', [['Vállvonogatás', 'Emelés'], ['Széles fogású csigás lehúzás', 'Lefelé rotáció']], 'Ugyanaz az izom két különböző lapockamozgásban agonista.', [...ANAT, ...KIN], 'gyakorlatok'),

  /* --- Izomfelismerés az ábrán --- */
  diagram('q-ls-diagram-posterior', 'recognition', 'muscle', 'posterior', 'Hátulnézet: kattints a lapockaemelő izomra!', [M], [M, 'muscle-rhomboids', DES, TRA, 'muscle-supraspinatus'], 'A nyakon, a középvonal mellett fut lefelé-oldalra a lapocka felső szögéig, a csuklyásizom felső része alatt.', ANAT, 'anatomia'),
  diagram('q-ls-diagram-rhomboids', 'recognition', 'muscle', 'posterior', 'Hátulnézet: kattints arra a mély izomra, amely a lapockaemelővel együtt lefelé rotálja a lapockát, és ugyanaz az ideg látja el!', ['muscle-rhomboids'], ['muscle-rhomboids', M, ...SA_PARTS, 'muscle-infraspinatus'], 'A rombuszizmok a lapocka belső széle és a gerinc között fekszenek; a lapocka háti ideg látja el őket.', [SPL, ...KIN], 'biomechanika'),
  diagram('q-ls-diagram-trap', 'recognition', 'muscle', 'posterior', 'Hátulnézet: kattints arra a felületes izomrészre, amely a lapockaemelővel együtt emeli a vállövet!', [DES], [DES, TRA, ASC, 'muscle-deltoid-posterior', 'muscle-infraspinatus'], 'A csuklyásizom felső része a kulcscsonton és a vállcsúcson keresztül emel.', [G, SPL], 'biomechanika'),
  diagram('q-ls-diagram-serratus', 'recognition', 'muscle', 'posterior', 'Hátulnézet: kattints arra a mély izomra, amely a felfelé rotációban a lapockaemelő antagonistája!', SA_PARTS, [...SA_PARTS, M, 'muscle-rhomboids', 'muscle-teres-major'], 'Az elülső fűrészizom a felfelé rotáció erőpárjának tagja; a lapockaemelő a lefelé rotálók közé tartozik.', [G, ...KIN], 'biomechanika')
];
