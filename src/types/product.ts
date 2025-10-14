export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  features: string[];
  specifications: {
    thickness?: string;
    width?: string;
    length?: string;
    coating?: string;
    warranty?: string;
  };
  isOnSale?: boolean;
  isLimitedOffer?: boolean;
  freeDelivery: boolean;
  colors?: string[];
}

import boxProfileImg from "@/assets/box-profile.jpg";
import versatileImg from "@/assets/versatile.jpg";
import romantileImg from "@/assets/romantile.jpg";
import corrugatedImg from "@/assets/corrugated-iron-sheet.jpg";
import royalAluZincImg from "@/assets/royal-alu-zinc.jpg";
import royalTileImg from "@/assets/royal-tile.jpg";

export const products: Product[] = [
  {
    id: "box-profile",
    name: "BOX PROFILE",
    price: 470,
    image: boxProfileImg,
    description: "Versatile and durable box profile mabati sheets perfect for residential and commercial roofing applications.",
    features: [
      "Weather resistant coating",
      "Easy installation",
      "Long-lasting durability",
      "Available in multiple colors"
    ],
    specifications: {
      thickness: "0.3mm - 0.5mm",
      width: "1000mm",
      length: "2m - 6m",
      coating: "Galvanized steel with color coating",
      warranty: "15 years"
    },
    freeDelivery: true,
    colors: ["Blue", "Red", "Green", "Grey", "Brown"]
  },
  {
    id: "versatile",
    name: "VERSATILE",
    price: 555,
    image: versatileImg,
    description: "Premium versatile tile-style mabati that combines aesthetic appeal with superior weather protection.",
    features: [
      "Tile-like appearance",
      "Superior water drainage",
      "UV resistant coating",
      "Premium finish"
    ],
    specifications: {
      thickness: "0.4mm - 0.6mm",
      width: "1200mm",
      length: "2m - 6m",
      coating: "Stone-coated steel",
      warranty: "20 years"
    },
    isOnSale: true,
    isLimitedOffer: true,
    freeDelivery: true,
    colors: ["Terracotta", "Brown", "Grey", "Green"]
  },
  {
    id: "romantile",
    name: "ROMANTILE",
    price: 550,
    image: romantileImg,
    description: "Elegant Roman tile design that brings classic Mediterranean aesthetics to modern Kenyan homes.",
    features: [
      "Classic Roman tile design",
      "Enhanced curb appeal",
      "Excellent weather resistance",
      "Low maintenance"
    ],
    specifications: {
      thickness: "0.4mm - 0.6mm",
      width: "1200mm",
      length: "2m - 6m",
      coating: "Stone-coated steel with ceramic granules",
      warranty: "20 years"
    },
    isOnSale: true,
    isLimitedOffer: true,
    freeDelivery: true,
    colors: ["Terracotta", "Brown", "Charcoal", "Green"]
  },
  {
    id: "corrugated-iron-sheet",
    name: "CORRUGATED IRON SHEET",
    price: 390,
    image: corrugatedImg,
    description: "Traditional and reliable corrugated iron sheets offering excellent value for money and proven performance.",
    features: [
      "Cost-effective solution",
      "Proven durability",
      "Easy to install",
      "Versatile applications"
    ],
    specifications: {
      thickness: "0.25mm - 0.5mm",
      width: "900mm",
      length: "2m - 6m",
      coating: "Galvanized with optional color coating",
      warranty: "10 years"
    },
    isLimitedOffer: true,
    freeDelivery: true,
    colors: ["Natural", "Blue", "Red", "Green", "Grey"]
  },
  {
    id: "royal-alu-zinc",
    name: "ROYAL ALU-ZINC MABATI",
    price: 390,
    image: royalAluZincImg,
    description: "Advanced aluminum-zinc alloy coating provides superior corrosion resistance and longevity.",
    features: [
      "Superior corrosion resistance",
      "Aluminum-zinc coating",
      "Extended lifespan",
      "Excellent value"
    ],
    specifications: {
      thickness: "0.3mm - 0.5mm",
      width: "1000mm",
      length: "2m - 6m",
      coating: "55% Aluminum, 43.5% Zinc, 1.5% Silicon",
      warranty: "25 years"
    },
    isLimitedOffer: true,
    freeDelivery: true,
    colors: ["Natural Metallic", "Blue", "Red", "Green"]
  },
  {
    id: "royal-tile",
    name: "ROYAL TILE",
    price: 600,
    image: royalTileImg,
    description: "Premium royal tile design offering the ultimate in style and weather protection for luxury homes.",
    features: [
      "Luxury tile appearance",
      "Premium stone coating",
      "Superior weather protection",
      "Elegant finish"
    ],
    specifications: {
      thickness: "0.5mm - 0.7mm",
      width: "1300mm",
      length: "2m - 6m",
      coating: "Multi-layer stone-coated steel",
      warranty: "25 years"
    },
    isOnSale: true,
    isLimitedOffer: true,
    freeDelivery: true,
    colors: ["Forest Green", "Chocolate Brown", "Charcoal", "Wine Red"]
  }
];