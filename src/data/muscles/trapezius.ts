import type { Claim, Muscle } from '../../types';

/**
 * Csuklyásizom (musculus trapezius) – anatómiai adatlap. Eredés, tapadás, rostirány, változatok,
 * beidegzés és működés: Gray's Anatomy 20. kiadás (1918, 432–435. o., közkincs, teljes szöveg),
 * StatPearls „Anatomy, Back, Trapezius” (2023), a részek latin neve: FIPAT (TA2). A vállöv
 * kineziológiája (erőpár, a lapocka térbeli mozgásai): Neumann (2017) és Ludewig és mtsai (2009).
 * A három rész csigolyaszint-határa oktatási felosztás: a források eltérően húzzák meg.
 */
const G = 'grays-1918';
const SPT = 'statpearls-trapezius';
const NEU = 'neumann-kinesiology';
const ANAT = [G, SPT];
const LEVELS_NOTE: Claim = {
  text: 'A szinthatár oktatási felosztás: a források eltérően osztják fel a C7–T12 eredést (a StatPearls például a tövisnyúlványok felső és alsó szakaszát rendeli a középső, illetve az alsó részhez). Gray (1918) szerint a középső szakasz a C6–T3 szinten egy széles, ínas lemezzel ered.',
  evidence: 'educational-model',
  sourceIds: [G, SPT]
};

