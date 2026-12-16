import type { Product } from "../types/product";

export const PRODUCTS: Product[] = [
  {
    category: "Frutas",
    price: "R$ 5,00",
    stocked: true,
    name: "Maçã",
  },
  {
    category: "Frutas",
    price: "R$ 8,00",
    stocked: true,
    name: "Pitaya",
  },
  {
    category: "Frutas",
    price: "R$ 12,00",
    stocked: false,
    name: "Maracujá",
  },
  {
    category: "Verduras",
    price: "R$ 4,00",
    stocked: true,
    name: "Espinafre",
  },
  {
    category: "Verduras",
    price: "R$ 10,00",
    stocked: false,
    name: "Abóbora",
  },
  {
    category: "Verduras",
    price: "R$ 6,00",
    stocked: true,
    name: "Ervilha",
  },
];