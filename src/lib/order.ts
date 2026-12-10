export type OrderLine = { name: string; qty: number; price: number };

export type Customer = {
  name: string;
  phone: string;
  address: string;
  pincode: string;
  note: string;
};

export function buildOrderMessage(
  lines: OrderLine[],
  subtotal: number,
  shipping: number,
  total: number,
  customer: Customer,
): string {
  return [
    "Namaste Bloody Phool! I would like to order:",
    "",
    ...lines.map((l) => `${l.qty} x ${l.name} — ₹${(l.price * l.qty).toLocaleString("en-IN")}`),
    "",
    `Subtotal: ₹${subtotal.toLocaleString("en-IN")}`,
    `Delivery: ${shipping === 0 ? "FREE" : `₹${shipping}`}`,
    `Total: ₹${total.toLocaleString("en-IN")}`,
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
}
