import type { ImageKey } from "./images";

export type Size = "XS" | "S" | "M" | "L" | "XL";

export interface GalleryImage {
  key: ImageKey;
  label: string;
  alt: string;
}

export interface Product {
  id: string;
  name: string;
  drop: string;
  price: number; // USD, whole dollars
  currency: "USD";
  edition: number;
  short: string;
  description: string;
  sizes: Size[];
  gallery: GalleryImage[];
  specs: { label: string; value: string }[];
  materials: string[];
  care: string[];
}

export const BOMBER: Product = {
  id: "rosette-bomber",
  name: "Rosette Bomber",
  drop: "Drop 01",
  price: 1280,
  currency: "USD",
  edition: 300,
  short:
    "Oversized lambskin bomber, heat-embossed with a full leopard coat that disappears in shade and shows up in a spotlight.",
  description:
    "An oversized black leather bomber with tonal embossed leopard rosettes, designed around the power and mystery of the black leopard. Ribbed cuffs, a heavy two-way zip, quilted black lining.",
  sizes: ["XS", "S", "M", "L", "XL"],
  gallery: [
    {
      key: "product_front",
      label: "Front",
      alt: "Rosette Bomber, front view: oversized black lambskin bomber with ribbed collar, cuffs and hem, on a crimson backdrop.",
    },
    {
      key: "product_back",
      label: "Back",
      alt: "Rosette Bomber, back view: the embossed rosette pattern catching the top light across the shoulders.",
    },
    {
      key: "product_lining",
      label: "Lining",
      alt: "Rosette Bomber laid open to show the quilted black satin lining.",
    },
    {
      key: "product_cuff",
      label: "Cuff & zip",
      alt: "Macro of the ribbed knit cuff and the heavy matte black two-way zip.",
    },
    {
      key: "rosette_macro",
      label: "Rosettes",
      alt: "Macro of black lambskin leather with tonal leopard rosettes revealed by raking light.",
    },
    {
      key: "portrait",
      label: "On body",
      alt: "Model wearing the Rosette Bomber unzipped over a black tee.",
    },
  ],
  specs: [
    { label: "Made", value: "300 pieces" },
    { label: "Leather", value: "1.1 mm lambskin" },
    { label: "Fit", value: "Boxy, drop shoulder" },
    { label: "Closure", value: "Two-way matte zip" },
    { label: "Lining", value: "Quilted black satin" },
    { label: "Trims", value: "Heavy rib knit" },
  ],
  materials: [
    "Shell: 100% lambskin leather, 1.1 mm, full-coat heat emboss",
    "Lining: 100% polyester satin, diamond-quilted with light wadding",
    "Rib: 70% wool, 30% polyamide",
    "Hardware: matte black two-way zip, enamel-coated pulls",
  ],
  care: [
    "Specialist leather clean only",
    "Hang on a broad hanger, away from direct heat",
    "Condition the leather twice a year",
    "Rain marks: blot, never rub",
  ],
};

/** Body measurements in cm. The bomber is cut oversized: take your usual size. */
export const SIZE_GUIDE: { size: Size; chest: string; length: string; sleeve: string; fits: string }[] = [
  { size: "XS", chest: "118", length: "64", sleeve: "60", fits: "Chest 84–89" },
  { size: "S", chest: "124", length: "66", sleeve: "61", fits: "Chest 90–95" },
  { size: "M", chest: "130", length: "68", sleeve: "62", fits: "Chest 96–101" },
  { size: "L", chest: "136", length: "70", sleeve: "63", fits: "Chest 102–107" },
  { size: "XL", chest: "142", length: "72", sleeve: "64", fits: "Chest 108–114" },
];

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}
