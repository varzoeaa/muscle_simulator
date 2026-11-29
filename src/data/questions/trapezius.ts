import type { AnatomicalViewId, Flashcard, StudyQuestion } from '../../types';

/**
 * A csuklyásizom tanulókártyái és feladatai. Minden feladat az alkalmazásban már megjelenő,
 * forrással ellátott tartalomra épül: az Anatómia modul adatlapjára (Gray 1918, StatPearls,
 * FIPAT, Moore, Neumann, Ludewig 2009), a Biomechanika modul mozgásaira és a Gyakorlatok modul
 * gyakorlataira (Ekstrom 2003, Hardwick 2006 – csak minőségileg, az eredeti protokollhoz kötve).
 */
const M = 'muscle-trapezius';
const G = 'grays-1918';
const SPT = 'statpearls-trapezius';
const ANAT = [G, SPT];
const KIN = ['neumann-kinesiology'];
const TECH = ['nsca-essentials'];
const DES = 'muscle-trapezius-descending';
const TRA = 'muscle-trapezius-transverse';
const ASC = 'muscle-trapezius-ascending';
const PARTS = [DES, TRA, ASC];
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

export const trFlashcards: Flashcard[] = [
  { id: 'fc-tr-name', muscleId: M, topic: 'name', front: 'Csuklyásizom – angol és latin név? Mi a három része latinul?', back: 'Trapezius – Musculus trapezius. Részei: pars descendens (felső), pars transversa (középső), pars ascendens (alsó).', sourceIds: ['fipat-ta2', G] },
  { id: 'fc-tr-shape', muscleId: M, topic: 'regions', front: 'Milyen alakú, és hol fekszik a csuklyásizom?', back: 'Lapos, háromszög alakú, felületes izom a tarkó, a nyak hátsó része és a felső hát felett. A két oldali izom együtt rombusz alakú: két szöge a vállaknál, egy a külső nyakszirti dudornál, egy a T12 tövisnyúlványánál van.', sourceIds: ANAT },
  { id: 'fc-tr-origin', muscleId: M, topic: 'origin', front: 'Hol ered a csuklyásizom?', back: 'A külső nyakszirti dudoron és a felső tarkóvonal mediális harmadán, a tarkószalagon, valamint a C7 és mind a 12 háti csigolya tövisnyúlványán és a tövisnyúlvány feletti szalagon.', sourceIds: ANAT },
  { id: 'fc-tr-insertion', muscleId: M, topic: 'insertion', front: 'Hol tapad a csuklyásizom?', back: 'A kulcscsont laterális harmadának hátsó szélén, a vállcsúcs mediális szélén és a lapockatövisen (a hátsó szél felső ajkán és a mediális vég gumóján).', sourceIds: ANAT },
  { id: 'fc-tr-parts', muscleId: M, topic: 'regions', front: 'Mit végez a felső, a középső és az alsó rész?', back: 'Felső: rögzített fej mellett a vállcsúcsot emeli. Középső: a lapockát a gerinc felé hátrahúzza. Alsó: segít a lapocka süllyesztésében. A felső és az alsó rész az elülső fűrészizommal felfelé rotálja a lapockát.', sourceIds: [G, SPT] },
  { id: 'fc-tr-innervation', muscleId: M, topic: 'innervation', front: 'Mi idegzi be a csuklyásizmot?', back: 'Motoros: a járulékos ideg (XI. agyideg). A C3–C4 nyaki ágak a StatPearls szerint főként érző és proprioceptív rostokat visznek.', sourceIds: [SPT, G, 'moore-coa'] },
  { id: 'fc-tr-joints', muscleId: M, topic: 'joints', front: 'Mely ízületekre hat a csuklyásizom?', back: 'A lapocka-mellkasi kapcsolatra, a vállcsúcs–kulcscsonti és a szegycsont–kulcscsonti ízületre. A felkarcsonton nem tapad, a vállízületre csak a lapocka helyzetén keresztül hat.', sourceIds: [G, ...KIN] },
  { id: 'fc-tr-force-couple', muscleId: M, topic: 'roles', front: 'Mely izmok alkotják a lapocka felfelé rotációjának erőpárját?', back: 'A csuklyásizom felső és alsó része és az elülső fűrészizom. Antagonisták: a rombuszizmok, a lapockaemelő izom és a kis mellizom (a lefelé rotálók).', sourceIds: [G, ...KIN] },
  { id: 'fc-tr-neck', muscleId: M, topic: 'function', front: 'Mit tesz a csuklyásizom felső része rögzített vállöv mellett?', back: 'Kétoldali működéssel a fejet és a nyakat hátrafelé húzza, egyoldali működéssel az azonos oldal felé hajlítja.', sourceIds: [G, SPT] },
  { id: 'fc-tr-nerve-injury', muscleId: M, topic: 'stabilization', front: 'Mi történik a járulékos ideg sérülése után?', back: 'A csuklyásizom gyengül vagy sorvad: a váll lejjebb állhat, és a vállvonogatás ellenállással szemben gyengébb.', sourceIds: [SPT] },
  { id: 'fc-tr-triangle', muscleId: M, topic: 'regions', front: 'Melyik háromszög hátsó határa a csuklyásizom?', back: 'A nyak hátsó háromszögéé; elölről a fejbiccentő izom, alulról a kulcscsont zárja.', sourceIds: [SPT] },
  { id: 'fc-tr-blood', muscleId: M, topic: 'stabilization', front: 'Honnan kapja a vérellátását a csuklyásizom?', back: 'Leggyakrabban főként a nyaki haránt artériából; a felső részhez a lapocka dorzális artériájából, a mélyebb részekhez hátsó bordaközi ágakból is.', sourceIds: [SPT] },
  { id: 'fc-tr-shrug-emg', muscleId: M, topic: 'exercise', front: 'Ekstrom és mtsai (2003): melyik gyakorlat adta a felső rész legnagyobb EMG-jét?', back: 'Az egykaros vállvonogatás (30 egészséges résztvevő, felszíni EMG, tíz gyakorlat). Az app a kétkezes kivitelt mutatja; a vizsgálat az egykarost mérte.', sourceIds: ['ekstrom-2003'] },
  { id: 'fc-tr-y-emg', muscleId: M, topic: 'exercise', front: 'Ekstrom és mtsai (2003): melyik gyakorlat adta az alsó rész legnagyobb EMG-jét?', back: 'A hason fekvő, fej fölötti karemelés az alsó rostok vonalában. Ugyanez a gyakorlat a középső résznél is a legnagyobb értékek közé tartozott – tehát nem izolálja az alsó részt.', sourceIds: ['ekstrom-2003'] },
  { id: 'fc-tr-shrug-phases', muscleId: M, topic: 'contraction', front: 'Vállvonogatásnál hogyan dolgozik a felső rész az emelés és a visszaengedés alatt?', back: 'Emeléskor koncentrikusan (rövidül), fent izometriásan tart, visszaengedéskor excentrikusan fékezi a süllyedést (szemléltető modell).', sourceIds: KIN }
];

