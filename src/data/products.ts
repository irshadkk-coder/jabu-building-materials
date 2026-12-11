export type ProductGroup =
  | 'all'
  | 'plumbing-mep'
  | 'civil-masonry'
  | 'drywall-systems'
  | 'finishing-bath';

export type TechnicalVisualType =
  | 'paints'
  | 'electrical'
  | 'water-pumps'
  | 'tile-adhesives'
  | 'gypsum-channels'
  | 'access-panels'
  | 'gypsum-compounds'
  | 'waterproofing'
  | 'water-heaters';

export interface ProductCategory {
  id: string;
  index: string;
  title: string;
  group: Exclude<ProductGroup, 'all'>;
  groupLabel: string;
  description: string;
  items: string[];
  imagePath?: string;
  imageAlt: string;
  technicalVisual?: TechnicalVisualType;
  featured?: boolean;
}

export const productGroupFilters: { id: ProductGroup; label: string }[] = [
  { id: 'all', label: 'All Categories' },
  { id: 'plumbing-mep', label: 'Plumbing & MEP' },
  { id: 'civil-masonry', label: 'Civil & Masonry' },
  { id: 'drywall-systems', label: 'Drywall Systems' },
  { id: 'finishing-bath', label: 'Finishing & Bath' },
];

export const productCategories: ProductCategory[] = [
  {
    id: 'pipes-and-fittings',
    index: '01',
    title: 'Pipes & Fittings',
    group: 'plumbing-mep',
    groupLabel: 'Plumbing & MEP',
    description:
      'Comprehensive pressure, drainage, and water distribution piping systems with matching fittings for residential and commercial projects.',
    items: [
      'PVC Pipes',
      'UPVC Pipes',
      'PPR Pipes',
      'CPVC Pipes',
      'HDPE Pipes',
      'Soundproof Drainage Pipes',
      'Pipe Fittings',
    ],
    imagePath: '/src/assets/images/cat_pipes_fittings_1796625847552.jpg',
    imageAlt:
      'Assorted PVC, UPVC, PPR, CPVC, and HDPE pipes and fittings arranged on a concrete surface',
    featured: true,
  },
  {
    id: 'paints',
    index: '02',
    title: 'Paints',
    group: 'finishing-bath',
    groupLabel: 'Finishing & Bath',
    description:
      'Interior and exterior coating solutions, primers, and surface preparation supplies for clean architectural finishes.',
    items: ['Paint products and related materials'],
    imageAlt: 'Architectural schematic illustration representing paints and coating materials',
    technicalVisual: 'paints',
  },
  {
    id: 'electrical-materials',
    index: '03',
    title: 'Electrical Materials',
    group: 'plumbing-mep',
    groupLabel: 'Plumbing & MEP',
    description:
      'Core electrical distribution and cable management components supporting safe, organized building installations.',
    items: [
      'Wires & Cables',
      'Switches & Sockets',
      'PVC Conduits & Fittings',
      'GI / Metal Trunking',
    ],
    imageAlt:
      'Technical architectural diagram of electrical cables, switches, conduits, and metal trunking',
    technicalVisual: 'electrical',
  },
  {
    id: 'water-pumps',
    index: '04',
    title: 'Water Pumps',
    group: 'plumbing-mep',
    groupLabel: 'Plumbing & MEP',
    description:
      'Dependable pumping solutions designed for clean water transfer, boosting, and circulation across building utilities.',
    items: ['Water Pump Products'],
    imageAlt: 'Technical schematic diagram of a water pump impeller and pressure assembly',
    technicalVisual: 'water-pumps',
  },
  {
    id: 'cement-sand-aggregates',
    index: '05',
    title: 'Cement, Sand & Aggregates',
    group: 'civil-masonry',
    groupLabel: 'Civil & Masonry',
    description:
      'Foundational masonry, plastering, and concrete raw materials supplied for structural and site-preparation works.',
    items: [
      'Cement',
      'White Cement',
      'White Sand',
      'Red Dune Sand',
      'Fine Sand',
      'Plaster Sand',
      'Crushed Aggregates',
    ],
    imagePath: '/src/assets/images/cat_cement_aggregates_1796625847381.jpg',
    imageAlt:
      'White cement, red dune sand, plaster sand, and crushed aggregates displayed in architectural sample trays',
    featured: true,
  },
  {
    id: 'tile-adhesives-accessories',
    index: '06',
    title: 'Tile Adhesives & Accessories',
    group: 'civil-masonry',
    groupLabel: 'Civil & Masonry',
    description:
      'Precision tiling compounds and alignment accessories for durable floor and wall ceramic, porcelain, and stone installations.',
    items: [
      'Tile Glue / Adhesive',
      'Tile Spacers',
      'Levelling Clips',
      'Tile Grout',
    ],
    imageAlt:
      'Technical drawing illustrating tile adhesive bed, spacers, levelling clips, and grout joints',
    technicalVisual: 'tile-adhesives',
  },
  {
    id: 'gypsum-boards',
    index: '07',
    title: 'Gypsum Boards',
    group: 'drywall-systems',
    groupLabel: 'Drywall Systems',
    description:
      'Interior partition and ceiling boards engineered for standard, humid, and fire-rated architectural spaces.',
    items: [
      'Standard Gypsum Boards',
      'Moisture Resistant (MR) Boards',
      'Fire Rated (FR) Boards',
    ],
    imagePath: '/src/assets/images/cat_gypsum_boards_1796625848848.jpg',
    imageAlt:
      'Stacked standard, moisture-resistant, and fire-rated gypsum boards with galvanized steel framing profiles',
    featured: true,
  },
  {
    id: 'gypsum-channels',
    index: '08',
    title: 'Gypsum Channels',
    group: 'drywall-systems',
    groupLabel: 'Drywall Systems',
    description:
      'Galvanized steel studs, tracks, and ceiling framing sections engineered for rigid drywall and suspended ceiling grids.',
    items: ['Drywall Framing Channels & Metal Profiles'],
    imageAlt:
      'Architectural cross-section schematic of C-stud and U-track gypsum metal framing channels',
    technicalVisual: 'gypsum-channels',
  },
  {
    id: 'access-panels',
    index: '09',
    title: 'Access Panels',
    group: 'drywall-systems',
    groupLabel: 'Drywall Systems',
    description:
      'Flush-mounted ceiling and wall inspection hatches allowing clean, discreet access to concealed MEP services.',
    items: ['Ceiling & Wall Inspection Access Panels'],
    imageAlt:
      'Architectural schematic of a recessed flush-mount access panel frame with concealed latch',
    technicalVisual: 'access-panels',
  },
  {
    id: 'gypsum-joint-compounds',
    index: '10',
    title: 'Gypsum Joint Compounds',
    group: 'drywall-systems',
    groupLabel: 'Drywall Systems',
    description:
      'Smooth-finishing jointing and taping compounds formulated for seamless drywall junctions ready for painting.',
    items: ['Drywall Jointing & Finishing Compounds'],
    imageAlt:
      'Technical diagram showing taped gypsum board seam and smooth finishing compound layer',
    technicalVisual: 'gypsum-compounds',
  },
  {
    id: 'waterproofing-chemicals',
    index: '11',
    title: 'Waterproofing Chemicals',
    group: 'civil-masonry',
    groupLabel: 'Civil & Masonry',
    description:
      'Protective waterproofing solutions designed to safeguard wet areas, roofs, basements, and concrete structures from moisture ingress.',
    items: ['Waterproofing Coatings & Chemical Treatments'],
    imageAlt:
      'Technical cross-section showing multi-layer waterproofing barrier over concrete substrate',
    technicalVisual: 'waterproofing',
  },
  {
    id: 'water-heaters',
    index: '12',
    title: 'Water Heaters',
    group: 'plumbing-mep',
    groupLabel: 'Plumbing & MEP',
    description:
      'Reliable hot water storage and heating units suitable for residential apartments, villas, and commercial facilities.',
    items: ['Electric Storage & Heating Units'],
    imageAlt:
      'Technical schematic of an insulated water heater cylinder with inlet, outlet, and heating element',
    technicalVisual: 'water-heaters',
  },
  {
    id: 'bathroom-fittings-accessories',
    index: '13',
    title: 'Bathroom Fittings & Accessories',
    group: 'finishing-bath',
    groupLabel: 'Finishing & Bath',
    description:
      'Complete sanitaryware trim, mixers, drainage hardware, and functional bathroom accessories crafted for clean modern interiors.',
    items: [
      'Basin Mixers',
      'Shower Mixers',
      'Health Faucets / Shattaf',
      'Rain Showers',
      'Angle Valves',
      'Floor Drains',
      'Bottle Traps',
      'Bathroom Accessories',
    ],
    imagePath: '/src/assets/images/cat_bathroom_fittings_1796625849700.jpg',
    imageAlt:
      'Brushed metal basin mixer, rain shower head, brass angle valve, and stainless steel floor drain on travertine stone',
    featured: true,
  },
];
