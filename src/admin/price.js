export const sellingPrice = (price, discount) => Math.round(price * (100 - discount)) / 100;
export const stockStatus = (stock) => (stock === 0 ? "Out of stock" : stock <= 10 ? "Low stock" : "In stock");