/* ------------------------------------------------------------------ */
/* Feladatok                                                           */
/* ------------------------------------------------------------------ */

const BONES_POST = ['bone-skull', 'bone-vertebral-column', 'bone-ribs', 'bone-scapula', 'bone-clavicle', 'bone-humerus'];
const POST_DISTRACTORS = ['muscle-latissimus-dorsi', 'muscle-infraspinatus', 'muscle-deltoid-posterior', 'muscle-teres-major'];

export const trQuestions: StudyQuestion[] = [
  /* --- Elnevezés --- */
  mc('q-tr-name-la', 'name', 'Mi a csuklyásizom latin neve?', ['Musculus trapezius', 'Musculus rhomboideus major', 'Musculus levator scapulae', 'Musculus latissimus dorsi'], 0, 'A „trapezius” név az izom alakjára utal: a két oldali izom együtt trapéz (rombusz) alakú.', ['fipat-ta2', G], 'anatomia'),
  match('q-tr-name-parts', 'name', 'Párosítsd a részt a latin nevével!', [['Felső rész', 'Pars descendens'], ['Középső rész', 'Pars transversa'], ['Alsó rész', 'Pars ascendens']], 'A név a rostok irányát írja le: a felső rész rostjai a tapadás felé lefelé (leszálló), a középsőé vízszintesen (haránt), az alsóé felfelé (felszálló) futnak.', ['fipat-ta2', G], 'anatomia'),
  mc('q-tr-name-ascendens', 'name', 'Melyik rész latin neve a „pars ascendens”?', ['Az alsó részé', 'A felső részé', 'A középső részé', 'Egyiké sem, ez a rombuszizom része'], 0, 'Felszálló rész: rostjai a háti tövisnyúlványoktól felfelé és oldalra futnak a lapockatövis felé.', ['fipat-ta2', G], 'anatomia'),
  fill('q-tr-name-shape', 'name', 'A két oldali csuklyásizom együtt ___ alakú.', ['rombusz', 'kör', 'legyező', 'orsó'], 'rombusz', 'Gray (1918) szerint két szöge a vállaknál, egy a külső nyakszirti dudornál, egy a T12 tövisnyúlványánál van.', [G], 'anatomia'),
  match('q-tr-name-matching', 'name', 'Párosítsd a magyar nevet a latin névvel!', [['Csuklyásizom', 'M. trapezius'], ['Rombuszizmok', 'Mm. rhomboidei'], ['Lapockaemelő izom', 'M. levator scapulae'], ['Elülső fűrészizom', 'M. serratus anterior']], 'Ezek az izmok együtt szabályozzák a lapocka helyzetét a mellkasfalon.', ['fipat-ta2'], 'anatomia'),

  /* --- Eredés --- */
  mc('q-tr-origin', 'origin', 'Honnan ered a csuklyásizom?', ['A nyakszirtcsontról, a tarkószalagról és a C7–T12 tövisnyúlványokról', 'Az 1–8. borda külső felszínéről', 'A C1–C4 harántnyúlványokról', 'A medencecsontról és a keresztcsontról'], 0, 'A bordákról az elülső fűrészizom, a nyaki harántnyúlványokról a lapockaemelő izom ered.', ANAT, 'anatomia'),
  mc('q-tr-origin-upper', 'origin', 'Honnan ered a felső (leszálló) rész?', ['A külső nyakszirti dudorról, a felső tarkóvonal mediális harmadáról és a tarkószalagról', 'A T4–T12 tövisnyúlványokról', 'A lapockatövisről', 'A kulcscsont laterális harmadáról'], 0, 'A kulcscsont laterális harmada és a lapockatövis tapadási helyek, nem eredések.', ANAT, 'anatomia'),
  fill('q-tr-origin-levels', 'origin', 'A csuklyásizom a C7 és mind a ___ háti csigolya tövisnyúlványán ered.', ['12', '6', '4', '8'], '12', 'A C7–T12 tövisnyúlványokon és a tövisnyúlvány feletti szalagon. A részek közti szinthatár oktatási felosztás.', ANAT, 'anatomia'),
  mc('q-tr-origin-ligament', 'origin', 'Melyik szalagon ered a felső rész a nyaki szakaszon?', ['A tarkószalagon (ligamentum nuchae)', 'A kulcscsont-borda szalagon', 'A hollócsőr–vállcsúcsi szalagon', 'A sárga szalagon'], 0, 'A nyaki csigolyák tövisnyúlványai helyett itt a tarkószalag adja az eredés vonalát.', ANAT, 'anatomia'),
  diagram('q-tr-diagram-origin', 'origin', 'origin', 'posterior', 'Hátulnézet: jelöld meg azt a csontos képletet, amelynek tövisnyúlványairól a középső és az alsó rész ered!', ['bone-vertebral-column'], BONES_POST, 'A C7–T12 csigolyák tövisnyúlványai a gerincoszlop részei. A lapocka és a kulcscsont a tapadás helyei.', ANAT, 'anatomia'),

  /* --- Tapadás --- */
  mc('q-tr-insertion', 'insertion', 'Hol tapad a csuklyásizom?', ['A kulcscsont laterális harmadán, a vállcsúcson és a lapockatövisen', 'A felkarcsont nagy gumóján', 'A lapocka belső szélén és alsó szögén, az elülső felszínen', 'A hollócsőrnyúlványon'], 0, 'A lapocka elülső felszínén az elülső fűrészizom, a hollócsőrnyúlványon a kis mellizom tapad. A felkarcsonton a csuklyásizom nem tapad.', ANAT, 'anatomia'),
  mc('q-tr-insertion-lower', 'insertion', 'Hol tapad az alsó (felszálló) rész?', ['A lapockatövis mediális végén lévő gumón, ínas lemezzel', 'A kulcscsont laterális harmadán', 'A vállcsúcs csúcsán', 'A lapocka alsó szögén'], 0, 'Gray (1918) szerint ínas lemeze a tövis mediális végének sima, háromszögletű felszínén siklik, és az ott lévő gumón tapad.', [G], 'anatomia'),
  match('q-tr-insertion-parts', 'insertion', 'Párosítsd a részt a tapadási helyével!', [['Felső rész', 'A kulcscsont laterális harmadának hátsó széle'], ['Középső rész', 'A vállcsúcs mediális széle és a lapockatövis felső ajka'], ['Alsó rész', 'A lapockatövis mediális végének gumója']], 'A tapadások sora a kulcscsonttól a lapockatövis mediális végéig tart.', ANAT, 'anatomia'),
  mc('q-tr-insertion-humerus', 'insertion', 'Tapad-e a csuklyásizom a felkarcsonton?', ['Nem – ezért a felkar forgatása nem közvetlen funkciója', 'Igen, a nagy gumón', 'Igen, a deltaizom-érdességen', 'Csak az alsó része'], 0, 'A kar emelését közvetve, a lapocka felfelé rotációján keresztül segíti.', [G, ...KIN], 'anatomia'),
  diagram('q-tr-diagram-insertion', 'insertion', 'insertion', 'posterior', 'Hátulnézet: jelöld meg az egyik csontot, amelyen a csuklyásizom tapad!', ['bone-scapula', 'bone-clavicle'], BONES_POST, 'A lapockán (vállcsúcs, lapockatövis) és a kulcscsont laterális harmadán tapad – a felkarcsonton nem.', ANAT, 'anatomia'),

  /* --- Beidegzés --- */
  mc('q-tr-innerv', 'innervation', 'Melyik ideg adja a csuklyásizom motoros beidegzését?', ['A járulékos ideg (XI. agyideg)', 'A hosszú mellkasi ideg', 'A lapocka dorzális idege', 'A belső mellizomideg'], 0, 'Az elülső fűrészizmot a hosszú mellkasi ideg, a kis mellizmot a belső mellizomideg látja el.', [SPT, G, 'moore-coa'], 'anatomia'),
  mc('q-tr-innerv-c3c4', 'innervation', 'Mit visznek a StatPearls szerint a csuklyásizomhoz futó C3–C4 nyaki ágak?', ['Főként érző (fájdalom) és proprioceptív rostokat', 'Kizárólag motoros rostokat', 'Vegetatív rostokat a verejtékmirigyekhez', 'Semmilyen rostot, nem érik el az izmot'], 0, 'A régebbi leírás (Gray 1918) csak ágakat említ, ezért ezt tankönyvi leírásként tanítjuk.', [SPT, G], 'anatomia'),
  fill('q-tr-innerv-xi', 'innervation', 'A csuklyásizom motoros idege a járulékos ideg, vagyis a ___ agyideg.', ['XI.', 'X.', 'VII.', 'XII.'], 'XI.', 'Nervus accessorius – a XI. agyideg.', [SPT, 'moore-coa'], 'anatomia'),
  match('q-tr-innerv-matching', 'innervation', 'Párosítsd az izmot a beidegző idegével!', [['Csuklyásizom', 'N. accessorius (XI.)'], ['Elülső fűrészizom', 'N. thoracicus longus'], ['Kis mellizom', 'N. pectoralis medialis']], 'A lapocka mozgatói különböző idegeket kapnak: a csuklyásizom agyideget, a többi a karfonat ágait.', [SPT, 'statpearls-serratus', 'statpearls-pectoral'], 'anatomia'),
  mc('q-tr-innerv-injury', 'innervation', 'Mi jellemző a járulékos ideg sérülése után?', ['A váll lejjebb állhat, és a vállvonogatás ellenállással szemben gyengébb', 'A könyök nem hajlítható', 'A lapocka belső széle elemelkedik fekvőtámaszban', 'A fej nem fordítható előre'], 0, 'A csuklyásizom gyengül vagy sorvad. A belső szél elemelkedése (mediális szárnyaslapocka) az elülső fűrészizom kiesésére jellemző.', [SPT, 'statpearls-serratus'], 'anatomia'),

  /* --- Funkció --- */
  mc('q-tr-func-upper', 'function', 'Mit végez a felső rész rögzített fej mellett?', ['A vállcsúcsot – a lapockát és a kulcscsont laterális végét – emeli', 'A lapockát süllyeszti', 'A felkart befelé forgatja', 'A könyököt hajlítja'], 0, 'Például teher tartásakor vagy vállvonogatáskor.', [G], 'biomechanika'),
  mc('q-tr-func-middle', 'function', 'Melyik mozgás jellemző a középső részre?', ['A lapocka hátrahúzása (retrakció)', 'A lapocka protrakciója', 'A kulcscsont süllyesztése', 'A felkar távolítása'], 0, 'Közel vízszintes rostjai a lapockát a gerinc felé húzzák; ebben a rombuszizmokkal és az alsó résszel dolgozik együtt.', [G, SPT], 'biomechanika'),
  mc('q-tr-func-lower', 'function', 'Melyik mozgásban segít az alsó rész?', ['A lapocka süllyesztésében', 'A lapocka emelésében', 'A fej előrehajlításában', 'A könyök nyújtásában'], 0, 'Az alsó rész a lapockatövis mediális végét húzza lefelé és befelé.', [G, SPT], 'biomechanika'),
  mc('q-tr-func-neck', 'function', 'Mit tesz a két felső rész együtt, ha a vállöv rögzített?', ['A fejet és a nyakat hátrafelé húzza (feszítés)', 'A fejet előre hajlítja', 'A bordákat emeli', 'A lapockát előre vezeti'], 0, 'Egyoldali működésnél a fejet az azonos oldal felé hajlítja.', [G, SPT], 'biomechanika'),
  mc('q-tr-func-not', 'function', 'Melyik NEM közvetlen funkciója a csuklyásizomnak?', ['A felkar belső rotációja', 'A lapocka retrakciója', 'A vállcsúcs emelése', 'A lapocka felfelé rotációja'], 0, 'A felkarcsonton nem tapad; a felkar forgatását a felkarcsonton tapadó izmok végzik.', [G, ...KIN], 'biomechanika'),
  match('q-tr-func-matching', 'function', 'Párosítsd a részt a jellemző mozgásával!', [['Felső rész', 'A vállöv emelése'], ['Középső rész', 'Retrakció'], ['Alsó rész', 'Süllyesztés']], 'A felső és az alsó rész ezen felül az elülső fűrészizommal felfelé rotálja a lapockát.', [G, SPT], 'biomechanika'),

  /* --- Érintett ízületek --- */
  mc('q-tr-joint-st', 'joints', 'Milyen kapcsolat a lapocka-mellkasi „ízület”?', ['Funkcionális kapcsolat: a lapocka a mellkasfal mentén csúszik és fordul', 'Valódi ízület ízületi tokkal', 'Porcos összeköttetés', 'Varrat'], 0, 'A lapocka mellkashoz viszonyított mozgása a két kulcscsonti ízület kapcsolt mozgásából adódik.', [...KIN, 'ludewig-2009'], 'anatomia'),
  mc('q-tr-joint-sc', 'joints', 'Melyik ízületben emeli a felső rész a kulcscsontot?', ['A szegycsont–kulcscsonti ízületben', 'A vállízületben', 'A könyökízületben', 'Az atlanto-occipitalis ízületben'], 0, 'A kulcscsont laterális harmadán tapad, ezért a kulcscsontot a mediális vége körül emeli.', [G, 'statpearls-sc-joint'], 'anatomia'),
  mc('q-tr-joint-gh', 'joints', 'Hogyan hat a csuklyásizom a vállízületre (glenohumerális ízület)?', ['Közvetve: a lapocka helyzetén, az ízületi árok irányán keresztül', 'Közvetlenül, a felkarcsonton tapadva', 'Sehogy', 'Csak a felkart forgatja'], 0, 'Glenohumerális mozgást nem végez, de a lapocka helyzetével befolyásolja a vállízület mozgását.', [G, ...KIN], 'anatomia'),
  fill('q-tr-joint-ac', 'joints', 'Karemeléskor a lapocka a kulcscsonthoz képest a ___ ízületben fordul felfelé és hátrafelé billen.', ['vállcsúcs–kulcscsonti', 'szegycsont–kulcscsonti', 'könyök', 'csigolyaközti'], 'vállcsúcs–kulcscsonti', 'Ludewig és mtsai (2009) csontba rögzített szenzorokkal mérték (12 fő).', ['ludewig-2009'], 'biomechanika'),

  /* --- Izomrészek --- */
  mc('q-tr-regions-count', 'regions', 'Hány részre osztják a csuklyásizmot?', ['Háromra (felső, középső, alsó)', 'Kettőre', 'Négyre', 'Nincsenek részei'], 0, 'Pars descendens, transversa és ascendens (FIPAT).', ['fipat-ta2', G], 'anatomia'),
  mc('q-tr-regions-levels', 'regions', 'Mi igaz a részek közti csigolyaszint-határra (pl. C7–T3 / T4–T12)?', ['Oktatási felosztás – a források eltérően húzzák meg', 'Minden tankönyvben pontosan ugyanaz', 'Egy szalag jelöli a bőr alatt', 'Csak boncolással mérhető, mindig T6-nál van'], 0, 'Gray (1918) szerint a középső szakasz a C6–T3 szinten egy széles, ínas lemezzel ered; a StatPearls másként osztja fel.', ANAT, 'anatomia'),
  mc('q-tr-regions-middle-rot', 'regions', 'Mit mondanak a források a középső rész szerepéről a felfelé rotációban?', ['Eltérően írják le: Gray rotálónak tartja, a modern kineziológia inkább retrakciót és stabilizálást emel ki', 'Egyöntetűen a fő rotáló', 'Egyöntetűen antagonista', 'A középső résznek nincs szerepe a lapocka mozgásaiban'], 0, 'Az app ezért szinergistaként, forráskülönbséggel jelöli.', [G, ...KIN], 'biomechanika'),
  diagram('q-tr-diagram-upper', 'regions', 'muscle', 'posterior', 'Hátulnézet: kattints a csuklyásizom felső (leszálló) részére!', [DES], [...PARTS, 'muscle-deltoid-posterior', 'muscle-infraspinatus'], 'A felső rész a tarkótól a kulcscsont laterális harmadáig és a vállcsúcsig fut, a rostjai lefelé és oldalra tartanak.', ANAT, 'anatomia'),
  diagram('q-tr-diagram-lower', 'regions', 'muscle', 'posterior', 'Hátulnézet: kattints a csuklyásizom alsó (felszálló) részére!', [ASC], [...PARTS, 'muscle-latissimus-dorsi', 'muscle-infraspinatus'], 'Az alsó rész a középső és alsó háti tövisnyúlványoktól felfelé és oldalra fut a lapockatövis mediális végéig.', ANAT, 'anatomia'),

  /* --- Szerepek --- */
  match('q-tr-roles-upward', 'roles', 'A lapocka felfelé rotációja: párosítsd az izmot (részt) a szerepével!', [['Csuklyásizom felső része', 'Agonista'], ['Elülső fűrészizom', 'Agonista'], ['Rombuszizmok', 'Antagonista'], ['Lapockaemelő izom', 'Antagonista']], 'Erőpár: a felső rész a kulcscsonton és a vállcsúcson keresztül emel, az alsó rész a tövis mediális végét húzza lefelé, az elülső fűrészizom az alsó szöget viszi előre-oldalra. Szemléltető szerepkiosztás.', [G, ...KIN], 'biomechanika'),
  mc('q-tr-roles-retr', 'roles', 'Melyik izmok a lapocka retrakciójának agonistái az app modelljében?', ['A csuklyásizom középső része és a rombuszizmok', 'Az elülső fűrészizom és a kis mellizom', 'A felső rész és a lapockaemelő izom', 'A nagy mellizom és a deltaizom'], 0, 'Az alsó rész szinergista; az elülső fűrészizom és a kis mellizom a protraktorok, tehát antagonisták.', [G, ...KIN], 'biomechanika'),
  mc('q-tr-roles-retr-antag', 'roles', 'Melyik izom a retrakció antagonistája?', ['Az elülső fűrészizom', 'A rombuszizmok', 'A csuklyásizom alsó része', 'A lapockaemelő izom'], 0, 'Az elülső fűrészizom a lapockát előre vezeti (protrakció) – a csuklyásizom középső részével ellentétes irányba.', KIN, 'biomechanika'),
  mc('q-tr-roles-elev', 'roles', 'A vállöv emelésében melyik izom a felső rész agonistatársa?', ['A lapockaemelő izom', 'A kis mellizom', 'A széles hátizom', 'Az alsó rész'], 0, 'A lapockaemelő izom a lapocka felső szögét emeli. A kis mellizom, a széles hátizom és az alsó rész a süllyesztők – antagonisták.', [G, ...KIN], 'biomechanika'),
  mc('q-tr-roles-depr-antag', 'roles', 'A süllyesztésben melyik a csuklyásizom alsó részének antagonistája?', ['A csuklyásizom felső része', 'A kis mellizom', 'A széles hátizom', 'A kulcscsont alatti izom'], 0, 'Ugyanannak az izomnak két része ellentétes irányba hat: a felső emel, az alsó süllyeszt.', [G, ...KIN], 'biomechanika'),

  /* --- Stabilizáló működés --- */
  mc('q-tr-stab-fix', 'stabilization', 'Mit jelent, hogy a csuklyásizom a lapockát „rögzíti”?', ['Mozgás közben szabályozza a lapocka helyzetét, így a lapockáról a felkarra futó izmok hatékonyan dolgozhatnak', 'A lapockát mozdulatlanná teszi', 'A lapockát a felkarcsonthoz köti', 'A lapockát a koponyához húzza'], 0, 'A rögzítés itt nem mozdulatlanság: a stabilizálás és a mozgatás ugyanannak a működésnek két oldala.', [SPT, ...KIN], 'anatomia'),
  mc('q-tr-stab-winging', 'stabilization', 'Milyen szárnyas lapockát okozhat a csuklyásizom (vagy a rombuszizmok) gyengesége?', ['Laterálisat', 'Mediálisat', 'Egyiket sem', 'Csak elülsőt'], 0, 'A mediális szárnyaslapocka az elülső fűrészizom (hosszú mellkasi ideg) kiesésére jellemző.', ['statpearls-serratus'], 'anatomia'),
  mc('q-tr-stab-support', 'stabilization', 'Kéztámaszban (pl. tolódzkodásnál) milyen erővel szemben dolgozik az alsó rész?', ['A testsúllyal szemben, amely a vállakat a fül felé tolja', 'A gravitációval, amely a kart lefelé húzza', 'A súlyzóval, amely a vállat előre húzza', 'Semmilyen erővel szemben, ilyenkor nem aktív'], 0, 'Szemléltető helyzet a Biomechanika modulból; hogy az alsó rész itt mennyire aktív, azt nem mértük.', [G, ...KIN], 'biomechanika'),
  fill('q-tr-stab-iso', 'stabilization', 'Ha a lapocka nem mozdul, de a csuklyásizom tartja, ___ működésről beszélünk.', ['izometriás', 'koncentrikus', 'excentrikus', 'passzív'], 'izometriás', 'Elmozdulás nélküli aktív feszülés – pl. teher tartásakor a felső rész.', KIN, 'biomechanika'),

  /* --- Izomműködési típusok --- */
  mc('q-tr-contr-shrug-up', 'contraction', 'Vállvonogatásnál a súly emelésekor hogyan dolgozik a felső rész?', ['Koncentrikusan – rövidül', 'Excentrikusan – hosszabbodik', 'Izometriásan', 'Nem aktív'], 0, 'A vállcsúcs (tapadás) a tarkó (eredés) felé közeledik.', KIN, 'gyakorlatok'),
  mc('q-tr-contr-shrug-down', 'contraction', 'Vállvonogatásnál a visszaengedéskor hogyan dolgozik a felső rész?', ['Excentrikusan – fékezve hosszabbodik', 'Koncentrikusan', 'Nem aktív, a súly szabadon esik', 'Izometriásan, a hossza nem változik'], 0, 'A súly a süllyesztés irányába hat; az emelők aktívak maradnak és fékeznek (szemléltető modell).', KIN, 'gyakorlatok'),
  match('q-tr-contr-wall', 'contraction', 'Fali karcsúsztatás: párosítsd a szakaszt a felfelé rotálók működésével!', [['Felcsúsztatás', 'Koncentrikus'], ['Megtartás fent', 'Izometriás'], ['Visszacsúsztatás', 'Excentrikus']], 'Felcsúsztatáskor a lapocka felfelé fordul, visszacsúsztatáskor a rotálók fékezve hosszabbodnak.', KIN, 'gyakorlatok'),
  mc('q-tr-contr-row', 'contraction', 'Mellkastámaszos evezésnél a súly visszaengedésekor mit tesz a középső rész?', ['Excentrikusan fékezi a lapocka előrecsúszását', 'Koncentrikusan húzza előre a lapockát', 'Teljesen ellazul', 'A felkart forgatja'], 0, 'A súly lefelé húz; a húzó izmok hosszabbodva fékezik a kar kinyúlását és a lapocka előrecsúszását.', KIN, 'gyakorlatok'),

  /* --- Gyakorlatok --- */
  mc('q-tr-ex-shrug-emg', 'exercise', 'Ekstrom és mtsai (2003) tíz gyakorlata közül melyik adta a felső rész legnagyobb EMG-aktivitását?', ['Az egykaros vállvonogatás', 'A hason fekvő, fej fölötti karemelés', 'A fekvőtámasz plusz', 'A fali karcsúsztatás'], 0, '30 egészséges résztvevő, felszíni EMG. A vizsgálat az egykaros változatot mérte; az app a kétkezes kivitelt mutatja.', ['ekstrom-2003'], 'gyakorlatok'),
  mc('q-tr-ex-y-emg', 'exercise', 'Ugyanebben a vizsgálatban melyik gyakorlat adta az alsó rész legnagyobb EMG-aktivitását?', ['A hason fekvő, fej fölötti karemelés az alsó rostok vonalában', 'Az egykaros vállvonogatás', 'A vízszintes karfeszítés kifelé forgatott karral', 'A fekvenyomás'], 0, 'Az app Y-emelését ehhez a protokollhoz igazítottuk; a kiinduló kartartást és a terhelést az absztrakt nem írja le.', ['ekstrom-2003'], 'gyakorlatok'),
  mc('q-tr-ex-isolation', 'exercise', 'Izolálja-e a hason fekvő Y-emelés az alsó részt?', ['Nem – a középső rész is nagy aktivitást mutatott, a kart a deltaizom és a rotátorköpeny emeli és tartja', 'Igen, csak az alsó rész dolgozik', 'Igen, ha a hüvelykujj felfelé néz', 'Nem, mert az alsó rész ilyenkor egyáltalán nem aktív'], 0, 'Az EMG-ből nem következtetünk izomerőre, izomhosszra vagy izomnövekedésre.', ['ekstrom-2003', ...KIN], 'gyakorlatok'),
  mc('q-tr-ex-hardwick', 'exercise', 'Mit mértek Hardwick és mtsai (2006) a fali karcsúsztatásnál?', ['Az elülső fűrészizom EMG-jét – csuklyásizom-adatot az absztrakt nem közöl', 'A csuklyásizom három részének EMG-jét', 'A lapocka forgásszögét csontba rögzített szenzorral', 'A vállízület nyomatékát'], 0, '20 fő: 90°-nál a három gyakorlat nem különbözött, 120°-nál és 140°-nál a fali csúsztatásnál és a lapocka síkjában végzett emelésnél nőtt az aktivitás.', ['hardwick-2006'], 'gyakorlatok'),
  mc('q-tr-ex-shrug-mistake', 'exercise', 'Vállvonogatásnál mi a karok helyes szerepe?', ['Kötélként lógnak – a vállöv emelkedik, a könyök nem hajlik', 'A könyök hajlítása emeli a súlyt', 'A karok előre-hátra körznek', 'A karok oldalra emelkednek'], 0, 'A mozgás a vállöv emelése; a könyökhajlítás vagy a körzés más gyakorlattá alakítja.', TECH, 'gyakorlatok'),
  mc('q-tr-ex-row-mistake', 'exercise', 'Mellkastámaszos evezésnél mi a gyakori hiba?', ['Csak a könyök hajlik, a lapocka nem mozdul', 'A mellkas végig a padon marad', 'A könyököt a csípő felé vezetjük', 'Kontrollált a visszaengedés'], 0, 'A húzást a lapockák mozgatásával kezdjük; a többi válasz helyes kivitelt ír le.', TECH, 'gyakorlatok'),
  match('q-tr-ex-matching', 'exercise', 'Párosítsd a gyakorlatot a Gyakorlatok modulban kiemelt csuklyásizom-résszel!', [['Vállvonogatás', 'Felső rész'], ['Mellkastámaszos evezés', 'Középső rész'], ['Hason fekvő Y-emelés', 'Alsó rész']], 'A fali karcsúsztatásnál a felső és az alsó rész együtt van kiemelve (felfelé rotáció).', [G, SPT, 'ekstrom-2003'], 'gyakorlatok'),

  /* --- Izomfelismerés az ábrán --- */
  diagram('q-tr-diagram-posterior', 'recognition', 'muscle', 'posterior', 'Hátulnézet: kattints a csuklyásizomra (bármelyik részére)!', PARTS, [...PARTS, ...POST_DISTRACTORS], 'Felületes izom a tarkótól a hát közepéig; a széles hátizom tőle lejjebb és oldalt látszik.', ANAT, 'anatomia'),
  diagram('q-tr-diagram-rhomboids', 'recognition', 'muscle', 'posterior', 'Hátulnézet: kattints arra a mély izomra, amely a csuklyásizom középső részével együtt húzza hátra a lapockát!', ['muscle-rhomboids'], ['muscle-rhomboids', 'muscle-levator-scapulae', ...SA_PARTS, 'muscle-infraspinatus'], 'A rombuszizmok a csuklyásizom alatt, a gerinc és a lapocka belső széle között fekszenek.', [G, ...KIN], 'biomechanika'),
  diagram('q-tr-diagram-levator', 'recognition', 'muscle', 'posterior', 'Hátulnézet: kattints arra a mély izomra, amely a lapocka felső szögét emeli!', ['muscle-levator-scapulae'], ['muscle-levator-scapulae', 'muscle-rhomboids', ...SA_PARTS, 'muscle-supraspinatus'], 'A lapockaemelő izom a nyaki csigolyáktól a lapocka felső szögletéig fut, a csuklyásizom felső része alatt.', [G, ...KIN], 'biomechanika'),
  diagram('q-tr-diagram-serratus', 'recognition', 'muscle', 'posterior', 'Hátulnézet: kattints arra az izomra, amely a felfelé rotációban a csuklyásizom erőpártársa!', SA_PARTS, [...SA_PARTS, 'muscle-rhomboids', 'muscle-levator-scapulae', 'muscle-teres-major'], 'Az elülső fűrészizom az alsó szöget viszi előre-oldalra; hátulról a lapocka alatt, a mellkas oldalán látszik.', [G, ...KIN], 'biomechanika')
];
