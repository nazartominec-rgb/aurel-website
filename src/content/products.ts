export type Product = {
  slug: string;
  name: string;
  fabric: string;
  price: number;
  colors: { name: string; hex: string }[];
};

export type Collection = {
  slug: string;
  name: string;
  note: string;
};

export const products: Product[] = [
  {
    slug: "satin-ivory",
    name: "Комплект Ivory",
    fabric: "Єгипетський сатин, 600 TC",
    price: 6900,
    colors: [
      { name: "Слонова кістка", hex: "#efe9dd" },
      { name: "Пісок", hex: "#d9cbb3" },
    ],
  },
  {
    slug: "linen-stone",
    name: "Комплект Stone",
    fabric: "Праний льон, стоун-вош",
    price: 7800,
    colors: [
      { name: "Камінь", hex: "#b8b0a3" },
      { name: "Графіт", hex: "#55524c" },
    ],
  },
  {
    slug: "percale-white",
    name: "Комплект Blanc",
    fabric: "Бавовняний перкаль, 400 TC",
    price: 5400,
    colors: [
      { name: "Білий", hex: "#fbfaf7" },
      { name: "Туман", hex: "#dfe1de" },
    ],
  },
];

export const collections: Collection[] = [
  { slug: "satin", name: "Сатин", note: "М’який блиск і прохолода" },
  { slug: "linen", name: "Льон", note: "Природна фактура, що дихає" },
  { slug: "percale", name: "Перкаль", note: "Свіжість хрусткої бавовни" },
];

export function formatPrice(uah: number) {
  return `${uah.toLocaleString("uk-UA")} ₴`;
}
