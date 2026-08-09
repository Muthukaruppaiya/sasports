import type { CategorySlug } from "./categories";

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: CategorySlug;
  subCategory?: string;
  description: string;
  featured?: boolean;
  priceOnRequest: true;
  price?: number | null;
  stockStatus: "in_stock" | "low" | "on_request";
  active: boolean;
  sizes?: string[];
  imageLabel: string;
  image: string;
  gallery?: string[];
};

export const products: Product[] = [
  {
    id: "1",
    slug: "english-willow-cricket-bat",
    name: "English Willow Cricket Bat",
    brand: "SA Sports",
    category: "bats",
    subCategory: "English Willow",
    description:
      "Match-ready English willow bat from our specialist range. The bat chooses you — come feel the pickup in-store or order via WhatsApp.",
    featured: true,
    priceOnRequest: true,    price: null,    stockStatus: "on_request",    active: true,    sizes: ["Short Handle", "Long Handle", "Junior"],
    imageLabel: "English Willow Bat",
    image: "/images/products/english-willow-bat.png",
  },
  {
    id: "2",
    slug: "new-balance-dc-6001-bat",
    name: "New Balance DC 6001 Bat",
    brand: "New Balance",
    category: "bats",
    subCategory: "English Willow",
    description:
      "New Balance DC 6001 — profile and balance tuned for attacking stroke play. New stock alert: enquire for available grades.",
    featured: true,
    priceOnRequest: true,    price: null,    stockStatus: "on_request",    active: true,    sizes: ["SH", "LH"],
    imageLabel: "NB DC 6001",
    image: "/images/products/nb-dc-6001-bat.png",
  },
  {
    id: "3",
    slug: "mrf-batting-pads",
    name: "MRF Batting Pads",
    brand: "MRF",
    category: "pads",
    subCategory: "Batting Pads",
    description:
      "MRF batting pads with classic protection and a clean match look. Trusted by cricketers worldwide.",
    featured: true,
    priceOnRequest: true,    price: null,    stockStatus: "on_request",    active: true,    sizes: ["Men's", "Youth", "Boys"],
    imageLabel: "MRF Pads",
    image: "/images/products/mrf-batting-pads.png",
  },
  {
    id: "4",
    slug: "gray-nicolls-super-test-batting-pads",
    name: "Gray-Nicolls Super Test Batting Pads",
    brand: "Gray-Nicolls",
    category: "pads",
    subCategory: "Batting Pads",
    description:
      "Gray-Nicolls Super Test pads — premium protection with a classic Test-match silhouette.",
    featured: true,
    priceOnRequest: true,    price: null,    stockStatus: "on_request",    active: true,    sizes: ["Men's", "Youth"],
    imageLabel: "GN Super Test",
    image: "/images/products/gn-super-test-pads.png",
  },
  {
    id: "5",
    slug: "ss-camo-batting-gloves",
    name: "SS Camo Batting Gloves",
    brand: "SS",
    category: "gloves",
    subCategory: "Batting Gloves",
    description:
      "SS Camo batting gloves — bold look, secure grip, and solid finger protection for the middle order.",
    featured: true,
    priceOnRequest: true,    price: null,    stockStatus: "on_request",    active: true,    sizes: ["Adult", "Youth"],
    imageLabel: "SS Camo Gloves",
    image: "/images/products/ss-camo-gloves.png",
  },
  {
    id: "6",
    slug: "ss-orange-white-batting-gloves",
    name: "SS Orange/White Batting Gloves",
    brand: "SS",
    category: "gloves",
    subCategory: "Batting Gloves",
    description:
      "High-visibility SS orange and white batting gloves built for nets and match days.",
    featured: false,
    priceOnRequest: true,    price: null,    stockStatus: "on_request",    active: true,    sizes: ["Adult", "Youth"],
    imageLabel: "SS Orange Gloves",
    image: "/images/products/ss-orange-gloves.png",
  },
  {
    id: "7",
    slug: "dsc-batting-gloves",
    name: "DSC Batting Gloves",
    brand: "DSC",
    category: "gloves",
    subCategory: "Batting Gloves",
    description:
      "DSC batting gloves with modern multi-section protection and a soft palm feel.",
    featured: true,
    priceOnRequest: true,    price: null,    stockStatus: "on_request",    active: true,    sizes: ["Adult", "Youth"],
    imageLabel: "DSC Gloves",
    image: "/images/products/dsc-gloves.png",
  },
  {
    id: "8",
    slug: "tournament-wicket-keeping-gloves-blue",
    name: "Tournament Wicket-Keeping Gloves (Blue)",
    brand: "SA Sports",
    category: "wicket-keeping",
    subCategory: "Keeping Gloves",
    description:
      "Tournament-grade blue wicket-keeping gloves — catch with confidence behind the stumps.",
    featured: true,
    priceOnRequest: true,    price: null,    stockStatus: "on_request",    active: true,    sizes: ["Adult", "Youth"],
    imageLabel: "WK Gloves Blue",
    image: "/images/products/wk-gloves-blue.png",
  },
  {
    id: "9",
    slug: "sg-thigh-pad",
    name: "SG Thigh Pad",
    brand: "SG",
    category: "pads",
    subCategory: "Protection",
    description:
      "SG thigh pad for reliable impact protection when facing the quicks.",
    featured: false,
    priceOnRequest: true,    price: null,    stockStatus: "on_request",    active: true,    sizes: ["One Size", "Youth"],
    imageLabel: "SG Thigh Pad",
    image: "/images/products/sg-thigh-pad.png",
  },
  {
    id: "10",
    slug: "ss-arm-guard",
    name: "SS Arm Guard",
    brand: "SS",
    category: "pads",
    subCategory: "Protection",
    description:
      "SS arm guard — lightweight coverage for the bottom hand when the ball is climbing.",
    featured: false,
    priceOnRequest: true,    price: null,    stockStatus: "on_request",    active: true,    sizes: ["Adult", "Youth"],
    imageLabel: "SS Arm Guard",
    image: "/images/products/ss-arm-guard.png",
  },
  {
    id: "11",
    slug: "adidas-cricket-shoes",
    name: "Adidas Cricket Shoes",
    brand: "Adidas",
    category: "shoes",
    subCategory: "Footwear",
    description:
      "Adidas cricket shoes for grip, support, and all-day comfort on turf and nets.",
    featured: true,
    priceOnRequest: true,    price: null,    stockStatus: "on_request",    active: true,    sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
    imageLabel: "Adidas Shoes",
    image: "/images/products/adidas-cricket-shoes.png",
  },
  {
    id: "12",
    slug: "mini-cricket-gift-set",
    name: "Mini Cricket Gift Set",
    brand: "SA Sports",
    category: "kids-gifts",
    subCategory: "Gift Sets",
    description:
      "Mini cricket gift set — a ready-to-gift starter pack for young players and fans.",
    featured: true,
    priceOnRequest: true,    price: null,    stockStatus: "on_request",    active: true,    sizes: ["Kids"],
    imageLabel: "Mini Gift Set",
    image: "/images/products/mini-gift-set.png",
  },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug && p.active);
}

export function getProductsByCategory(category: string) {
  return products.filter((p) => p.category === category && p.active);
}

export function getFeaturedProducts() {
  return products.filter((p) => p.featured && p.active);
}

export function getRelatedProducts(product: Product, limit = 4) {
  return products
    .filter(
      (p) =>
        p.active && p.category === product.category && p.id !== product.id
    )
    .slice(0, limit);
}

export function getAllBrandsFromProducts() {
  return Array.from(
    new Set(products.filter((p) => p.active).map((p) => p.brand))
  ).sort();
}

export function getAllActiveProducts() {
  return products.filter((p) => p.active);
}
