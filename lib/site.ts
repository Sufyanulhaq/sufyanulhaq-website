export const site = {
  name: "Sufyan Ul Haq",
  shortName: "Sufyan",
  url: "https://sufyanulhaq.com",
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    // Freelance is secondary to the IT job search; the route stays
    // /services so existing links keep working.
    { label: "Freelance", href: "/services" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export function whatsappUrl(number: string, message?: string) {
  const digits = number.replace(/[^\d]/g, "");
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}
