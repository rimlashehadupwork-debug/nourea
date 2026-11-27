export type Category = {
  id: string;
  name: string;
  slug: string;
  image: string;
};

export type Metal =
  | "18k Soft Gold"
  | "Rose Gold"
  | "Champagne Vermeil";

export type Badge = "Bestseller" | "New" | "Limited" | "Signature";

export type Product = {
  id: string;
  name: string;
  slug: string;
  price: string;
  metal: Metal;
  metals: Metal[];
  sizes: string[];
  category: string;
  description: string;
  images: string[];
  badge: Badge;
};

export type Occasion = {
  title: string;
  slug: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: "cat-rings",
    name: "Rings",
    slug: "rings",
    image: "/images/cat-rings.jpg",
  },
  {
    id: "cat-necklaces",
    name: "Necklaces",
    slug: "necklaces",
    image: "/images/cat-necklaces.jpg",
  },
  {
    id: "cat-earrings",
    name: "Earrings",
    slug: "earrings",
    image: "/images/cat-earrings.jpg",
  },
  {
    id: "cat-bracelets",
    name: "Bracelets",
    slug: "bracelets",
    image: "/images/cat-bracelets.jpg",
  },
  {
    id: "cat-sets",
    name: "Sets",
    slug: "sets",
    image: "/images/cat-sets.jpg",
  },
  {
    id: "cat-custom",
    name: "Custom Jewelry",
    slug: "custom-jewelry",
    image: "/images/cat-sets.jpg",
  },
];

export const featuredProducts: Product[] = [
  {
    id: "prod-01",
    name: "Aurora Band",
    slug: "aurora-band",
    price: "Rs. 14,500",
    metal: "18k Soft Gold",
    category: "rings",
    description:
      "A feather-light band in 18k soft gold, polished to a quiet lustre for everyday wear.",
    images: ["/images/cat-rings.jpg", "/images/cat-rings.jpg"],
    metals: ["18k Soft Gold", "Rose Gold", "Champagne Vermeil"],
    sizes: ["5", "6", "7", "8", "9"],
    badge: "Bestseller",
  },
  {
    id: "prod-02",
    name: "Solstice Pendant",
    slug: "solstice-pendant",
    price: "Rs. 22,900",
    metal: "Champagne Vermeil",
    category: "necklaces",
    description:
      "A single champagne vermeil disc on a whisper-fine chain that catches light with every movement.",
    images: ["/images/cat-necklaces.jpg", "/images/cat-necklaces.jpg"],
    metals: ["Champagne Vermeil", "18k Soft Gold", "Rose Gold"],
    sizes: ["One Size"],
    badge: "New",
  },
  {
    id: "prod-03",
    name: "Rosé Drop Earrings",
    slug: "rose-drop-earrings",
    price: "Rs. 18,750",
    metal: "Rose Gold",
    category: "earrings",
    description:
      "Sculptural rose-gold drops, balanced to frame the face with a soft, romantic glow.",
    images: ["/images/cat-earrings.jpg", "/images/cat-earrings.jpg"],
    metals: ["Rose Gold", "18k Soft Gold", "Champagne Vermeil"],
    sizes: ["One Size"],
    badge: "Signature",
  },
  {
    id: "prod-04",
    name: "Élan Cuff",
    slug: "elan-cuff",
    price: "Rs. 26,400",
    metal: "18k Soft Gold",
    category: "bracelets",
    description:
      "An open cuff in 18k soft gold, hand-finished with a subtle hammered texture.",
    images: ["/images/cat-bracelets.jpg", "/images/cat-bracelets.jpg"],
    metals: ["18k Soft Gold", "Rose Gold", "Champagne Vermeil"],
    sizes: ["S", "M", "L"],
    badge: "Limited",
  },
  {
    id: "prod-05",
    name: "Vow Bridal Set",
    slug: "vow-bridal-set",
    price: "Rs. 48,900",
    metal: "Champagne Vermeil",
    category: "sets",
    description:
      "A coordinated set of pendant and studs in champagne vermeil, made for the aisle and beyond.",
    images: ["/images/cat-sets.jpg", "/images/cat-sets.jpg"],
    metals: ["Champagne Vermeil", "18k Soft Gold", "Rose Gold"],
    sizes: ["One Size"],
    badge: "Bestseller",
  },
  {
    id: "prod-06",
    name: "Aurelia Signet",
    slug: "aurelia-signet",
    price: "Rs. 31,200",
    metal: "Rose Gold",
    category: "rings",
    description:
      "A modern signet in rose gold, its clean face ready for a monogram or a quiet statement.",
    images: ["/images/cat-rings.jpg", "/images/cat-rings.jpg"],
    metals: ["Rose Gold", "18k Soft Gold", "Champagne Vermeil"],
    sizes: ["5", "6", "7", "8", "9"],
    badge: "New",
  },
  {
    id: "prod-07",
    name: "Lumière Chain",
    slug: "lumiere-chain",
    price: "Rs. 28,600",
    metal: "18k Soft Gold",
    category: "necklaces",
    description:
      "A fluid 18k soft gold chain that layers effortlessly, luminous on its own or stacked.",
    images: ["/images/cat-necklaces.jpg", "/images/cat-necklaces.jpg"],
    metals: ["18k Soft Gold", "Rose Gold", "Champagne Vermeil"],
    sizes: ["One Size"],
    badge: "Signature",
  },
  {
    id: "prod-08",
    name: "Heirloom Keepsake",
    slug: "heirloom-keepsake",
    price: "Rs. 36,800",
    metal: "Champagne Vermeil",
    category: "custom-jewelry",
    description:
      "A bespoke champagne vermeil keepsake, engraved to hold a name, a date, a memory.",
    images: ["/images/cat-sets.jpg", "/images/cat-sets.jpg"],
    metals: ["Champagne Vermeil", "18k Soft Gold", "Rose Gold"],
    sizes: ["One Size"],
    badge: "Limited",
  },
];

export const occasions: Occasion[] = [
  {
    title: "Bridal Edit",
    slug: "bridal-edit",
    image: "/images/occasion-bridal.jpg",
  },
  {
    title: "Everyday Elegance",
    slug: "everyday-elegance",
    image: "/images/occasion-everyday.jpg",
  },
  {
    title: "Festive Grace",
    slug: "festive-grace",
    image: "/images/occasion-festive.jpg",
  },
  {
    title: "Gifting",
    slug: "gifting",
    image: "/images/occasion-gifting.jpg",
  },
];