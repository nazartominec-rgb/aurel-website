/**
 * Каталог AUREL — статичні дані.
 * УВАГА: назви, ціни та характеристики — приклади, поки клієнт не надасть реальний асортимент.
 */

export type FabricSlug = "satin" | "linen" | "percale";

export type SizeSlug = "single" | "double" | "euro" | "family";

export type Product = {
  slug: string;
  name: string;
  collection: FabricSlug;
  fabric: string;
  description: string;
  /** Ціна в гривнях для кожного розміру */
  prices: Record<SizeSlug, number>;
  colors: { name: string; hex: string }[];
  composition: string;
  details: string[];
};

export type Collection = {
  slug: FabricSlug;
  name: string;
  note: string;
  care: string[];
};

export const sizes: { slug: SizeSlug; name: string; duvet: string; sheet: string; pillows: string }[] = [
  { slug: "single", name: "1.5-спальний", duvet: "150 × 215", sheet: "160 × 220", pillows: "50 × 70 — 2 шт." },
  { slug: "double", name: "2-спальний", duvet: "180 × 215", sheet: "200 × 220", pillows: "50 × 70 — 2 шт." },
  { slug: "euro", name: "Євро", duvet: "200 × 220", sheet: "220 × 240", pillows: "50 × 70 — 2 шт." },
  { slug: "family", name: "Сімейний", duvet: "150 × 215 — 2 шт.", sheet: "220 × 240", pillows: "50 × 70 — 2 шт." },
];

export const collections: Collection[] = [
  {
    slug: "satin",
    name: "Сатин",
    note: "М’який блиск і прохолода",
    care: ["Прання при 40 °C у делікатному режимі", "Сушити без сушильної машини", "Прасувати з виворітного боку при середній температурі"],
  },
  {
    slug: "linen",
    name: "Льон",
    note: "Природна фактура, що дихає",
    care: ["Прання при 40 °C", "Можна сушити в машині на низькій температурі", "Прасування необов’язкове — легка зім’ятість задумана"],
  },
  {
    slug: "percale",
    name: "Перкаль",
    note: "Свіжість хрусткої бавовни",
    care: ["Прання при 60 °C", "Сушити в розправленому вигляді", "Прасувати вологим для ідеальної гладкості"],
  },
];

const price = (single: number): Record<SizeSlug, number> => ({
  single,
  double: Math.round((single * 1.18) / 100) * 100,
  euro: Math.round((single * 1.3) / 100) * 100,
  family: Math.round((single * 1.55) / 100) * 100,
});

export const products: Product[] = [
  {
    slug: "satin-ivory",
    name: "Комплект Ivory",
    collection: "satin",
    fabric: "Єгипетський сатин, 600 TC",
    description: "Світлий сатин з м’яким перламутровим блиском. Прохолодний на дотик і гладкий, як шовк.",
    prices: price(6900),
    colors: [
      { name: "Слонова кістка", hex: "#efe9dd" },
      { name: "Пісок", hex: "#d9cbb3" },
    ],
    composition: "100% єгипетська бавовна з довгим волокном",
    details: ["Щільність 600 TC", "Підковдра на прихованій блискавці", "Наволочки з клапаном"],
  },
  {
    slug: "satin-noir",
    name: "Комплект Noir",
    collection: "satin",
    fabric: "Єгипетський сатин, 600 TC",
    description: "Глибокий нічний відтінок і тихий блиск сатину — для спальні у вечірніх тонах.",
    prices: price(7400),
    colors: [
      { name: "Нічний індиго", hex: "#1f2a44" },
      { name: "Графіт", hex: "#3b3d42" },
    ],
    composition: "100% єгипетська бавовна з довгим волокном",
    details: ["Щільність 600 TC", "Стійке фарбування, не линяє", "Підковдра на прихованій блискавці"],
  },
  {
    slug: "linen-stone",
    name: "Комплект Stone",
    collection: "linen",
    fabric: "Праний льон, стоун-вош",
    description: "Льон, випраний з камінням до м’якості. Дихає, регулює тепло і стає кращим з кожним пранням.",
    prices: price(7800),
    colors: [
      { name: "Камінь", hex: "#b8b0a3" },
      { name: "Графіт", hex: "#55524c" },
    ],
    composition: "100% європейський льон",
    details: ["Щільність 185 г/м²", "Попередньо випраний — не сідає", "Підковдра на ґудзиках"],
  },
  {
    slug: "linen-sage",
    name: "Комплект Sage",
    collection: "linen",
    fabric: "Праний льон, стоун-вош",
    description: "Приглушений шавлієвий колір і жива фактура льону — спокій природи у спальні.",
    prices: price(7900),
    colors: [
      { name: "Шавлія", hex: "#9aa58f" },
      { name: "Овес", hex: "#d8cfbd" },
    ],
    composition: "100% європейський льон",
    details: ["Щільність 185 г/м²", "Попередньо випраний — не сідає", "Підковдра на ґудзиках"],
  },
  {
    slug: "percale-blanc",
    name: "Комплект Blanc",
    collection: "percale",
    fabric: "Бавовняний перкаль, 400 TC",
    description: "Класичний білий перкаль: матовий, щільний і свіжий — як у найкращих готелях.",
    prices: price(5400),
    colors: [
      { name: "Білий", hex: "#fbfaf7" },
      { name: "Туман", hex: "#dfe1de" },
    ],
    composition: "100% бавовна з довгим волокном",
    details: ["Щільність 400 TC", "Переплетення 1/1", "Підковдра на прихованій блискавці"],
  },
  {
    slug: "percale-mist",
    name: "Комплект Mist",
    collection: "percale",
    fabric: "Бавовняний перкаль, 400 TC",
    description: "Ніжний сіро-блакитний перкаль з легким хрускотом — ранкова свіжість щодня.",
    prices: price(5600),
    colors: [
      { name: "Ранковий туман", hex: "#c9d1da" },
      { name: "Білий", hex: "#fbfaf7" },
    ],
    composition: "100% бавовна з довгим волокном",
    details: ["Щільність 400 TC", "Переплетення 1/1", "Наволочки з клапаном"],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getCollection(slug: FabricSlug) {
  return collections.find((c) => c.slug === slug);
}

export function minPrice(product: Product) {
  return Math.min(...Object.values(product.prices));
}

export function formatPrice(uah: number) {
  return `${uah.toLocaleString("uk-UA")} ₴`;
}
