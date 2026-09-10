export interface Product {
  id: string;
  name: string;
  category: 'Plastic Tiles' | 'Sika Waterproofing' | 'Adhesives' | 'Plastic Household' | 'Industrial Packaging';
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
  'Plastic Household',
  'Industrial Packaging'
] as const;

export const PRODUCTS: Product[] = [
  // Plastic Tiles
  {
    id: 'pt-1',
    name: 'Deco Tile 200mm x 1000mm',
    category: 'Plastic Tiles',
    subCategory: 'Decorative Floor Tile',
    description: ' plastic tile planks in 200mm x 1000mm format, ideal for premium flooring.',
    features: ['High-impact PVC polymer', 'Waterproof'],
    image: '/tiles 1.jpg'
  },
  {
    id: 'pt-2',
    name: 'Deco Tile 500mm x 500mm',
    category: 'Plastic Tiles',
    subCategory: 'Decorative Floor Tile',
    description: '500mm x 500mm interlocking plastic tiles, designed for durable floors in residential and commercial spaces.',
    features: ['load-bearing capacity', 'Subtle anti-fatigue walking surface', 'Thermal and acoustic sound-deadening', 'Quick loose-lay installation with zero adhesives'],
    image: '/tiles 2.jpg'
  },
  // Sika Waterproofing
  {
    id: 'sw-1',
    name: 'Sika Ceram 50',
    category: 'Sika Waterproofing',
    subCategory: 'Ceramic Adhesive',
    description: 'SikaCeram-50 is cementitious adhesive formulated with cement, selected aggregates, synthestic resins and additive that improve workability, water retention and adhesion.',
    features: ['Ease of operation', 'Excellent degree of water retention', 'Excellent water-resistant performance'],
    image: '/sika ceram 50.jpg'
  },
  {
    id: 'sw-2',
    name: 'Sika Latex',
    category: 'Sika Waterproofing',
    subCategory: 'Waterproofing Emulsion',
    description: 'SikaLatex is a synthetic rubber emulsion that is used as admixture for cementitious bonding bridges and highe quality site-mix mortares.',
    features: ['Increases adhesion', 'Reduces shrinkage and cracking', 'Increased abrasion resistace,'],
    image: '/sika latex.jpg'
  },
  {
    id: 'sw-4',
    name: 'Super Sika Light',
    category: 'Sika Waterproofing',
    subCategory: 'Waterproofing ',
    description: 'Super SikaLight is a powdered waterproofing admixture, which blocks the capillaries and pores in portland cement/sand mortar preventing the movement of moisture.',
    features: ['Convenient powdered form', 'Floor toppings', 'Watertight', 'Economical and easy to use'],
    image: '/sika super light.jpg'
  },
  // Adhesives
  {
    id: 'ad-1',
    name: 'Okong FA700',
    category: 'Adhesives',
    subCategory: 'Premium Contact Glue',
    description: ' Perfect for instant, heavy-duty bonding on wood, rubber, and floor tiles.',
    features: ['Aggressive instant grab', 'Superior water and heat resistance', 'Long-lasting aging resistance',],
    image: '/tiles adhasive.jpg'
  },
 
  // Plastic Household Line
  {
    id: 'ff-2',
    name: 'Bucket 20 Liter',
    category: 'Plastic Household',
    subCategory: 'Plastic Utility Buckets',
    description: '20-liter bucket for house and workplace use and organized with premium-quality plastic storage bucket.',
    features: ['Made for hight-quality, durable plastic', 'Strong and lightweight construction', 'Secure, tight-fitting lid for better protection', 'Reusable and easy to clean'],
    image: '/bucket 20.jpg'
  },
  // Plastic Household Line
  {
    id: 'ff-1',
    name: 'Bucket 10 Liter',
    category: 'Plastic Household',
    subCategory: 'Plastic Utility Buckets',
    description: 'Premium 10-liter plastic bucket made from high-density polymer. Includes a reinforced plastic handle with comfortable grip, perfect for cleaning, washing, and liquid storage.',
    features: ['High-density polymer for durability', 'Reinforced handle with ergonomic grip', 'Stackable design for space-saving storage', 'Versatile for household and industrial use'],
    image: '/backet 10 lit.jpg'
  },
   // Industrial Packaging (Paint, Chemical & Adhesives)
  {
    id: 'ff-3',
    name: 'Bucket 16',
    category: 'Industrial Packaging',
    subCategory: 'Checmical, paint and adhasive',
    description: 'Premium 16-liter industrial plastic bucket, offering a perfect balance between size, weight, and portability. Highly durable and stackable.',
    features: ['Paint, Chemical & Adhesive packaging', 'Chemical & solvent-resistant heavy polymer', 'Reinforced heavy-duty construction','Space-saving stackable nested shape'],
    image: '/bucket 16.jpg'
  },
  {
    id: 'ff-4',
    name: 'Star',
    category: 'Plastic Household',
    subCategory: 'Premium Utility Basin',
    description: ' "Star" premium household plastic basin. Features thick architectural ribs along the rim for  strength, perfect for washing, soaking, and household carrying.',
    features: ['Reinforced horizontal structural ribs', 'Ergonomic molded side-grip handles', 'Food-grade safe non-toxic plastic', 'High drop-impact shatter resistance'],
    image: '/star.jpg'
  },
  {
    id: 'ff-5',
    name: 'Hand Base',
    category: 'Plastic Household',
    subCategory: 'Sanitary Pedestal Base',
    description: 'Sturdy, factory-finished plastic hand base station pedestal. Offers a stable, hygienic platform for supporting portable hand-washing units and basins.',
    features: ['Heavy, stable footing base', 'UV-stabilized weather-resistant coating', 'Easy-to-clean hygiene finish', 'Compatible with various washbasin sizes'],
    image: '/hand base.jpg'
  },
  {
    id: 'ff-6',
    name: 'Big Bowl',
    category: 'Plastic Household',
    subCategory: 'Plastic Bowl',
    description: ' household plastic utility bowl. Perfect for large-scale laundry washing, food preparation, catering setups, and general deep storage.',
    features: [' kitchen & washroom capacity', 'Flexible, shatterproof polymer structure', 'Rolled smooth rim for painless lifting', 'Heat and cold temperature resistant'],
    image: '/big bowl.jpg'
  },
  {
    id: 'ff-7',
    name: 'Basket',
    category: 'Plastic Household',
    subCategory: 'Ventilated Laundry Basket',
    description: 'Multi-functional woven plastic basket. Designed with a stylish mesh pattern for excellent ventilation, ideal for laundry, toy storage, or household organization.',
    features: ['Woven mesh design for high airflow', 'Integrated double side-handles', 'Lightweight yet highly structural design', 'Smooth, snag-free clothing interior'],
    image: '/basket.jpg'
  },
  {
    id: 'ff-8',
    name: 'Clothes Hanger',
    category: 'Plastic Household',
    subCategory: 'Heavy-Duty Clothes Hangers',
    description: 'Premium flexible plastic clothes hangers. Specially engineered with dual non-slip shoulder notches and integrated hooks to hold heavy garments without warping.',
    features: ['Durable kink-free flexible plastic', 'Dual integrated non-slip coat notches', 'Space-saving slimline structural design', 'Integrated bottom trouser bar'],
    image: '/cloth hanger.jpg'
  },
  {
    id: 'ff-9',
    name: 'Wash Hose',
    category: 'Plastic Household',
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
    category: 'Sika Waterproofing'
  },
  {
    url: '/sika latex.jpg',
    title: 'Bathroom Joint Finish',
    category: 'Sika Waterproofing'
  },
  {
    url: '/tiles adhasive.jpg',
    title: 'Okong FA700 Instant Wood Binding',
    category: 'Adhesives'
  },
  {
    url: '/bucket 20.jpg',
    title: 'Industrial Packaging, Paint & Chemical Bucket',
    category: 'Plastic Household'
  },
  {
    url: '/basket.jpg',
    title: 'Organized Storage Baskets in Showroom',
    category: 'Plastic Household'
  }
];