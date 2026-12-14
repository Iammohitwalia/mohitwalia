export const contact = {
  talkHref: "https://wa.me/917018629215",
};

export function openWhatsApp(message: string) {
  window.open(
    `${contact.talkHref}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener,noreferrer",
  );
}
