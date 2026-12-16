// Fertilizer range. Values are typical industry specifications for each standard grade.
// Final specifications are fixed per contract and confirmed by the producer's certificate of analysis.

export type Spec = { label: string; value: string };
export type Product = {
  slug: string;
  name: string;
  short: string;
  grade: string; // N-P-K
  category: 'Nitrogen' | 'Phosphate' | 'Potash' | 'Compound';
  formula: string;
  cas: string;
  hs: string;
  image: { src: string; alt: string; credit?: string; creditUrl?: string };
  summary: string;
  about: string[];
  forms: string[];
  specs: Spec[];
  uses: string[];
  crops: string[];
  packaging: string[];
};

const PACKAGING = [
  '50 kg woven polypropylene bags with PE liner',
  '1,000–1,250 kg jumbo bags (FIBC)',
  'Bulk, by vessel',
];

export const products: Product[] = [
  {
    slug: 'urea',
    name: 'Urea',
    short: 'Urea 46%',
    grade: '46-0-0',
    category: 'Nitrogen',
    formula: 'CO(NH₂)₂',
    cas: '57-13-6',
    hs: '3102.10',
    image: { src: '/images/products/urea.jpg', alt: 'Sample of white urea granules', credit: 'LHcheM, Wikimedia Commons, CC BY-SA 3.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:Sample_of_Urea.jpg' },
    summary: 'The most concentrated solid nitrogen fertilizer, supplied prilled or granular.',
    about: [
      'Urea carries 46% nitrogen, the highest of any common solid fertilizer, which keeps freight and handling cost per unit of nitrogen low.',
      'Granular urea has larger, harder particles suited to bulk blending and mechanical spreading. Prilled urea is smaller and dissolves faster.',
    ],
    forms: ['Granular', 'Prilled'],
    specs: [
      { label: 'Grades', value: 'Agricultural grade; technical grade per supplier specification' },
      { label: 'Total nitrogen (N)', value: '46.0% min' },
      { label: 'Biuret', value: '1.0% max' },
      { label: 'Moisture', value: '0.5% max' },
      { label: 'Particle size, granular', value: '2–4 mm, 90% min' },
      { label: 'Particle size, prilled', value: '0.85–2.8 mm, 90% min' },
      { label: 'Appearance', value: 'White, free-flowing, treated against caking' },
    ],
    uses: ['Basal and top dressing', 'Bulk blending (granular)', 'Industrial and technical uses (by agreement)'],
    crops: ['Rice', 'Maize', 'Wheat', 'Sugarcane', 'Vegetables'],
    packaging: PACKAGING,
  },
  {
    slug: 'ammonium-sulphate',
    name: 'Ammonium Sulphate',
    short: 'Ammonium Sulphate',
    grade: '21-0-0 + 24S',
    category: 'Nitrogen',
    formula: '(NH₄)₂SO₄',
    cas: '7783-20-2',
    hs: '3102.21',
    image: { src: '/images/products/ammonium-sulphate.jpg', alt: 'Sample of ammonium sulphate crystals', credit: 'Adam Rędzikowski, Wikimedia Commons, CC BY-SA 4.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:Ammonium_sulfate_sample.jpg' },
    summary: 'Nitrogen plus sulphur in one product, for sulphur-deficient and alkaline soils.',
    about: [
      'Ammonium sulphate supplies 21% nitrogen and 24% sulphur. The sulphur supports protein formation in crops such as oilseeds and pulses.',
      'Its acidifying effect makes it a common choice on alkaline soils. It is available as crystals or as compacted granules for blending.',
    ],
    forms: ['Crystalline', 'Granular'],
    specs: [
      { label: 'Grades', value: 'Crystal or granular, per supplier specification' },
      { label: 'Nitrogen (N)', value: '21.0% min' },
      { label: 'Sulphur (S)', value: '24.0% min' },
      { label: 'Moisture', value: '1.0% max' },
      { label: 'Free acid (as H₂SO₄)', value: '0.2% max' },
      { label: 'Particle size, granular', value: '2–4 mm, 90% min' },
      { label: 'Appearance', value: 'White to off-white crystals or granules' },
    ],
    uses: ['Nitrogen and sulphur supply', 'Alkaline soils', 'Bulk blending (granular)'],
    crops: ['Rice', 'Canola and oilseeds', 'Sugarcane', 'Tea', 'Potatoes'],
    packaging: PACKAGING,
  },
  {
    slug: 'dap',
    name: 'Diammonium Phosphate (DAP)',
    short: 'DAP',
    grade: '18-46-0',
    category: 'Phosphate',
    formula: '(NH₄)₂HPO₄',
    cas: '7783-28-0',
    hs: '3105.30',
    image: { src: '/images/products/dap.jpg', alt: 'Diammonium phosphate (DAP) granules', credit: 'Suyash Dwivedi, Wikimedia Commons, CC BY-SA 4.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:DAP_(Diammonium_Phosphate)_Granules_(1).jpg' },
    summary: 'The most widely traded phosphate fertilizer, with nitrogen for early growth.',
    about: [
      'DAP combines 46% phosphate (P₂O₅) with 18% nitrogen. Phosphorus drives root development, energy transfer and seed formation.',
      'Its high nutrient content and good handling make it the standard phosphate source for planting applications worldwide.',
    ],
    forms: ['Granular'],
    specs: [
      { label: 'Total nitrogen (N)', value: '18.0% min' },
      { label: 'Available phosphate (P₂O₅)', value: '46.0% min' },
      { label: 'Moisture', value: '2.5% max' },
      { label: 'Particle size', value: '2–4 mm, 90% min' },
      { label: 'Appearance', value: 'Dark brown to black granules (yellow by request)' },
    ],
    uses: ['Basal application at planting', 'Bulk blending'],
    crops: ['Wheat', 'Maize', 'Rice', 'Cotton', 'Pulses'],
    packaging: PACKAGING,
  },
  {
    slug: 'map',
    name: 'Monoammonium Phosphate (MAP)',
    short: 'MAP',
    grade: '11-52-0',
    category: 'Phosphate',
    formula: 'NH₄H₂PO₄',
    cas: '7722-76-1',
    hs: '3105.40',
    image: { src: '/images/products/map.jpg', alt: 'Sample of monoammonium phosphate (MAP) crystals in a glass dish', credit: 'Milda 444, Wikimedia Commons, CC BY-SA 4.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:Dihydrogenfosfore%C4%8Dnan_amonn%C3%BD.jpg' },
    summary: 'The highest phosphate content of the common granular fertilizers.',
    about: [
      'MAP contains 52% P₂O₅ and 11% nitrogen. Its lower ammonium content makes it gentler on germinating seed than DAP.',
      'Granular MAP is used for direct application and blending. Water-soluble technical grades serve fertigation.',
    ],
    forms: ['Granular', 'Water-soluble (technical grade)'],
    specs: [
      { label: 'Total nitrogen (N)', value: '11.0% min' },
      { label: 'Available phosphate (P₂O₅)', value: '52.0% min' },
      { label: 'Moisture', value: '2.0% max' },
      { label: 'Particle size', value: '2–4 mm, 90% min' },
      { label: 'Appearance', value: 'Grey to brown granules' },
    ],
    uses: ['Basal application', 'Bulk blending', 'Fertigation (water-soluble grade)'],
    crops: ['Cereals', 'Potatoes', 'Vegetables', 'Fruit', 'Canola'],
    packaging: PACKAGING,
  },
  {
    slug: 'mop',
    name: 'Muriate of Potash (MOP)',
    short: 'MOP / KCl',
    grade: '0-0-60',
    category: 'Potash',
    formula: 'KCl',
    cas: '7447-40-7',
    hs: '3104.20',
    image: { src: '/images/products/mop.jpg', alt: 'Compacted fertilizer-grade potassium chloride', credit: 'Abbas cucaniensis, Wikimedia Commons, CC BY-SA 4.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:Compacted_potassium_chloride,_fertilizer_grade.jpg' },
    summary: 'Potassium chloride, the main source of potassium for crops.',
    about: [
      'MOP supplies 60% K₂O. Potassium regulates water use, strengthens stems and improves crop quality and disease tolerance.',
      'Granular MOP suits blending and spreading. Standard grade is finer and suits direct application and compound production.',
    ],
    forms: ['Granular', 'Standard'],
    specs: [
      { label: 'Potassium oxide (K₂O)', value: '60.0% min' },
      { label: 'Potassium chloride (KCl)', value: '95.0% min' },
      { label: 'Moisture', value: '1.0% max' },
      { label: 'Particle size, granular', value: '2–4 mm, 90% min' },
      { label: 'Particle size, standard', value: '0.2–1.0 mm' },
      { label: 'Appearance', value: 'Pink to red, or white' },
    ],
    uses: ['Basal application', 'Bulk blending (granular)', 'Compound fertilizer production'],
    crops: ['Oil palm', 'Sugarcane', 'Bananas', 'Rice', 'Maize'],
    packaging: PACKAGING,
  },
  {
    slug: 'npk',
    name: 'NPK Compound Fertilizers',
    short: 'NPK',
    grade: 'Multiple grades',
    category: 'Compound',
    formula: 'Blend; no single formula',
    cas: 'Multiple (recorded per N-P-K grade)',
    hs: '3105.20',
    image: { src: '/images/products/npk.jpg', alt: 'NPK 19-19-19 compound fertilizer', credit: 'Suyash Dwivedi, Wikimedia Commons, CC BY-SA 4.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:NPK_19-19-19_Fertilizer_(1).jpg' },
    summary: 'Nitrogen, phosphate and potash in one granule, in stated ratios.',
    about: [
      'Compound NPK fertilizers deliver all three primary nutrients in every granule, giving an even spread and a single application.',
      'Each ratio is a separate grade. Common grades are listed below, and other ratios, including grades with magnesium, sulphur or trace elements, can be sourced on request.',
    ],
    forms: ['Granular compound', 'Water-soluble'],
    specs: [
      { label: 'CAS', value: 'Multiple; recorded per N-P-K ratio, form and particle size' },
      { label: 'Common grades', value: '15-15-15, 16-16-16, 20-10-10, 12-12-17 + 2MgO, 19-19-19 (water-soluble)' },
      { label: 'Custom ratios', value: 'On request' },
      { label: 'Moisture', value: '1.5% max' },
      { label: 'Particle size', value: '2–4 mm, 90% min' },
      { label: 'Appearance', value: 'Coloured granules; colour varies by grade and producer' },
    ],
    uses: ['Balanced basal application', 'Single-pass fertilization', 'Fertigation (water-soluble grades)'],
    crops: ['Vegetables', 'Fruit', 'Coffee and tea', 'Cereals', 'Plantation crops'],
    packaging: PACKAGING,
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const INQUIRY = {
  incoterms: ['FOB', 'CFR', 'CIF', 'Not sure'],
  packaging: ['50 kg bags', 'Jumbo bags', 'Bulk', 'Not sure'],
};
