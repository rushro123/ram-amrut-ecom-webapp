import { sellingPrice } from "./admin/price.js";

export const total = (items) =>
  items.reduce((sum, i) => sum + Math.round(sellingPrice(i.price, i.discount) * 100) * i.qty, 0) / 100;
