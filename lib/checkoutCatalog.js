import products from "./products.js";

const productsById = new Map(products.map((product) => [product.id, product]));

export function getCheckoutProduct(productId) {
  return productsById.get(Number(productId));
}

export function getPriceCents(price) {
  return Math.round(Number(price) * 100);
}

export const TEST_CARD_NOTICE =
  "To test it, you can pay with a test card (Card number: 4242 4242 4242 4242), any future expiry date, any 3-digit CVC, any name and postcode.";

export const STORE_DISPLAY_NAME = "AnotherShop";
