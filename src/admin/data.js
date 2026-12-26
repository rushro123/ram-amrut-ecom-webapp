// Sample data only
const item = (id, size, stock, price, discount) => ({ id, name: "Moringa Leaf Powder", size, stock, price, discount });
export const products = [item(1, "100 g", 124, 200, 10), item(2, "250 g", 8, 450, 0), item(3, "500 g", 0, 800, 15)];

export const orders = [
  { id: 1052, customer: "Customer A", items: "250 g × 1", total: 450, payment: "UPI", status: "New" },
  { id: 1051, customer: "Customer B", items: "100 g × 2", total: 360, payment: "COD", status: "Packed" },
  { id: 1049, customer: "Customer D", items: "100 g × 1", total: 180, payment: "Card", status: "Shipped" },
  { id: 1050, customer: "Customer C", items: "500 g × 1", total: 680, payment: "UPI", status: "Delivered" },
];

export const customers = ["A", "B", "C", "D"].map((n, i) => ({
  id: i + 1, name: `Customer ${n}`, email: `customer${n.toLowerCase()}@example.com`,
  phone: "[mobile]", verified: n !== "D", active: n !== "D",
}));

export const coupons = [
  { code: "WELCOME10", discount: 10, min: 300, active: true },
  { code: "FEST15", discount: 15, min: 600, active: false },
];

export const week = [
  ["Mon", 4, 1440], ["Tue", 6, 2160], ["Wed", 5, 1800], ["Thu", 8, 2880],
  ["Fri", 7, 2520], ["Sat", 10, 3600], ["Sun", 12, 4320],
];
