function clean(value: string | undefined): string | undefined {
  const trimmed = (value ?? "").trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

const socials = [
  { label: "LinkedIn", href: clean(import.meta.env.VITE_SOCIAL_LINKEDIN) },
  { label: "X", href: clean(import.meta.env.VITE_SOCIAL_X) },
  { label: "YouTube", href: clean(import.meta.env.VITE_SOCIAL_YOUTUBE) },
  { label: "Facebook", href: clean(import.meta.env.VITE_SOCIAL_FACEBOOK) },
].filter((item): item is { label: string; href: string } => Boolean(item.href));

export const site = {
  name: "Lognira IT",
  shortName: "Lognira IT",
  url: (import.meta.env.VITE_SITE_URL || "https://lognira.com").replace(/\/$/, ""),
  tagline: "Building Intelligent Solutions for a Smarter Future.",
  secondaryTagline: "Transforming Business Through AI, Innovation and Technology.",
  positioning:
    "AI Solutions | Intelligent Automation | Enterprise Software | Cloud Engineering | Digital Transformation",
  description:
    "Lognira IT empowers businesses through Artificial Intelligence, intelligent automation, enterprise software development and modern cloud technologies. We design and develop scalable digital solutions that simplify complex business challenges, optimize operations and accelerate digital transformation.",
  email: clean(import.meta.env.VITE_CONTACT_EMAIL) ?? "info@lognira.com",
  phone: clean(import.meta.env.VITE_CONTACT_PHONE) ?? "+91 95118 89837",
  address:
    clean(import.meta.env.VITE_CONTACT_ADDRESS) ??
    "101-A1, Park Island, Shastri Nagar, Pune MH, India",
  contactEndpoint: clean(import.meta.env.VITE_CONTACT_ENDPOINT),
  socials,
  ogImagePath: "/images/og-cover.jpg",
  logoPath: "/logo.svg",
};

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
