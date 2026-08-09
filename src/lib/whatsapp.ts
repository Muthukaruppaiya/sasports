export const WHATSAPP_NUMBER = "919600004723";
export const WHATSAPP_DISPLAY = "+91 9600004723";
export const INSTAGRAM_HANDLE = "sasports11";
export const INSTAGRAM_URL = "https://www.instagram.com/sasports11/";

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function productWhatsAppMessage(productName: string) {
  return `Hi, I'm interested in ${productName}`;
}

export function cartWhatsAppMessage(
  items: { name: string; quantity: number; size?: string }[]
) {
  if (items.length === 0) {
    return "Hi, I'd like to place an order from SA Sports.";
  }
  const lines = items.map((item) => {
    const size = item.size ? ` (${item.size})` : "";
    return `• ${item.name}${size} × ${item.quantity}`;
  });
  return `Hi, I'd like to order from SA Sports:\n\n${lines.join("\n")}`;
}
