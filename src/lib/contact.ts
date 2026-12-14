export const contact = {
  upworkHref: "https://www.upwork.com/freelancers/~013acada4d2ae1f464?mp_source=share",
  talkHref: "https://wa.me/917018629215",
};

export function openWhatsApp(message: string) {
  window.open(
    `${contact.talkHref}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener,noreferrer",
  );
}
