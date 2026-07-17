export const site = {
  name: "Elite Filler Supply",
  email: "info@elitefillersupply.com",
  // Placeholder phone number — replace with the real one when available.
  phone: "1-888-417-3025",
  phoneHref: "tel:+18884173025",
  address: ["1200 N Federal Hwy", "Suite 300", "Boca Raton, FL 33432"],
  couponCode: "FIRST5",
  couponRate: 0.05,
  hours: "Mon–Fri, 9AM–5PM EST",
};

export const shippingMethods = [
  { id: "ground", label: "Ground (3–7 business days)", price: 15 },
  { id: "2day", label: "2-Day Air", price: 30 },
  { id: "overnight", label: "Overnight (Next Day)", price: 50 },
  { id: "overnight-am", label: "Overnight AM (before 10:30AM)", price: 55 },
];

export function formatPrice(n: number): string {
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  });
}
