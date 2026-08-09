export type CategorySlug =
  | "bats"
  | "pads"
  | "gloves"
  | "wicket-keeping"
  | "shoes"
  | "kids-gifts"
  | "jerseys"
  | "engraving";

export type Category = {
  id: string;
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  href: string;
  image: string;
  showInNav: boolean;
  showInHomeTiles: boolean;
  sortOrder: number;
  active: boolean;
};

export const categories: Category[] = [
  {
    id: "cat-bats",
    slug: "bats",
    name: "Cricket Bats",
    shortName: "Bats",
    description: "English willow — match-ready & training.",
    href: "/shop/bats",
    image: "/images/categories/bats.png",
    showInNav: true,
    showInHomeTiles: true,
    sortOrder: 1,
    active: true,
  },
  {
    id: "cat-pads",
    slug: "pads",
    name: "Pads & Guards",
    shortName: "Pads",
    description: "Pads, thigh pads & arm guards.",
    href: "/shop/pads",
    image: "/images/categories/pads.png",
    showInNav: true,
    showInHomeTiles: true,
    sortOrder: 2,
    active: true,
  },
  {
    id: "cat-gloves",
    slug: "gloves",
    name: "Batting Gloves",
    shortName: "Gloves",
    description: "Grip & protection from top brands.",
    href: "/shop/gloves",
    image: "/images/categories/gloves.png",
    showInNav: true,
    showInHomeTiles: true,
    sortOrder: 3,
    active: true,
  },
  {
    id: "cat-keeping",
    slug: "wicket-keeping",
    name: "Wicket-Keeping",
    shortName: "Keeping",
    description: "Gloves built for the glovesman.",
    href: "/shop/wicket-keeping",
    image: "/images/categories/gloves.png",
    showInNav: true,
    showInHomeTiles: false,
    sortOrder: 4,
    active: true,
  },
  {
    id: "cat-shoes",
    slug: "shoes",
    name: "Cricket Shoes",
    shortName: "Shoes",
    description: "Spikes & trainers for every surface.",
    href: "/shop/shoes",
    image: "/images/categories/shoes.png",
    showInNav: true,
    showInHomeTiles: true,
    sortOrder: 5,
    active: true,
  },
  {
    id: "cat-kids",
    slug: "kids-gifts",
    name: "Kids & Gifts",
    shortName: "Kids",
    description: "Starter kits & gift-ready sets.",
    href: "/shop/kids-gifts",
    image: "/images/categories/bats.png",
    showInNav: true,
    showInHomeTiles: false,
    sortOrder: 6,
    active: true,
  },
  {
    id: "cat-jerseys",
    slug: "jerseys",
    name: "Team Jerseys",
    shortName: "Jerseys",
    description: "Custom printing for your squad.",
    href: "/jerseys",
    image: "/images/categories/jerseys.png",
    showInNav: true,
    showInHomeTiles: true,
    sortOrder: 7,
    active: true,
  },
  {
    id: "cat-engraving",
    slug: "engraving",
    name: "Custom Engraving",
    shortName: "Engraving",
    description: "Laser marks that last.",
    href: "/engraving",
    image: "/images/categories/engraving.png",
    showInNav: false,
    showInHomeTiles: true,
    sortOrder: 8,
    active: true,
  },
];

export const brands = [
  "MRF",
  "New Balance",
  "Adidas",
  "SG",
  "SS",
  "DSC",
  "Gray-Nicolls",
  "GK",
  "TON",
] as const;

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug && c.active);
}

export function getHomeCategories() {
  return categories
    .filter((c) => c.showInHomeTiles && c.active)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getNavCategories() {
  return categories
    .filter((c) => c.showInNav && c.active)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}
