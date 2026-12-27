// ── Egyptos Centre contact details ─────────────────────────────
// Edit these in ONE place; navbar, footer, contact page, and the
// floating WhatsApp button all read from here.

export const CENTRE = {
  // WhatsApp number in international format, digits only, no "+"
  whatsapp: "201272075204",
  // Phone: raw (for tel: links) and display (formatted)
  phoneRaw: "+201272075204",
  phoneDisplay: "+20 127 207 5204",
  email: "tonytranslancer@gmail.com",
};

// Change this one line if a custom domain is attached later.
export const SITE_URL = "https://egyptos-website.vercel.app";

export function whatsappLink(message: string) {
  return `https://wa.me/${CENTRE.whatsapp}?text=${encodeURIComponent(message)}`;
}
