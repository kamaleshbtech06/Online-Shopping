const products = [
  {
    id: 1,
    name: "Ashwood Pour-Over Stand",
    maker: "Studio Kern",
    price: 68,
    category: "Kitchen",
    material: "Solid ash, blackened steel",
    stock: 12,
    rating: 4.8,
    reviewCount: 34,
    description:
      "A single-piece ash stand cut to hold a ceramic dripper steady over any mug. Each board is hand-sanded and finished with food-safe oil, so the grain stays visible and the wood ages with use.",
    image:
      "https://images.unsplash.com/photo-1526040652367-ac003a0475fe?w=800&q=80",
    reviews: [
      { name: "Priya M.", rating: 5, text: "Sturdy and beautiful, exactly as pictured." },
      { name: "Tom R.", rating: 4, text: "Great stand, wish it came in a darker finish." },
    ],
  },
  {
    id: 2,
    name: "Kiln Stoneware Bowl, Set of 4",
    maker: "Moor & Clay",
    price: 96,
    category: "Tableware",
    material: "Reduction-fired stoneware",
    stock: 6,
    rating: 4.9,
    reviewCount: 51,
    description:
      "Four nesting bowls thrown on the wheel and reduction-fired for the mottled iron-speckle glaze. No two sets finish the same way; that variation is the point.",
    image:
      "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&q=80",
    reviews: [
      { name: "Anika S.", rating: 5, text: "Each bowl is slightly different, love that." },
      { name: "Dev K.", rating: 5, text: "Perfect weight and glaze. Worth the price." },
    ],
  },
  {
    id: 3,
    name: "Selvage Canvas Market Bag",
    maker: "Harbor Goods",
    price: 54,
    category: "Textile",
    material: "12oz waxed canvas, leather straps",
    stock: 20,
    rating: 4.6,
    reviewCount: 22,
    description:
      "Built from a bolt-end of waxed selvage canvas that would otherwise go to scrap. Bar-tacked at every stress point and sized to carry a week of groceries.",
    image:
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=800&q=80",
    reviews: [
      { name: "Meera J.", rating: 4, text: "Tough bag, straps could be a bit longer." },
    ],
  },
  {
    id: 4,
    name: "Low Brass Table Lamp",
    maker: "Aldern Works",
    price: 142,
    category: "Lighting",
    material: "Spun brass, linen shade",
    stock: 4,
    rating: 4.7,
    reviewCount: 18,
    description:
      "A short, weighted base spun from raw brass sheet, left unlacquered so it darkens naturally at the fingerprints and edges. Pairs with a warm 2700K bulb.",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80",
    reviews: [
      { name: "Rahul V.", rating: 5, text: "Warm light, gorgeous patina already forming." },
    ],
  },
  {
    id: 5,
    name: "Cedar Cutting Board, Long",
    maker: "Studio Kern",
    price: 78,
    category: "Kitchen",
    material: "Aromatic cedar",
    stock: 15,
    rating: 4.5,
    reviewCount: 27,
    description:
      "A 20-inch board with a hand-carved finger groove and a slight lip on one edge to catch juice. Cedar's natural oils keep it food-safe without added finish.",
    image:
      "https://cdn.phototourl.com/free/2026-08-06-0739a4ae-120b-4f9c-8f0e-77dfeb261680.jpg",
    reviews: [
      { name: "Leela P.", rating: 4, text: "Smells amazing, great for bread." },
    ],
  },
  {
    id: 6,
    name: "Wool Floor Throw",
    maker: "North Loom",
    price: 118,
    category: "Textile",
    material: "Undyed merino wool",
    stock: 9,
    rating: 4.9,
    reviewCount: 40,
    description:
      "Woven on a floor loom in undyed merino, left in its natural cream and grey so the fiber itself carries the pattern instead of dye.",
    image:
      "https://images.unsplash.com/photo-1600166898405-da9535204843?w=800&q=80",
    reviews: [
      { name: "Sanjay T.", rating: 5, text: "Incredibly soft, holds up to daily use." },
    ],
  },
  {
    id: 7,
    name: "Hand-Blown Amber Glasses, Set of 2",
    maker: "Moor & Clay",
    price: 62,
    category: "Tableware",
    material: "Hand-blown glass",
    stock: 18,
    rating: 4.6,
    reviewCount: 15,
    description:
      "Each glass is blown individually, so the amber tint and bubble pattern vary slightly pair to pair. Comfortable weight for daily use.",
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&q=80",
    reviews: [
      { name: "Nina F.", rating: 4, text: "Beautiful color, a bit delicate so handle with care." },
    ],
  },
  {
    id: 8,
    name: "Iron Pendant Light",
    maker: "Aldern Works",
    price: 168,
    category: "Lighting",
    material: "Blackened iron, opal glass",
    stock: 3,
    rating: 4.8,
    reviewCount: 12,
    description:
      "A simple dome pendant, hand-formed from iron sheet and finished with a blackened patina. Opal glass diffuser softens the light for over-table hanging.",
    image:
      "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=800&q=80",
    reviews: [
      { name: "Owen D.", rating: 5, text: "Exactly the industrial look I wanted." },
    ],
  },
];

export default products;
