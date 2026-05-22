const test = require("node:test");
const assert = require("node:assert/strict");
const { quoteFromProduct } = require("../src/utils/catalog");

test("calcula subtotal, iva y total con IVA 15%", () => {
  const product = { price: 4.67 };
  const result = quoteFromProduct({ product, quantityBoxes: 10 });

  assert.equal(result.subtotal, 46.7);
  assert.equal(Number(result.iva.toFixed(3)), 7.005);
  assert.equal(Number(result.total.toFixed(3)), 53.705);
});
