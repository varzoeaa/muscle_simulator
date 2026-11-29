import type { Muscle } from '../../types';

/**
 * Lapockaemelő izom (musculus levator scapulae) – anatómiai adatlap. Eredés, tapadás,
 * változatok, beidegzés és működés: Gray's Anatomy 20. kiadás (1918, 435. o., közkincs, teljes
 * szöveg) és a StatPearls „Anatomy, Head and Neck, Levator Scapulae Muscles” (2023, teljes
 * szöveg). A vállöv kineziológiája (erőpárok, lefelé rotáció): Neumann (2017).
 */
const M = 'muscle-levator-scapulae';
const G = 'grays-1918';
const SPL = 'statpearls-levator-scapulae';
const NEU = 'neumann-kinesiology';
const ANAT = [G, SPL];

export const levatorScapulae: Muscle = {
  id: M,
  kind: 'muscle',
  status: 'available',
  name: { hu: 'Lapockaemelő izom', en: 'Levator scapulae', la: 'Musculus levator scapulae' },
  summary:
    'Hosszúkás izom a nyak hátsó és oldalsó részén. A C1–C4 csigolyák harántnyúlványaitól a lapocka belső széléig fut, a felső szög és a lapockatövis töve között. Felső részét a fejbiccentő izom, alsó részét a csuklyásizom takarja. Beidegzése a lapocka háti ideg és a C3–C4 nyaki idegek. Rögzített nyak mellett a lapocka felső szögét emeli, és részt vesz a lapocka lefelé rotációjában; rögzített vállöv mellett a nyakat az azonos oldal felé hajlítja és forgatja.',
  defaultViewId: 'posterior',
  atlasViewIds: ['posterior'],
  viewNotes: {
    posterior:
      'Sematikus oktatási ábra (hátulnézet). A lapockaemelő izom a csuklyásizom felső része alatt fekszik, ezért mély rétegként jelenik meg: kiválasztva a felületes izmok áttetszők. Az eredés a C1–C4 harántnyúlványokon van, a középvonal mellett oldalt; hátulról ezek a nyúlványok nem látszanak, ezért a jelölés hozzávetőleges. A tapadás a lapocka belső szélén, a felső szög és a tövis töve között látszik. Az izom felső részét takaró fejbiccentő izom nincs megrajzolva.'
  },
  regions: [],
  origin: [
    {
      type: 'origin',
      description: {
        hu: 'Ínas nyúlványokkal az atlasz és az axis (C1–C2) harántnyúlványáról, valamint a C3 és C4 csigolya harántnyúlványának hátsó gumójáról',
        en: 'By tendinous slips from the transverse processes of the atlas and axis and the posterior tubercles of the transverse processes of C3 and C4',
        la: 'Processus transversi atlantis et axis; tubercula posteriora processuum transversorum C3–C4'
      },
      structureIds: ['bone-cervical-transverse-processes'],
      extent: 'line',
      sourceIds: ANAT
    }
  ],
  insertion: [
    {
      type: 'insertion',
      description: {
        hu: 'A lapocka belső (gerinc felőli) széle, a felső szög és a lapockatövis tövénél lévő sima, háromszögletű felszín között',
        en: 'Medial (vertebral) border of the scapula, between the superior angle and the smooth triangular surface at the root of the spine',
        la: 'Margo medialis scapulae (inter angulum superiorem et radicem spinae)'
      },
      structureIds: ['bone-scapula-medial-border', 'bone-scapula-superior-angle'],
      extent: 'line',
      sourceIds: ANAT
    }
  ],
  innervation: [
    {
      text: 'Gray (1918) szerint a 3. és 4. nyaki ideg látja el, gyakran a lapocka háti idegének egy ágával együtt.',
      evidence: 'anatomical-fact',
      sourceIds: [G]
    },
    {
      text: 'A StatPearls szerint jellemzően a lapocka háti ideg (n. dorsalis scapulae, C4–C5) látja el, amely a rombuszizmokat is beidegzi; emellett a nyaki fonatból a C3–C4 nyaki idegek is elláthatják.',
      evidence: 'anatomical-fact',
      sourceIds: [SPL]
    },
    {
      text: 'A két forrás ugyanazt a két idegforrást nevezi meg, de eltérő hangsúllyal. Az alkalmazás ezért mindkettőt tanítja, és egyiket sem nevezi kizárólagosnak.',
      evidence: 'educational-model',
      sourceIds: [G, SPL]
    }
  ],
  nerveIds: ['nerve-dorsal-scapular', 'nerve-cervical-c3-c4'],
  functions: [
    { text: 'Rögzített fej és nyak mellett a lapocka felső (mediális) szögét emeli.', evidence: 'anatomical-fact', sourceIds: [G, SPL] },
    { text: 'Fő működése a lapocka emelése, amelyben a csuklyásizommal és a rombuszizmokkal működik együtt.', evidence: 'anatomical-fact', sourceIds: [SPL] },
    { text: 'Részt vesz a lapocka lefelé rotációjában: az ízületi árok lefelé fordul.', evidence: 'anatomical-fact', sourceIds: [SPL, NEU] },
    { text: 'Rögzített vállöv mellett a nyakat az azonos oldal felé hajlítja és ugyanabba az irányba forgatja; a StatPearls a nyak feszítésében is segítőnek írja le.', evidence: 'anatomical-fact', sourceIds: [G, SPL] },
    {
      text: 'A felkarcsonton nem tapad, ezért vállízületi mozgást nem végez; a kar mozgását a lapocka helyzetén keresztül befolyásolja.',
      evidence: 'educational-model',
      sourceIds: [NEU, G]
    }
  ],
  functionSections: [
    {
      title: 'Vállövi működés: a lapocka mozgatása',
      claims: [
        { text: 'Emelés (eleváció): rögzített fej mellett a lapocka felső szögét húzza felfelé a nyaki csigolyák felé.', evidence: 'anatomical-fact', sourceIds: [G, SPL] },
        {
          text: 'Megkülönböztetés: a csuklyásizom felső része a kulcscsonton és a vállcsúcson keresztül emeli a vállövet, a lapockaemelő izom közvetlenül a lapocka felső szögét emeli.',
          evidence: 'anatomical-fact',
          sourceIds: [G]
        },
        {
          text: 'Lefelé rotáció: a felső szöget felfelé-befelé húzza, így az ízületi árok lefelé fordul. Ebben a rombuszizmokkal és a kis mellizommal működik együtt; a szerepkiosztás oktatási modell.',
          evidence: 'educational-model',
          sourceIds: [SPL, NEU]
        },
        {
          text: 'A StatPearls a lefelé rotálók között a csuklyásizom leszálló rostjait is felsorolja. Ezt nem vesszük át, mert a kineziológiai leírásban a felső rész a lapocka felfelé rotációjában vesz részt.',
          evidence: 'educational-model',
          sourceIds: [SPL, NEU]
        }
      ]
    },
    {
      title: 'Nyak (rögzített vállöv mellett)',
      claims: [
        { text: 'Egyoldali működés: a nyakat az azonos oldal felé hajlítja, és ugyanabba az irányba forgatja.', evidence: 'anatomical-fact', sourceIds: [G, SPL] },
        { text: 'A StatPearls szerint a nyak feszítésében (hátrahajlításában) is segít.', evidence: 'anatomical-fact', sourceIds: [SPL] }
      ]
    }
  ],
  jointIds: ['joint-scapulothoracic', 'joint-acromioclavicular', 'joint-sternoclavicular'],
  jointNotes: {
    'joint-scapulothoracic': [
      {
        text: 'Funkcionális kapcsolat, nem valódi ízület. A lapockát nem rögzíti szalag a mellkashoz: helyzetét a rajta tapadó izmok, köztük a lapockaemelő izom, dinamikusan stabilizálják.',
        evidence: 'anatomical-fact',
        sourceIds: [SPL]
      },
      { text: 'A lapockaemelő izom közvetlenül a lapocka belső szélén tapad, ezért a lapocka emelésében és lefelé rotációjában ezen a kapcsolaton hat.', evidence: 'anatomical-fact', sourceIds: ANAT }
    ],
    'joint-acromioclavicular': [
      { text: 'Közvetett kapcsolat: a lapocka mozgása közben a lapocka a kulcscsonthoz képest ebben az ízületben fordul.', evidence: 'educational-model', sourceIds: [NEU] }
    ],
    'joint-sternoclavicular': [
      { text: 'Közvetett kapcsolat: a lapocka emelésekor a kulcscsont laterális vége is emelkedik, ami a szegycsont–kulcscsonti ízületben jön létre. A lapockaemelő izom a kulcscsonton nem tapad.', evidence: 'educational-model', sourceIds: [NEU, G] }
    ]
  },
  movementDetails: [
    {
      movementId: 'scapular-elevation',
      moving: 'A lapocka felső szöge felfelé, a nyaki csigolyák felé; vele a lapocka és a vállöv.',
      relativeTo: 'A mellkashoz képest; a kulcscsont laterális vége a szegycsont–kulcscsonti ízületben követi.',
      jointIds: ['joint-scapulothoracic', 'joint-sternoclavicular', 'joint-acromioclavicular'],
      regionIds: [M],
      conditions: 'Rögzített fej és nyak mellett, pl. vállvonogatáskor vagy teher tartásakor. Ha a vállöv rögzített, az izom a nyakat mozgatja (lásd: Nyak).',
      claims: [
        { text: 'Rögzített fej mellett a lapocka felső (mediális) szögét emeli.', evidence: 'anatomical-fact', sourceIds: [G] },
        { text: 'A lapocka emelésében a csuklyásizommal és a rombuszizmokkal működik együtt.', evidence: 'anatomical-fact', sourceIds: [SPL] },
        { text: 'A rombuszizmok a lapocka alsó szögét hátra és felfelé húzzák, ezért az emelésben segítők lehetnek.', evidence: 'anatomical-fact', sourceIds: [G] }
      ]
    },
    {
      movementId: 'scapular-downward-rotation',
      moving: 'A lapocka úgy fordul, hogy az ízületi árok lefelé néz, az alsó szög a gerinc felé, a felső szög felfelé mozdul.',
      relativeTo: 'A mellkashoz képest; a lapocka a vállcsúcs–kulcscsonti ízületben a kulcscsonthoz képest is fordul.',
      jointIds: ['joint-scapulothoracic', 'joint-acromioclavicular'],
      regionIds: [M],
      conditions: 'Szemléltető helyzetek: emelt karból a kar leengedése, vagy a kar lehúzása ellenállással szemben. A rotáció mértékét és az izom aktivitását nem mértük.',
      claims: [
        { text: 'A lapockaemelő izom más izmokkal együtt lefelé rotálja a lapockát, az ízületi árok lefelé fordul.', evidence: 'anatomical-fact', sourceIds: [SPL] },
        { text: 'Erőpár-modell: a lapockaemelő a felső szöget felfelé, a rombuszizmok a belső szélt felfelé-befelé, a kis mellizom a hollócsőrnyúlványt lefelé húzza.', evidence: 'educational-model', sourceIds: [NEU] }
      ]
    }
  ],
  roles: [
    {
      movementId: 'scapular-elevation',
      role: 'agonist',
      structureIds: [M, 'muscle-trapezius-descending'],
      note: 'A lapockaemelő a lapocka felső szögét, a csuklyásizom felső része a vállcsúcsot és a kulcscsont laterális végét emeli. Szemléltető szerepkiosztás, rögzített fej mellett.',
      evidence: 'educational-model',
      sourceIds: [G, SPL]
    },
    {
      movementId: 'scapular-elevation',
      role: 'synergist',
      structureIds: ['muscle-rhomboids'],
      note: 'Az alsó szöget hátra és felfelé húzzák (Gray 1918); a StatPearls az emelésben együttműködőként írja le őket.',
      evidence: 'educational-model',
      sourceIds: [G, SPL]
    },
    {
      movementId: 'scapular-elevation',
      role: 'antagonist',
      structureIds: ['muscle-trapezius-ascending', 'muscle-pectoralis-minor', 'muscle-latissimus-dorsi', 'muscle-subclavius'],
      note: 'A vállöv süllyesztői (a címke a nyomaték irányát jelöli).',
      evidence: 'educational-model',
      sourceIds: [NEU]
    },
    {
      movementId: 'scapular-downward-rotation',
      role: 'agonist',
      structureIds: [M, 'muscle-rhomboids', 'muscle-pectoralis-minor'],
      note: 'A lapocka lefelé rotálói. Szemléltető szerepkiosztás.',
      evidence: 'educational-model',
      sourceIds: [SPL, NEU]
    },
    {
      movementId: 'scapular-downward-rotation',
      role: 'antagonist',
      structureIds: ['muscle-trapezius-descending', 'muscle-trapezius-ascending', 'muscle-serratus-anterior'],
      note: 'A felfelé rotáció erőpárja (a címke a nyomaték irányát jelöli).',
      evidence: 'educational-model',
      sourceIds: [NEU, G]
    },
    {
      movementId: 'scapular-upward-rotation',
      role: 'agonist',
      structureIds: ['muscle-trapezius-descending', 'muscle-trapezius-ascending', 'muscle-serratus-anterior'],
      note: 'Erőpár: a csuklyásizom felső és alsó része és az elülső fűrészizom fordítja felfelé a lapockát.',
      evidence: 'educational-model',
      sourceIds: [NEU, G]
    },
    {
      movementId: 'scapular-upward-rotation',
      role: 'antagonist',
      structureIds: [M],
      note: 'A lapockaemelő izom a lefelé rotálók közé tartozik (a címke a nyomaték irányát jelöli, nem biztos aktivitást).',
      evidence: 'educational-model',
      sourceIds: [SPL, NEU]
    }
  ],
  stabilization: [
    {
      text: 'A lapockát nem rögzíti szalag a mellkashoz. Helyzetét a rajta tapadó izmok, köztük a lapockaemelő izom, dinamikusan stabilizálják, így a kar széles mozgástartományban mozoghat.',
      evidence: 'anatomical-fact',
      sourceIds: [SPL]
    },
    { text: 'A lapockaemelő izom a tengelyvázat (nyaki gerinc) köti össze a felső végtag vázával (lapocka).', evidence: 'anatomical-fact', sourceIds: [SPL] }
  ],
  notes: [
    { text: 'A név a latin „levare” (emelni) igéből származik, és az izom fő működésére utal.', evidence: 'anatomical-fact', sourceIds: [SPL] },
    { text: 'Felső részét a fejbiccentő izom, alsó részét a csuklyásizom takarja. A nyak hátsó háromszögének alját alkotja a fejbiccentő izom, a csuklyásizom és a kulcscsont között.', evidence: 'anatomical-fact', sourceIds: [SPL] },
    { text: 'Vérellátás: főként a lapocka háti artériából (a nyaki haránt artéria mély ága); ennek eredését a szakirodalom eltérően írja le, leggyakrabban a kulcscsont alatti artériából ered.', evidence: 'anatomical-fact', sourceIds: [SPL] },
    {
      text: 'Változatok: a csigolyai eredések száma változó. Nyúlvány érheti a nyakszirtcsontot vagy a csecsnyúlványt, a csuklyásizmot, a lépcsőizmokat, az elülső fűrészizmot vagy az 1–2. bordát. Az izom több részre is oszolhat, és az elülső fűrészizommal kisebb-nagyobb mértékben összenőhet.',
      evidence: 'documented-observation',
      sourceIds: [G, SPL]
    },
    {
      text: 'Lapockaemelő-szindróma: nyomásérzékenység a lapocka felső-belső szögénél; az izmot nyújtó mozdulatok fokozzák a panaszt. Egyik feltételezett oka a tapadás, az elülső fűrészizom eredése és a lapocka között lévő nyálkatömlő.',
      evidence: 'documented-observation',
      sourceIds: [SPL]
    },
    { text: 'Pattanó lapocka szindróma: a lapocka felső-belső szögének csontos elváltozásai, például a lapockaemelő tapadásának ismétlődő sérülése vagy leszakadása is szerepet játszhatnak benne.', evidence: 'documented-observation', sourceIds: [SPL] },
    { text: 'A nyaki izom-pólya eredetű (myofasciális) fájdalom egyik leggyakrabban érintett izma, és a triggerpontok gyakori helye.', evidence: 'documented-observation', sourceIds: [SPL] },
    { text: 'A csuklyásizom bénulásakor végzett Eden–Lange-műtétben a lapockaemelő izom inát a vállcsúcsra helyezik át, hogy pótolja a kiesett működést.', evidence: 'documented-observation', sourceIds: [SPL] }
  ],
  sourceIds: ['fipat-ta2', G, SPL, NEU],
  motionIds: ['ls-elevation', 'ls-downward-rotation'],
  exerciseIds: ['dumbbell-shrug', 'wide-grip-pulldown']
};
