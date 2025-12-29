export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isPopular?: boolean;
}

export const menuItems: MenuItem[] = [
  // Signature Dishes
  {
    id: "jollof-rice",
    name: "Jollof Rice",
    description: "Our legendary smoky party-style Jollof rice, cooked to perfection with rich tomato sauce and aromatic spices. Served with your choice of protein.",
    price: 4500,
    image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?q=80&w=500&auto=format&fit=crop",
    category: "Signature Dishes",
    isPopular: true,
  },
  {
    id: "fried-rice",
    name: "Nigerian Fried Rice",
    description: "Colorful and flavorful fried rice with mixed vegetables, liver, and shrimp. A festive favorite.",
    price: 4000,
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=500&auto=format&fit=crop",
    category: "Signature Dishes",
  },
  {
    id: "suya-platter",
    name: "Suya Platter",
    description: "Thinly sliced beef skewers marinated in our secret yaji spice blend, grilled over charcoal. Served with fresh onions and tomatoes.",
    price: 5500,
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=500&auto=format&fit=crop",
    category: "Signature Dishes",
    isPopular: true,
  },
  // Soups & Stews
  {
    id: "egusi-soup",
    name: "Egusi Soup",
    description: "Rich and creamy melon seed soup loaded with assorted meat, stockfish, and fresh spinach. A Nigerian classic.",
    price: 4500,
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=500&auto=format&fit=crop",
    category: "Soups & Stews",
    isPopular: true,
  },
  {
    id: "efo-riro",
    name: "Efo Riro",
    description: "Yoruba-style spinach stew with assorted proteins, locust beans, and palm oil. Bursting with authentic flavors.",
    price: 4200,
    image: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?q=80&w=500&auto=format&fit=crop",
    category: "Soups & Stews",
  },
  {
    id: "pepper-soup",
    name: "Goat Meat Pepper Soup",
    description: "Spicy and aromatic clear soup with tender goat meat chunks and traditional Nigerian spices. Perfect as a starter.",
    price: 3800,
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=500&auto=format&fit=crop",
    category: "Soups & Stews",
  },
  {
    id: "ofe-nsala",
    name: "Ofe Nsala (White Soup)",
    description: "Igbo delicacy made with catfish, utazi leaves, and aromatic spices. A light but flavorful soup.",
    price: 5000,
    image: "https://images.unsplash.com/photo-1594756202469-9ff9799b2e4e?q=80&w=500&auto=format&fit=crop",
    category: "Soups & Stews",
  },
  // Swallow
  {
    id: "pounded-yam",
    name: "Pounded Yam",
    description: "Smooth and stretchy pounded yam, the perfect companion for any Nigerian soup.",
    price: 1500,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=500&auto=format&fit=crop",
    category: "Swallow",
  },
  {
    id: "amala",
    name: "Amala",
    description: "Soft and smooth yam flour delicacy, dark and delicious. Pairs perfectly with Ewedu or Gbegiri.",
    price: 1200,
    image: "https://images.unsplash.com/photo-1493770348161-369560ae357d?q=80&w=500&auto=format&fit=crop",
    category: "Swallow",
  },
  {
    id: "semo",
    name: "Semo",
    description: "Light and fluffy semolina swallow, a favorite across Nigeria.",
    price: 1000,
    image: "https://images.unsplash.com/photo-1475090169767-40ed8d18f67d?q=80&w=500&auto=format&fit=crop",
    category: "Swallow",
  },
  // Grills & Proteins
  {
    id: "grilled-fish",
    name: "Grilled Tilapia",
    description: "Whole tilapia marinated in pepper sauce and grilled to perfection. Served with plantain.",
    price: 6500,
    image: "https://images.unsplash.com/photo-1544943910-4c1dc44aab44?q=80&w=500&auto=format&fit=crop",
    category: "Grills & Proteins",
  },
  {
    id: "asun",
    name: "Asun (Peppered Goat)",
    description: "Spicy grilled goat meat cubes, charred and caramelized. Incredibly tender and flavorful.",
    price: 5000,
    image: "https://images.unsplash.com/photo-1529694157872-4e0c0f3b238b?q=80&w=500&auto=format&fit=crop",
    category: "Grills & Proteins",
    isPopular: true,
  },
  {
    id: "peppered-snail",
    name: "Peppered Snails",
    description: "Giant African snails cooked in spicy pepper sauce. A true Nigerian delicacy.",
    price: 5500,
    image: "https://images.unsplash.com/photo-1506354666786-959d6d497f1a?q=80&w=500&auto=format&fit=crop",
    category: "Grills & Proteins",
  },
  // Sides
  {
    id: "fried-plantain",
    name: "Fried Plantain (Dodo)",
    description: "Sweet ripe plantains fried to golden perfection. Crispy outside, soft inside.",
    price: 800,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=500&auto=format&fit=crop",
    category: "Sides",
  },
  {
    id: "moi-moi",
    name: "Moi Moi",
    description: "Steamed bean pudding with eggs and fish, wrapped in banana leaves. A protein-rich delicacy.",
    price: 1000,
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=500&auto=format&fit=crop",
    category: "Sides",
  },
  {
    id: "akara",
    name: "Akara (Bean Cakes)",
    description: "Crispy fried bean fritters, perfect for breakfast or as a side dish.",
    price: 600,
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=500&auto=format&fit=crop",
    category: "Sides",
  },
  // Drinks
  {
    id: "chapman",
    name: "Chapman",
    description: "Nigeria's signature cocktail mocktail with Fanta, Sprite, bitters, and fresh fruits.",
    price: 1500,
    image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?q=80&w=500&auto=format&fit=crop",
    category: "Drinks",
    isPopular: true,
  },
  {
    id: "zobo",
    name: "Zobo",
    description: "Refreshing hibiscus drink infused with ginger, cloves, and pineapple. Served chilled.",
    price: 800,
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=500&auto=format&fit=crop",
    category: "Drinks",
  },
  {
    id: "palm-wine",
    name: "Fresh Palm Wine",
    description: "Traditional palm wine, naturally fermented and refreshing. A taste of authentic Nigeria.",
    price: 1200,
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=500&auto=format&fit=crop",
    category: "Drinks",
  },
];

export const categories = [
  "All",
  "Signature Dishes",
  "Soups & Stews",
  "Swallow",
  "Grills & Proteins",
  "Sides",
  "Drinks",
];