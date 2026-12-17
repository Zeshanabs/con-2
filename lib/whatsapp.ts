import site from "@/data/site.json";
/** Build a wa.me link with a pre-filled message. Number lives in data/site.json. */
export function waLink(text?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
/** Turn a form's fields into a readable WhatsApp message. */
export function formToMessage(title: string, fields: Record<string, string | number | undefined>) {
  const lines = Object.entries(fields)
    .filter(([, v]) => v !== undefined && String(v).trim() !== "")
    .map(([k, v]) => `• ${k}: ${v}`);
  return `${title}\n${lines.join("\n")}\n\n(Sent from kharalsventures.com)`;
}
