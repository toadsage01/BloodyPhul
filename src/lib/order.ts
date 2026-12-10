import { BRAND, SHIPPING, inr } from "./config";
import { bySlug } from "./products";
import type { CartItem } from "./cart-context";

export type Customer = {
  name: string;
  phone: string;
  address: string;
  pincode: string;
  note: string;
};

export const orderLines = (items: CartItem[]) =>
  items.map((i) => {
    const p = bySlug(i.slug);
    const v = p?.variants.find((x) => x.id === i.variantId);
    if (!p || !v) return null;
    return `${i.qty} x ${p.name} — ${v.label} (${inr(v.price)})`;
  });

export const buildOrderMessage = (
  items: CartItem[],
  subtotal: number,
  shipping: number,
  total: number,
  customer: Customer,
) => {
  const lines = orderLines(items).filter(Boolean);
  return [
    `Namaste ${BRAND.name}! I would like to order:`,
    "",
    ...lines,
    "",
    `Subtotal: ${inr(subtotal)}`,
    `Delivery: ${shipping === 0 ? "FREE" : inr(shipping)}`,
    `Total: ${inr(total)}`,
    "",
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    `Address: ${customer.address}`,
    `Pincode: ${customer.pincode}`,
    customer.note ? `Note: ${customer.note}` : "",
    "",
    "Please confirm the order and the payment details on WhatsApp.",
    "— sent from bloodyphul.com",
  ]
    .filter((l) => l !== "")
    .join("\n");
};

export const freeOverNote = SHIPPING.note;
