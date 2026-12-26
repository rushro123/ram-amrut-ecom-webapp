import assert from "node:assert";

const { total } = await import("./total.js");
assert.equal(total([{ price: 99.99, discount: 15, qty: 3 }]), 254.97);
assert.equal(total([]), 0);
console.log("ok");
