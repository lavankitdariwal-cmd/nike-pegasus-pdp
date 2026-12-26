import stock from "./pegasus-43-stock.json";

export type StockStatus = "in_stock" | "low_stock" | "sold_out";

export type SizeItem = {
  sku: string;
  sizeMen: number;
  sizeWomen: number;
  inStock: boolean;
  status: StockStatus;
  quantity: number;
};

const first = stock[0];

export const product = {
  name: first.product_name,
  colorway: first.colorway,
  styleCode: first.style_code,
  price: first.price,
  // Sample offer: replace with real offer data when available.
  offerPercent: 15,
};

export const salePrice = Math.round(product.price * (1 - product.offerPercent / 100) * 100) / 100;

export const sizes: SizeItem[] = [...stock]
  .sort((a, b) => a.display_order - b.display_order)
  .map((s) => ({
    sku: s.sku,
    sizeMen: s.size_us_men,
    sizeWomen: s.size_us_women,
    inStock: s.in_stock,
    status: s.stock_status as StockStatus,
    quantity: s.stock_quantity,
  }));

// Sample review summary: replace with real review data when available.
export const reviewSummary = { rating: 4.6, count: 128 };

export const reviews = [
  { id: 1, name: "Alex R.", rating: 5, title: "Great everyday runner", body: "Comfortable from the first run. The cushioning feels responsive without being too soft.", date: "Dec 2026" },
  { id: 2, name: "Priya S.", rating: 4, title: "Fits true to size", body: "Light, breathable and easy to wear all day. I would go for the black colourway again.", date: "Dec 2026" },
  { id: 3, name: "Marcus T.", rating: 5, title: "Solid upgrade", body: "Better grip and a smoother ride than my previous pair. Worth the price.", date: "Dec 2026" },
];

// Sample copy: replace with the real tech specs.
export const specTabs = [
  { id: "features", label: "Features", items: ["Responsive foam cushioning for daily runs", "Breathable engineered mesh upper", "Secure midfoot fit with flat laces", "Durable rubber outsole for road grip"] },
  { id: "material", label: "Material", items: ["Upper: engineered mesh", "Midsole: foam", "Outsole: rubber", "Lining: textile"] },
  { id: "dimensions", label: "Dimensions", items: ["Weight: approx. 280 g (men's US 9)", "Heel-to-toe drop: 10 mm", "Available in men's US 3.5 to 16"] },
  { id: "manufacturer", label: "Manufacturer", items: ["Brand: Nike", "Style code: HV7521-001", "Colourway: Black/White-Volt"] },
];

// Colours and their images. The first colour uses the five gallery images;
// the others have one image each for now. Colour names are sample labels.
export const colors = [
  { id: "black-red", name: "Black/Red", images: ["pegasus-007_1", "pegasus-007_2", "pegasus-007_3", "pegasus-007_4", "pegasus-007_7"] },
  { id: "black-blue", name: "Black/Blue", images: ["pegasus-006_1"] },
  { id: "white-blue", name: "White/Blue", images: ["pegasus-105_1"] },
].map((c) => ({ ...c, images: c.images.map((i) => `/images/${i}.avif`) }));
