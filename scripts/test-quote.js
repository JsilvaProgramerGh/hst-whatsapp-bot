const { quoteFromProduct } = require("../src/utils/catalog");
const { DEMO_QUOTE } = require("../src/constants/demo-data");

const result = quoteFromProduct({
  product: { price: 4.67 },
  quantityBoxes: 25
});

console.log(JSON.stringify({
  product: DEMO_QUOTE.productName,
  quantityBoxes: 25,
  subtotal: Number(result.subtotal.toFixed(2)),
  iva: Number(result.iva.toFixed(2)),
  total: Number(result.total.toFixed(2))
}, null, 2));
