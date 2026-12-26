import assert from "node:assert";
import { sellingPrice, stockStatus } from "./price.js";

assert.equal(sellingPrice(200, 10), 180);
assert.equal(sellingPrice(99.99, 15), 84.99);
assert.equal(stockStatus(0), "Out of stock");
assert.equal(stockStatus(10), "Low stock");
assert.equal(stockStatus(11), "In stock");
console.log("ok");