export const trapezius: Muscle = {
  id: 'muscle-trapezius',
  kind: 'muscle',
  status: 'available',
  name: { hu: 'Csuklyásizom', en: 'Trapezius', la: 'Musculus trapezius' },
  summary:
    'Lapos, háromszög alakú, felületes izom a tarkó, a nyak hátsó része és a felső hát felett – a két oldali izom együtt trapéz (rombusz) alakú. A nyakszirtcsonttól, a tarkószalagtól és a C7–T12 tövisnyúlványoktól a kulcscsont laterális harmadáig, a vállcsúcsig és a lapockatövisig fut. Motoros beidegzése a járulékos ideg (XI. agyideg). A lapockát mozgatja és mozgás közben stabilizálja: a felső rész emeli, a középső hátrahúzza, az alsó süllyeszti, és az elülső fűrészizommal együtt felfelé rotálja.',
  defaultViewId: 'posterior',
  atlasViewIds: ['posterior'],
  viewNotes: {
    posterior:
      'Sematikus oktatási ábra (hátulnézet). A felső rész a kulcscsont laterális harmadának hátsó szélén tapad; a kulcscsont hátulról csak a váll tetején, rövidülve látszik, ezért ez a tapadás itt hozzávetőleges. A középső rész a vállcsúcs mediális szélén és a lapockatövis felső ajkán, az alsó rész a tövis mediális végének gumóján tapad – a tövis vonalán sematikusan jelölve. A régióhatárok és a csigolyaszintek (kb. C7–T3, T4–T12) oktatási felosztás; a rostvonalak az irányt szemléltetik, nem mért geometriát.'
  },
  regions: [
    {
      id: 'muscle-trapezius-descending',
      kind: 'muscle-region',
      muscleId: 'muscle-trapezius',
      name: { hu: 'Felső (leszálló) rész', en: 'Descending part (upper fibres)', la: 'Pars descendens' },
      origin: {
        type: 'origin',
        description: {
          hu: 'A külső nyakszirti dudor, a felső tarkóvonal mediális harmada és a tarkószalag (ligamentum nuchae)',
          en: 'External occipital protuberance, medial third of the superior nuchal line and the nuchal ligament',
          la: 'Protuberantia occipitalis externa, linea nuchalis superior, ligamentum nuchae'
        },
        structureIds: ['bone-skull', 'ligament-nuchae'],
        extent: 'line',
        sourceIds: ANAT
      },
      insertion: {
        type: 'insertion',
        description: {
          hu: 'A kulcscsont laterális harmadának hátsó széle',
          en: 'Posterior border of the lateral third of the clavicle',
          la: 'Clavicula (pars acromialis, margo posterior)'
        },
        structureIds: ['bone-clavicle'],
        extent: 'line',
        sourceIds: ANAT
      },
      fiberDirection: { text: 'A rostok a tapadás felé lefelé és oldalra futnak.', evidence: 'anatomical-fact', sourceIds: [G] },
      innervation: { text: 'Motoros: járulékos ideg (XI. agyideg). A C3–C4 nyaki ágak a tankönyvi leírás szerint főként érző és proprioceptív rostokat visznek.', evidence: 'anatomical-fact', sourceIds: ANAT },
      functions: [
        { text: 'Rögzített fej mellett a vállcsúcsot – a lapockát és a kulcscsont laterális végét – emeli (pl. teher tartásakor).', evidence: 'anatomical-fact', sourceIds: [G] },
        { text: 'A lapocka felfelé rotációjában az alsó résszel és az elülső fűrészizommal együtt vesz részt (erőpár).', evidence: 'educational-model', sourceIds: [NEU, G] },
        { text: 'Rögzített vállöv mellett a fejet és a nyakat hátrafelé húzza (kétoldali működés), egyoldali működésnél az azonos oldal felé hajlítja.', evidence: 'anatomical-fact', sourceIds: [G] }
      ]
    },
    {
      id: 'muscle-trapezius-transverse',
      kind: 'muscle-region',
      muscleId: 'muscle-trapezius',
      name: { hu: 'Középső (haránt) rész', en: 'Transverse part (middle fibres)', la: 'Pars transversa' },
      origin: {
        type: 'origin',
        description: {
          hu: 'Az alsó nyaki és a felső háti tövisnyúlványok (kb. C7–T3) és a tövisnyúlvány feletti szalag',
          en: 'Spinous processes of the lower cervical and upper thoracic vertebrae (approx. C7–T3) and the supraspinous ligament',
          la: 'Processus spinosi (C7–T3), ligamentum supraspinale'
        },
        structureIds: ['bone-spinous-processes', 'ligament-supraspinous'],
        extent: 'line',
        sourceIds: ANAT
      },
      insertion: {
        type: 'insertion',
        description: {
          hu: 'A vállcsúcs mediális széle és a lapockatövis hátsó szélének felső ajka',
          en: 'Medial margin of the acromion and superior lip of the posterior border of the spine of the scapula',
          la: 'Acromion (margo medialis), spina scapulae (labium superius)'
        },
        structureIds: ['bone-scapula-acromion', 'bone-scapula-spine'],
        extent: 'line',
        sourceIds: [G]
      },
      fiberDirection: { text: 'A rostok közel vízszintesen futnak a tapadás felé.', evidence: 'anatomical-fact', sourceIds: [G] },
      innervation: { text: 'Motoros: járulékos ideg (XI. agyideg); C3–C4 nyaki ágak (főként érző és proprioceptív rostok).', evidence: 'anatomical-fact', sourceIds: ANAT },
      functions: [
        { text: 'A lapockát a gerinc felé hátrahúzza (retrakció); ebben a rombuszizmokkal és az alsó résszel működik együtt.', evidence: 'anatomical-fact', sourceIds: [G, SPT] },
        { text: 'A teljes izommal együtt a vállat hátrafeszíti; mozgás közben a lapockát a mellkasfal mentén tartja.', evidence: 'anatomical-fact', sourceIds: [G] },
        LEVELS_NOTE
      ]
    },
    {
      id: 'muscle-trapezius-ascending',
      kind: 'muscle-region',
      muscleId: 'muscle-trapezius',
      name: { hu: 'Alsó (felszálló) rész', en: 'Ascending part (lower fibres)', la: 'Pars ascendens' },
      origin: {
        type: 'origin',
        description: {
          hu: 'A középső és alsó háti tövisnyúlványok (kb. T4–T12) és a tövisnyúlvány feletti szalag',
          en: 'Spinous processes of the middle and lower thoracic vertebrae (approx. T4–T12) and the supraspinous ligament',
          la: 'Processus spinosi (T4–T12), ligamentum supraspinale'
        },
        structureIds: ['bone-spinous-processes', 'ligament-supraspinous'],
        extent: 'line',
        sourceIds: ANAT
      },
      insertion: {
        type: 'insertion',
        description: {
          hu: 'A lapockatövis mediális végén lévő sima, háromszögletű felszín csúcsánál fekvő gumó – ínas lemezzel, amely a sima felszínen siklik',
          en: 'Tubercle at the apex of the smooth triangular surface at the medial end of the scapular spine, via an aponeurosis gliding over that surface',
          la: 'Spina scapulae (extremitas medialis)'
        },
        structureIds: ['bone-scapula-spine'],
        extent: 'point',
        sourceIds: [G]
      },
      fiberDirection: { text: 'A rostok felfelé és oldalra futnak, és a lapocka közelében összetartanak.', evidence: 'anatomical-fact', sourceIds: [G] },
      innervation: { text: 'Motoros: járulékos ideg (XI. agyideg); C3–C4 nyaki ágak (főként érző és proprioceptív rostok).', evidence: 'anatomical-fact', sourceIds: ANAT },
      functions: [
        { text: 'Segít a lapocka süllyesztésében.', evidence: 'anatomical-fact', sourceIds: [G, SPT] },
        { text: 'A középső résszel és az elülső fűrészizommal a lapockát felfelé rotálja – közben a vállcsúcs emelkedik.', evidence: 'anatomical-fact', sourceIds: [G] },
        { text: 'A rombuszizmokkal és a középső résszel a lapocka hátrahúzásában (retrakció) is részt vesz.', evidence: 'anatomical-fact', sourceIds: [G] },
        LEVELS_NOTE
      ]
    }
  ],
  origin: [
    {
      type: 'origin',
      description: {
        hu: 'A külső nyakszirti dudor és a felső tarkóvonal mediális harmada (nyakszirtcsont)',
        en: 'External occipital protuberance and medial third of the superior nuchal line (occipital bone)',
        la: 'Protuberantia occipitalis externa, linea nuchalis superior'
      },
      structureIds: ['bone-skull'],
      extent: 'line',
      sourceIds: ANAT
    },
    {
      type: 'origin',
      description: { hu: 'A tarkószalag', en: 'Nuchal ligament', la: 'Ligamentum nuchae' },
      structureIds: ['ligament-nuchae'],
      extent: 'line',
      sourceIds: ANAT
    },
    {
      type: 'origin',
      description: {
        hu: 'A C7 és mind a 12 háti csigolya (T1–T12) tövisnyúlványa és a tövisnyúlvány feletti szalag',
        en: 'Spinous processes of C7 and all thoracic vertebrae (T1–T12) and the supraspinous ligament',
        la: 'Processus spinosi C7–T12, ligamentum supraspinale'
      },
      structureIds: ['bone-spinous-processes', 'ligament-supraspinous'],
      extent: 'line',
      sourceIds: ANAT
    }
  ],
  insertion: [
    {
      type: 'insertion',
      description: { hu: 'A kulcscsont laterális harmadának hátsó széle', en: 'Posterior border of the lateral third of the clavicle', la: 'Clavicula (tertia lateralis)' },
      structureIds: ['bone-clavicle'],
      extent: 'line',
      sourceIds: ANAT
    },
    {
      type: 'insertion',
      description: { hu: 'A vállcsúcs mediális széle', en: 'Medial margin of the acromion', la: 'Acromion' },
      structureIds: ['bone-scapula-acromion'],
      extent: 'line',
      sourceIds: ANAT
    },
    {
      type: 'insertion',
      description: {
        hu: 'A lapockatövis: a hátsó szél felső ajka és a mediális vég gumója',
        en: 'Spine of the scapula: superior lip of its posterior border and the tubercle at its medial end',
        la: 'Spina scapulae'
      },
      structureIds: ['bone-scapula-spine'],
      extent: 'line',
      sourceIds: ANAT
    }
  ],
  innervation: [
    { text: 'Motoros beidegzés: járulékos ideg (n. accessorius, XI. agyideg).', evidence: 'anatomical-fact', sourceIds: [SPT, G, 'moore-coa'] },
    {
      text: 'A C3–C4 nyaki idegek ventrális ágai is elérik az izmot. A StatPearls szerint ezek érző (fájdalom) és proprioceptív rostokat visznek; a régebbi leírás (Gray 1918) csak ágakat említ. A felosztást ezért tankönyvi leírásként, nem kizárólagos szabályként tanítjuk.',
      evidence: 'anatomical-fact',
      sourceIds: [SPT, G]
    }
  ],
  nerveIds: ['nerve-accessory', 'nerve-cervical-c3-c4'],
  functions: [
    { text: 'A teljes izom működésekor a lapockát hátrahúzza (retrakció), és a vállat hátrafeszíti.', evidence: 'anatomical-fact', sourceIds: [G] },
    { text: 'A három rész rostiránya eltérő, ezért a működés a vállöv és a kar helyzetétől függ: ugyanaz a rész más helyzetben más mozgásban lehet hatékony.', evidence: 'educational-model', sourceIds: [NEU, G] },
    {
      text: 'A felkarcsonton nem tapad, ezért a felkar belső–külső rotációja nem közvetlen funkciója. A kar emelését a lapocka felfelé rotációján keresztül, közvetve segíti.',
      evidence: 'educational-model',
      sourceIds: [NEU, G]
    }
  ],
  functionSections: [
    {
      title: 'Vállövi működés: a lapocka és a kulcscsont mozgatása',
      claims: [
        { text: 'Emelés (eleváció): a felső rész rögzített fej mellett a vállcsúcsot emeli – a lapockát és a kulcscsont laterális végét felfelé húzza.', evidence: 'anatomical-fact', sourceIds: [G] },
        { text: 'Hátrahúzás (retrakció): a középső rész a lapockát a gerinc felé húzza; a rombuszizmokkal és az alsó résszel együtt dolgozik.', evidence: 'anatomical-fact', sourceIds: [G, SPT] },
        { text: 'Süllyesztés (depresszió): az alsó rész segít a lapocka süllyesztésében.', evidence: 'anatomical-fact', sourceIds: [G, SPT] },
        {
          text: 'Felfelé rotáció: a lapocka úgy fordul, hogy az ízületi árok felfelé néz, a vállcsúcs emelkedik, az alsó szög oldalra-előre mozdul. A felső rész a vállcsúcsot és a kulcscsont laterális végét emeli, az alsó rész a lapockatövis mediális végét húzza lefelé, az elülső fűrészizom az alsó szöget viszi oldalra-előre – ez a három húzás erőpárként fordítja a lapockát.',
          evidence: 'educational-model',
          sourceIds: [NEU, G]
        },
        { text: 'Miután a deltaizom a kart vállmagasságig emelte, az elülső fűrészizom és a csuklyásizom a lapocka rotációjával segíti a kart közel függőleges helyzetbe.', evidence: 'anatomical-fact', sourceIds: [G] },
        { text: 'Hogy melyik rész mennyire dolgozik, az a vállöv és a kar helyzetétől, valamint a terheléstől függ; a fenti szerepek a jellemző irányt mutatják, nem mért aktivitást.', evidence: 'educational-model', sourceIds: [NEU] }
      ]
    },
    {
      title: 'A lapocka egyéb térbeli mozgásai és a felkar',
      claims: [
        {
          text: 'Karemeléskor – hajlításkor, a lapocka síkjában és a frontális síkban végzett távolításkor (12 fő, csontba rögzített szenzorokkal mérve) – a lapocka a kulcscsonthoz képest felfelé és befelé fordul (belső rotáció), és hátrafelé billen; a kulcscsont emelkedik, hátrahúzódik és hátrafelé forog. Ezek a vállcsúcs–kulcscsonti és a szegycsont–kulcscsonti ízületben jönnek létre.',
          evidence: 'documented-observation',
          sourceIds: ['ludewig-2009']
        },
        { text: 'A vizsgálat a csuklyásizom részenkénti hozzájárulását ezekhez a térbeli forgásokhoz nem mérte, ezért itt nem rendelünk hozzájuk szerepet.', evidence: 'educational-model', sourceIds: ['ludewig-2009'] },
        { text: 'A felkar belső és külső rotációja a vállízületben történik, a felkarcsonton tapadó izmok végzik; a csuklyásizom ebben nem közvetlen mozgató.', evidence: 'educational-model', sourceIds: [NEU, G] }
      ]
    },
    {
      title: 'Fej és nyak (rögzített vállöv mellett)',
      claims: [
        { text: 'Kétoldali működés: a két felső rész együtt a fejet és a nyakat egyenesen hátrafelé húzza (feszítés).', evidence: 'anatomical-fact', sourceIds: [G, SPT] },
        { text: 'Egyoldali működés: a felső rész a fejet az azonos oldal felé húzza (oldalra hajlítás).', evidence: 'anatomical-fact', sourceIds: [G] },
        { text: 'A fej ellentétes oldalra fordításában betöltött szerepét egyes leírások említik; ezt itt ellenőrzött forrás hiányában nem tanítjuk.', evidence: 'educational-model', sourceIds: [NEU] }
      ]
    }
  ],
  jointIds: ['joint-scapulothoracic', 'joint-acromioclavicular', 'joint-sternoclavicular', 'joint-glenohumeral'],
  jointNotes: {
    'joint-scapulothoracic': [
      {
        text: 'Funkcionális kapcsolat, nem valódi ízület: a lapocka a mellkasfal mentén csúszik és fordul. A lapocka mellkashoz viszonyított mozgása a szegycsont–kulcscsonti és a vállcsúcs–kulcscsonti ízület kapcsolt mozgásából adódik.',
        evidence: 'anatomical-fact',
        sourceIds: [NEU, 'ludewig-2009']
      },
      { text: 'A csuklyásizom közvetlenül a lapockára (vállcsúcs, lapockatövis) és a kulcscsont laterális harmadára hat: mozgatja a lapockát, és mozgás közben a mellkasfal mentén tartja.', evidence: 'anatomical-fact', sourceIds: [G, SPT] }
    ],
    'joint-sternoclavicular': [
      { text: 'A kulcscsont mediális vége a szegycsonttal ízesül. Karemeléskor a kulcscsont itt emelkedik, hátrahúzódik és hátrafelé forog a hossztengelye körül.', evidence: 'documented-observation', sourceIds: ['ludewig-2009'] },
      { text: 'A felső rész a kulcscsont laterális harmadán tapad, ezért a kulcscsontot ebben az ízületben emelheti. Az ízület mozgása elsősorban a lapocka és a vállöv mozgásától függ.', evidence: 'anatomical-fact', sourceIds: [G, 'statpearls-sc-joint'] }
    ],
    'joint-acromioclavicular': [
      { text: 'Karemeléskor a lapocka a kulcscsonthoz képest itt fordul felfelé és befelé (belső rotáció), és hátrafelé billen.', evidence: 'documented-observation', sourceIds: ['ludewig-2009'] },
      { text: 'A középső rész a vállcsúcs mediális szélén és a lapockatövis felső ajkán, az alsó rész a tövis mediális végén tapad – ezekkel a lapockát mozgatja a kulcscsonthoz képest.', evidence: 'anatomical-fact', sourceIds: [G] }
    ],
    'joint-glenohumeral': [
      {
        text: 'Közvetett kapcsolat: a csuklyásizom nem tapad a felkarcsonton, ezért glenohumerális mozgást nem végez. A lapocka helyzetén, vagyis az ízületi árok irányán keresztül befolyásolja a vállízület mozgását.',
        evidence: 'educational-model',
        sourceIds: [NEU, G]
      }
    ]
  },
  movementDetails: [
    {
      movementId: 'clavicular-elevation',
      moving: 'A kulcscsont laterális vége felfelé.',
      relativeTo: 'A szegycsonthoz képest, a szegycsont–kulcscsonti ízületben (a kulcscsont mediális vége a forgáspont közelében marad).',
      jointIds: ['joint-sternoclavicular'],
      regionIds: ['muscle-trapezius-descending'],
      conditions: 'Rögzített fej és nyak mellett, ha a felső rész a vállcsúcsot és a kulcscsont laterális végét emeli – pl. teher tartásakor, vállvonogatáskor, vagy karemeléskor a lapocka rotációjának részeként.',
      claims: [
        { text: 'A felső rész a kulcscsont laterális harmadának hátsó szélén tapad: rögzített fej mellett a vállcsúcsot – a kulcscsont laterális végével együtt – emeli.', evidence: 'anatomical-fact', sourceIds: [G] },
        { text: 'Karemeléskor a kulcscsont a szegycsont–kulcscsonti ízületben emelkedik, hátrahúzódik és hátrafelé forog.', evidence: 'documented-observation', sourceIds: ['ludewig-2009'] }
      ]
    },
    {
      movementId: 'scapular-elevation',
      moving: 'A lapocka, és vele a kulcscsont laterális vége (a vállöv), felfelé.',
      relativeTo: 'A mellkashoz képest; a kulcscsont a szegycsonthoz képest emelkedik (SC ízület), a lapocka a vállcsúcs–kulcscsonti kapcsolaton át követi.',
      jointIds: ['joint-scapulothoracic', 'joint-sternoclavicular', 'joint-acromioclavicular'],
      regionIds: ['muscle-trapezius-descending'],
      conditions: 'Rögzített fej és nyak mellett. Ha a vállöv rögzített, ugyanez a rész a fejet és a nyakat mozgatja (lásd: Fej és nyak).',
      claims: [
        { text: 'A felső rész rögzített fej mellett a vállcsúcsot emeli, mint teher tartásakor.', evidence: 'anatomical-fact', sourceIds: [G] },
        { text: 'Megkülönböztetés: a felső rész a kulcscsonton és a vállcsúcson keresztül emeli a vállövet; a lapocka felső szögét a lapockaemelő izom emeli.', evidence: 'anatomical-fact', sourceIds: [G] },
        { text: 'A rombuszizmok a lapocka alsó szögét hátra és felfelé húzzák, ezért az emelésben segítők lehetnek.', evidence: 'anatomical-fact', sourceIds: [G] }
      ]
    },
    {
      movementId: 'scapular-retraction',
      moving: 'A lapocka a mellkasfal mentén a gerinc felé; vele a kulcscsont laterális vége hátrafelé.',
      relativeTo: 'A mellkashoz képest; a kulcscsont a szegycsont–kulcscsonti ízületben hátrahúzódik.',
      jointIds: ['joint-scapulothoracic', 'joint-sternoclavicular', 'joint-acromioclavicular'],
      regionIds: ['muscle-trapezius-transverse', 'muscle-trapezius-ascending'],
      conditions: 'Pl. a vállak hátrahúzásakor, vagy ha egy erő (kábel, súly) a vállat előre húzza és ezzel szemben kell tartani.',
      claims: [
        { text: 'A teljes csuklyásizom a lapockát hátrahúzza, és a vállat hátrafeszíti.', evidence: 'anatomical-fact', sourceIds: [G] },
        { text: 'A rombuszizmok a csuklyásizom középső és alsó rostjaival együtt húzzák hátra a lapockát.', evidence: 'anatomical-fact', sourceIds: [G] },
        { text: 'A középső rész rostjai közel vízszintesen futnak, ezért húzásuk iránya a retrakcióval esik egybe.', evidence: 'educational-model', sourceIds: [G, NEU] }
      ]
    },
    {
      movementId: 'scapular-depression',
      moving: 'A lapocka (és vele a vállöv) lefelé a mellkasfal mentén.',
      relativeTo: 'A mellkashoz képest; a kulcscsont a szegycsont–kulcscsonti ízületben süllyed.',
      jointIds: ['joint-scapulothoracic', 'joint-sternoclavicular'],
      regionIds: ['muscle-trapezius-ascending'],
      conditions:
        'Akkor dolgozik a süllyesztők ellenében ható erővel szemben, ha a vállövet egy erő felfelé tolja vagy húzza – pl. támaszban (a testsúly a vállakat a fül felé tolja) vagy függeszkedésben –, illetve emelt helyzetből a vállöv aktív lehúzásakor. Terhelés nélküli álló helyzetben a vállöv leengedését a gravitáció is létrehozhatja.',
      claims: [
        { text: 'Az alsó rész segít a lapocka süllyesztésében.', evidence: 'anatomical-fact', sourceIds: [G, SPT] },
        { text: 'A fenti testhelyzetek szemléltető példák: hogy az alsó rész egy adott helyzetben mennyire aktív, azt nem mértük.', evidence: 'educational-model', sourceIds: [NEU] }
      ]
    },
    {
      movementId: 'scapular-upward-rotation',
      moving: 'A lapocka úgy fordul, hogy az ízületi árok felfelé néz, az alsó szög oldalra-előre mozdul, a vállcsúcs emelkedik.',
      relativeTo: 'A mellkashoz képest. Közben a kulcscsont a szegycsont–kulcscsonti ízületben emelkedik és hátrahúzódik, a lapocka a vállcsúcs–kulcscsonti ízületben a kulcscsonthoz képest is fordul.',
      jointIds: ['joint-scapulothoracic', 'joint-sternoclavicular', 'joint-acromioclavicular'],
      regionIds: ['muscle-trapezius-descending', 'muscle-trapezius-ascending'],
      conditions: 'Elsősorban a kar emelésekor (hajlítás, távolítás), különösen vállmagasság fölött, amikor a lapocka rotációja teszi lehetővé a további emelést.',
      claims: [
        { text: 'A felső rész a kulcscsont laterális harmadát és a vállcsúcsot húzza felfelé: a kulcscsont az SC ízületben emelkedik, a vállcsúcs vele együtt mozdul – így a felső rész a kulcscsonton keresztül járul hozzá a forgáshoz.', evidence: 'educational-model', sourceIds: [NEU, G] },
        { text: 'Az alsó rész a lapockatövis mediális végét húzza lefelé és befelé, így a lapocka mediális része lejjebb kerül – ez közvetlenül a lapockán hat.', evidence: 'educational-model', sourceIds: [NEU, G] },
        { text: 'Az elülső fűrészizom alsó, erősebb rostjai az alsó szöget viszik előre, és a csuklyásizommal együtt fordítják a lapockát a szegycsont–kulcscsonti ízület körül, így emelik a vállcsúcsot.', evidence: 'anatomical-fact', sourceIds: [G] },
        { text: 'A három húzás együtt erőpárként fordítja a lapockát; a modell a jellemző irányokat mutatja, nem mért izomaktivitást.', evidence: 'educational-model', sourceIds: [NEU] },
        {
          text: 'A középső rész szerepét a források eltérően írják le: Gray (1918) a középső és az alsó rostokat egyaránt a lapocka rotálójának tartja, a modern kineziológiai leírás inkább a retrakciót és a lapocka mellkasfalon tartását emeli ki. Ellenőrzött oldalszám hiányában ezt nem részletezzük.',
          evidence: 'educational-model',
          sourceIds: [G, NEU]
        }
      ]
    }
  ],
  roles: [
    {
      movementId: 'clavicular-elevation',
      role: 'agonist',
      structureIds: ['muscle-trapezius-descending'],
      note: 'A kulcscsont laterális harmadán tapad: a kulcscsontot a szegycsont–kulcscsonti ízületben emeli. Szemléltető szerepkiosztás.',
      evidence: 'educational-model',
      sourceIds: [G, NEU]
    },
    {
      movementId: 'clavicular-elevation',
      role: 'antagonist',
      structureIds: ['muscle-subclavius'],
      note: 'A kulcscsontot süllyeszti és rögzíti (a címke a nyomaték irányát jelöli).',
      evidence: 'educational-model',
      sourceIds: ['statpearls-pectoral', NEU]
    },
    {
      movementId: 'scapular-elevation',
      role: 'agonist',
      structureIds: ['muscle-trapezius-descending', 'muscle-levator-scapulae'],
      note: 'A felső rész a vállcsúcsot és a kulcscsont laterális végét emeli; a lapockaemelő izom a lapocka felső szögét. Szemléltető szerepkiosztás, rögzített fej mellett.',
      evidence: 'educational-model',
      sourceIds: [G, NEU]
    },
    {
      movementId: 'scapular-elevation',
      role: 'synergist',
      structureIds: ['muscle-rhomboids'],
      note: 'Az alsó szöget hátra és felfelé húzzák (Gray 1918).',
      evidence: 'educational-model',
      sourceIds: [G]
    },
    {
      movementId: 'scapular-elevation',
      role: 'antagonist',
      structureIds: ['muscle-trapezius-ascending', 'muscle-pectoralis-minor', 'muscle-latissimus-dorsi', 'muscle-subclavius'],
      note: 'A vállöv süllyesztői; a széles hátizom a felkarcsonton, a kulcscsont alatti izom a kulcscsonton keresztül hat. A címke a nyomaték irányát jelöli.',
      evidence: 'educational-model',
      sourceIds: [NEU]
    },
    {
      movementId: 'scapular-retraction',
      role: 'agonist',
      structureIds: ['muscle-trapezius-transverse', 'muscle-rhomboids'],
      note: 'Szemléltető szerepkiosztás: a középső rész közel vízszintes rostjai és a rombuszizmok a lapockát a gerinc felé húzzák.',
      evidence: 'educational-model',
      sourceIds: [G, NEU]
    },
    {
      movementId: 'scapular-retraction',
      role: 'synergist',
      structureIds: ['muscle-trapezius-ascending'],
      note: 'Gray (1918) szerint a középső és az alsó rész a rombuszizmokkal együtt húzza hátra a lapockát.',
      evidence: 'educational-model',
      sourceIds: [G]
    },
    {
      movementId: 'scapular-retraction',
      role: 'antagonist',
      structureIds: ['muscle-serratus-anterior', 'muscle-pectoralis-minor'],
      note: 'A lapocka protraktorai (a címke a nyomaték irányát jelöli).',
      evidence: 'educational-model',
      sourceIds: [NEU]
    },
    {
      movementId: 'scapular-depression',
      role: 'agonist',
      structureIds: ['muscle-trapezius-ascending', 'muscle-pectoralis-minor'],
      note: 'Szemléltetett helyzet: a vállöv lehúzása olyan erővel szemben, amely felfelé tolja vagy húzza (pl. támasz, függeszkedés). Az alsó rész a lapockatövis mediális végét, a kis mellizom a hollócsőrnyúlványt húzza lefelé.',
      evidence: 'educational-model',
      sourceIds: [G, NEU]
    },
    {
      movementId: 'scapular-depression',
      role: 'synergist',
      structureIds: ['muscle-latissimus-dorsi', 'muscle-subclavius'],
      note: 'A széles hátizom a felkarcsonton, a kulcscsont alatti izom a kulcscsonton keresztül segítheti a vállöv süllyesztését.',
      evidence: 'educational-model',
      sourceIds: [NEU, 'statpearls-pectoral']
    },
    {
      movementId: 'scapular-depression',
      role: 'antagonist',
      structureIds: ['muscle-trapezius-descending', 'muscle-levator-scapulae'],
      note: 'A vállöv emelői (a címke a nyomaték irányát jelöli).',
      evidence: 'educational-model',
      sourceIds: [NEU]
    },
    {
      movementId: 'scapular-upward-rotation',
      role: 'agonist',
      structureIds: ['muscle-trapezius-descending', 'muscle-trapezius-ascending', 'muscle-serratus-anterior'],
      note: 'Erőpár, karemelés közben: a felső rész a kulcscsonton és a vállcsúcson keresztül emel, az alsó rész a tövis mediális végét húzza lefelé, az elülső fűrészizom az alsó szöget viszi előre-oldalra. Szemléltető szerepkiosztás.',
      evidence: 'educational-model',
      sourceIds: [NEU, G]
    },
    {
      movementId: 'scapular-upward-rotation',
      role: 'synergist',
      structureIds: ['muscle-trapezius-transverse'],
      note: 'Forráskülönbség: Gray (1918) szerint a középső rostok is rotálják a lapockát; a modern kineziológiai leírás inkább stabilizáló szerepet ír le.',
      evidence: 'educational-model',
      sourceIds: [G, NEU]
    },
    {
      movementId: 'scapular-upward-rotation',
      role: 'antagonist',
      structureIds: ['muscle-rhomboids', 'muscle-levator-scapulae', 'muscle-pectoralis-minor'],
      note: 'A lapocka lefelé rotálói (a címke a nyomaték irányát jelöli, nem biztos aktivitást).',
      evidence: 'educational-model',
      sourceIds: [NEU]
    }
  ],
  stabilization: [
    {
      text: 'A lapockát a törzshöz rögzíti, így a lapockáról a felkarra futó izmok hatékonyan tudnak működni. A rögzítés itt nem mozdulatlanságot jelent: mozgás közben a lapocka helyzetét szabályozza.',
      evidence: 'anatomical-fact',
      sourceIds: [SPT, NEU]
    },
    { text: 'A három rész együttműködése a vállöv és a kar helyzetétől függ: a stabilizálás és a mozgatás ugyanannak a működésnek két oldala.', evidence: 'educational-model', sourceIds: [NEU] }
  ],
  notes: [
    { text: 'Felületes izom: bőrön át, a tarkótól a hát közepéig tapintható. Boncoláskor a hát felületes izmai közül elsőként látszik.', evidence: 'anatomical-fact', sourceIds: [SPT] },
    { text: 'A két oldali izom együtt rombusz alakú: két szöge a vállaknál, egy a külső nyakszirti dudornál, egy a T12 tövisnyúlványánál van.', evidence: 'anatomical-fact', sourceIds: [G] },
    { text: 'A nyak hátsó háromszögének hátsó határa; a háromszöget elölről a fejbiccentő izom, alulról a kulcscsont zárja.', evidence: 'anatomical-fact', sourceIds: [SPT] },
    { text: 'A járulékos ideg sérülése után a csuklyásizom gyengül vagy sorvad: a váll lejjebb állhat, és a vállvonogatás ellenállással szemben gyengébb.', evidence: 'anatomical-fact', sourceIds: [SPT] },
    { text: 'Vérellátás: leggyakrabban főként a nyaki haránt artériából (a. transversa cervicis), a felső részhez a lapocka dorzális artériájából, a mélyebb részekhez hátsó bordaközi ágakból is.', evidence: 'anatomical-fact', sourceIds: [SPT] },
    { text: 'Változatok: a háti tövisnyúlványokról való eredés gyakran kisebb, az alsók hiányozhatnak; a nyakszirti eredés hiányozhat; a kulcscsonti tapadás a kulcscsont közepéig is érhet. Ritkán az izom egésze vagy egy része hiányzik.', evidence: 'documented-observation', sourceIds: [G, SPT] }
  ],
  sourceIds: ['fipat-ta2', G, SPT, 'statpearls-sc-joint', 'statpearls-pectoral', 'moore-coa', 'grays-anatomy', NEU, 'ludewig-2009'],
  motionIds: ['trap-elevation', 'trap-retraction', 'trap-depression', 'trap-upward-rotation'],
  exerciseIds: ['dumbbell-shrug', 'chest-supported-row', 'prone-y-raise', 'wall-slide']
};
