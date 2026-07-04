export interface Product {
  id: string;
  name: string;
  category: 'Plastic Tiles' | 'Sika Waterproofing' | 'Adhesives' | 'Household Finished Materials';
  subCategory: string;
  description: string;
  features: string[];
  image: string;
  isComingSoon?: boolean;
}

export const CATEGORIES = [
  'Plastic Tiles',
  'Sika Waterproofing',
  'Adhesives',
  'Household Finished Materials'
] as const;

export const PRODUCTS: Product[] = [
  // Plastic Tiles
  {
    id: 'pt-1',
    name: 'Deco Tile 200mm x 1000mm',
    category: 'Plastic Tiles',
    subCategory: 'Decorative Border Tile',
    description: 'Elegant interlocking plastic tile planks in 200mm x 1000mm format, ideal for premium borders and decorative edges.',
    features: ['High-impact PVC polymer', 'Precision interlocking tongue-and-groove', 'Waterproof & anti-slip texture', 'Chemical & abrasion resistant'],
    image: '/tiles 1.jpg'
  },
  {
    id: 'pt-2',
    name: 'Deco Tile 500mm x 500mm',
    category: 'Plastic Tiles',
    subCategory: 'Interlocking Floor Tile',
    description: 'Heavy-duty 500mm x 500mm interlocking plastic tiles, designed for durable floors in residential and commercial spaces.',
    features: ['Extra heavy load-bearing capacity', 'Subtle anti-fatigue walking surface', 'Thermal and acoustic sound-deadening', 'Quick loose-lay installation with zero adhesives'],
    image: '/tiles 2.jpg'
  },
  // Sika Waterproofing
  {
    id: 'sw-1',
    name: 'Sika Ceram 50',
    category: 'Sika Waterproofing',
    subCategory: 'Tile Adhesive Mortar',
    description: 'High-performance cementitious powder adhesive for installing ceramic, mosaic, and clay tiles on vertical and horizontal walls and floors.',
    features: ['Exceptional bonding strength', 'Anti-slip formula for vertical walls', 'Excellent water-resistant performance', 'Extended open-working time'],
    image: '/sika ceram 50.jpg'
  },
  {
    id: 'sw-2',
    name: 'Sika Latex',
    category: 'Sika Waterproofing',
    subCategory: 'Waterproofing Emulsion',
    description: 'Synthetic rubber polymer emulsion used as an admixture for premium bonding slurries, concrete repairs, floor screeds, and high-waterproof masonry plasters.',
    features: ['Significantly increases adhesion', 'Improves water-tightness and sealing', 'Enhances elasticity and tensile strength', 'Reduces concrete shrinkage cracking'],
    image: '/sika latex.jpg'
  },
  {
    id: 'sw-4',
    name: 'Super Sika Light',
    category: 'Sika Waterproofing',
    subCategory: 'Waterproofing Powder',
    description: 'Advanced powder admixture acting as an ultra-efficient water-resisting sealant for mortar, cement renders, plasters, and concrete structural foundations.',
    features: ['High-efficiency moisture barrier', 'Improves plastic mortar workability', 'Prevents salt efflorescence and dampness', 'Chlorine and corrosive-free compound'],
    image: '/sika super light.jpg'
  },
  // Adhesives
  {
    id: 'ad-1',
    name: 'Okong FA700',
    category: 'Adhesives',
    subCategory: 'Premium Contact Glue',
    description: 'High-strength synthetic rubber contact adhesive. Perfect for instant, heavy-duty bonding of wood, laminates, leather, rubber, metal, and floor tiles.',
    features: ['Aggressive instant grab', 'Superior water and heat resistance', 'Long-lasting aging resistance', 'Versatile multi-substrate adhesion'],
    image: '/tiles adhasive.jpg'
  },
  // Household Finished Materials
  {
    id: 'ff-1',
    name: 'Bucket 10 Liter',
    category: 'Household Finished Materials',
    subCategory: 'Plastic Utility Buckets',
    description: 'Premium 10-liter plastic bucket made from high-density polymer. Includes a reinforced metal handle with comfortable grip, perfect for cleaning, washing, and liquid storage.',
    features: ['Thick, impact-resistant plastic walls', 'Sturdy galvanized steel handle', 'Integrated drip-free pouring spout', 'Sleek, easy-to-clean design'],
    image: '/backet 10 lit.jpg'
  },
  {
    id: 'ff-2',
    name: 'Bucket 20 Liter',
    category: 'Household Finished Materials',
    subCategory: 'Industrial Utility Buckets',
    description: 'Extra-large 20-liter multi-purpose utility bucket. Specially engineered for construction mixing, industrial storage, bulk household cleaning, and heavy load carrying.',
    features: ['Colossal storage capacity', 'Extra thick reinforced base ring', 'Molded heavy-duty plastic handle', 'Double-lip leak-resistant top rim'],
    image: '/bucket 20.jpg'
  },
  {
    id: 'ff-3',
    name: 'Bucket 16',
    category: 'Household Finished Materials',
    subCategory: 'Medium Utility Buckets',
    description: 'Elegant 16-liter medium plastic utility bucket, offering a perfect balance between size, weight, and portability. Highly durable and stackable.',
    features: ['Optimized 16L carrying capacity', 'Sturdy plastic-molded carry handle', 'Scratch and chemical-resistant surface', 'Space-saving stackable nested shape'],
    image: '/bucket 16.jpg'
  },
  {
    id: 'ff-4',
    name: 'Star',
    category: 'Household Finished Materials',
    subCategory: 'Premium Utility Basin',
    description: 'The legendary "Star" premium household plastic basin. Features thick architectural ribs along the rim for supreme strength, perfect for washing, soaking, and household carrying.',
    features: ['Reinforced horizontal structural ribs', 'Ergonomic molded side-grip handles', 'Food-grade safe non-toxic plastic', 'High drop-impact shatter resistance'],
    image: '/star.jpg'
  },
  {
    id: 'ff-5',
    name: 'Hand Base',
    category: 'Household Finished Materials',
    subCategory: 'Sanitary Pedestal Base',
    description: 'Sturdy, factory-finished plastic hand base station pedestal. Offers a stable, hygienic platform for supporting portable hand-washing units and basins.',
    features: ['Heavy, stable footing base', 'UV-stabilized weather-resistant coating', 'Easy-to-clean hygiene finish', 'Compatible with various washbasin sizes'],
    image: '/hand base.jpg'
  },
  {
    id: 'ff-6',
    name: 'Big Bowl',
    category: 'Household Finished Materials',
    subCategory: 'Colossal Plastic Bowl',
    description: 'Extra-large household plastic utility bowl. Perfect for large-scale laundry washing, food preparation, catering setups, and general deep storage.',
    features: ['Massive kitchen & washroom capacity', 'Flexible, shatterproof polymer structure', 'Rolled smooth rim for painless lifting', 'Heat and cold temperature resistant'],
    image: '/big bowl.jpg'
  },
  {
    id: 'ff-7',
    name: 'Basket',
    category: 'Household Finished Materials',
    subCategory: 'Ventilated Laundry Basket',
    description: 'Multi-functional woven plastic basket. Designed with a stylish mesh pattern for excellent ventilation, ideal for laundry, toy storage, or household organization.',
    features: ['Woven mesh design for high airflow', 'Integrated double side-handles', 'Lightweight yet highly structural design', 'Smooth, snag-free clothing interior'],
    image: '/basket.jpg'
  },
  {
    id: 'ff-8',
    name: 'Clothes Hanger',
    category: 'Household Finished Materials',
    subCategory: 'Heavy-Duty Clothes Hangers',
    description: 'Premium flexible plastic clothes hangers. Specially engineered with dual non-slip shoulder notches and integrated hooks to hold heavy garments without warping.',
    features: ['Durable kink-free flexible plastic', 'Dual integrated non-slip coat notches', 'Space-saving slimline structural design', 'Integrated bottom trouser bar'],
    image: '/cloth hanger.jpg'
  },
  {
    id: 'ff-9',
    name: 'Wash Hose',
    category: 'Household Finished Materials',
    subCategory: 'Flexible Hose',
    description: 'Durable and flexible wash hose designed for high pressure and heavy-duty usage around construction and home environments.',
    features: ['Kink-resistant flexible material', 'High pressure durability', 'UV-stabilized for outdoor use', 'Easy attachment fittings'],
    image: '/hose.jpg'
  }
];

export const GALLERY_IMAGES = [
  {
    url: '/tiles 1.jpg',
    title: 'Modern Deco Tile Border Accent',
    category: 'Plastic Tiles'
  },
  {
    url: '/tiles 2.jpg',
    title: 'Premium Deco Interlocking Floor Grid',
    category: 'Plastic Tiles'
  },
  {
    url: '/sika ceram 50.jpg',
    title: 'Precision Tiling with Sika Ceram 50',
    category: 'Waterproofing'
  },
  {
    url: '/sika latex.jpg',
    title: 'Bathroom Joint Finish',
    category: 'Waterproofing'
  },
  {
    url: '/tiles adhasive.jpg',
    title: 'Okong FA700 Instant Wood Binding',
    category: 'Adhesives'
  },
  {
    url: '/bucket 20.jpg',
    title: 'Durable Bucket Utility Collection',
    category: 'Finished Materials'
  },
  {
    url: '/basket.jpg',
    title: 'Organized Storage Baskets in Showroom',
    category: 'Finished Materials'
  }
];