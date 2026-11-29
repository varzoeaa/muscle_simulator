import type { Nerve } from '../../types';

export const nerves: Nerve[] = [
  {
    id: 'nerve-accessory',
    kind: 'nerve',
    name: { hu: 'Járulékos ideg (XI. agyideg)', en: 'Accessory nerve (cranial nerve XI)', la: 'Nervus accessorius' },
    roots: 'agyideg (XI.); gerincvelői gyökei a felső nyaki szakaszból erednek',
    origin: 'A nyakszirti nagy lyukon át a koponyába lép, a foramen jugularén át kilép, a fejbiccentő izmot ellátja, majd a nyak hátsó háromszögén át a csuklyásizom alá fut.',
    sourceIds: ['statpearls-trapezius', 'grays-1918']
  },
  {
    id: 'nerve-cervical-c3-c4',
    kind: 'nerve',
    name: { hu: 'C3–C4 nyaki idegek ágai', en: 'Branches of cervical nerves C3–C4', la: 'Rami nervorum cervicalium III–IV' },
    roots: 'C3–C4 (ventrális ágak)',
    origin:
      'A nyaki fonat felől érkező ágak. A csuklyásizomhoz futó ágak a StatPearls szerint főként érző (fájdalom) és proprioceptív rostokat visznek. A lapockaemelő izmot Gray (1918) szerint a 3. és 4. nyaki ideg látja el, gyakran a lapocka háti idegének egy ágával együtt.',
    sourceIds: ['statpearls-trapezius', 'grays-1918', 'statpearls-levator-scapulae']
  },
  {
    id: 'nerve-lateral-pectoral',
    kind: 'nerve',
    name: { hu: 'Külső mellizomideg', en: 'Lateral pectoral nerve', la: 'Nervus pectoralis lateralis' },
    roots: 'tipikusan C5–C7 (egyénenként változhat, pl. csak C6–C7)',
    origin: 'A plexus brachialis külső kötegéből (fasciculus lateralis) ered.',
    sourceIds: ['moore-coa', 'statpearls-pectoral', 'lee-2007']
  },
  {
    id: 'nerve-medial-pectoral',
    kind: 'nerve',
    name: { hu: 'Belső mellizomideg', en: 'Medial pectoral nerve', la: 'Nervus pectoralis medialis' },
    roots: 'tipikusan C8–T1 (egyénenként változhat, pl. csak C8)',
    origin: 'A plexus brachialis belső kötegéből (fasciculus medialis) ered.',
    sourceIds: ['moore-coa', 'statpearls-pectoral', 'lee-2007']
  },
  {
    id: 'nerve-subclavius',
    kind: 'nerve',
    name: { hu: 'Kulcscsont alatti ideg', en: 'Nerve to subclavius', la: 'Nervus subclavius' },
    roots: 'tipikusan C5–C6',
    origin: 'A plexus brachialis felső törzséből (truncus superior) ered.',
    sourceIds: ['moore-coa', 'statpearls-pectoral', 'statpearls-sc-joint']
  },
  {
    id: 'nerve-long-thoracic',
    kind: 'nerve',
    name: { hu: 'Hosszú mellkasi ideg', en: 'Long thoracic nerve', la: 'Nervus thoracicus longus' },
    roots: 'C5–C7',
    origin:
      'A karfonat (plexus brachialis) felső részéből, jellemzően a C5–C7 gerincvelői idegekből ered; a középső lépcsőizom mögött, előtte vagy azon át halad, majd az elülső fűrészizom külső felszínén fut lefelé.',
    sourceIds: ['statpearls-serratus', 'moore-coa']
  },
  {
    id: 'nerve-dorsal-scapular',
    kind: 'nerve',
    name: { hu: 'A lapocka háti idege', en: 'Dorsal scapular nerve', la: 'Nervus dorsalis scapulae' },
    roots: 'C5 (gyakran C4 is)',
    origin:
      'A karfonat felső részéből, jellemzően a C5 gerincvelői ideg elülső ágából mint annak első ága ered (a StatPearls szerint a C4–C5 gyökökből). A rombuszizmokat és gyakran a lapockaemelő izmot látja el.',
    sourceIds: ['statpearls-levator-scapulae', 'grays-1918']
  }
];

export const nerveById = (id: string) => nerves.find((n) => n.id === id);
