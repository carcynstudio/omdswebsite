// Central bilingual route map. English lives at the root; Spanish lives
// under /es/ with fully localized slugs (not just a language prefix).
//
// To add a new Spanish page: build it at the `es` path below, then add its
// key to `builtEs`. Nav, footer and the language switcher pick it up
// automatically — nothing else needs to change.

export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];

interface RouteEntry {
  en: string;
  es: string;
}

export const routes = {
  home: { en: "/", es: "/es/" },
  desserts: { en: "/desserts", es: "/es/postres" },
  snacks: { en: "/snacks", es: "/es/snacks" },
  weddings: { en: "/weddings", es: "/es/bodas" },
  celebrations: { en: "/celebrations", es: "/es/celebraciones" },
  corporate: { en: "/corporate", es: "/es/corporativo" },
  booths: { en: "/booths", es: "/es/barras" },
  gallery: { en: "/gallery", es: "/es/galeria" },
  about: { en: "/about", es: "/es/nosotros" },
  faq: { en: "/faq", es: "/es/preguntas-frecuentes" },
  contact: { en: "/contact", es: "/es/contacto" },
  privacy: { en: "/privacy-notice", es: "/es/aviso-de-privacidad" },
  terms: { en: "/terms-of-service", es: "/es/terminos-y-condiciones" },
  blog: { en: "/blog", es: "/es/blog" },
} as const satisfies Record<string, RouteEntry>;

export type RouteKey = keyof typeof routes;

// External client portal (custom CRM), not part of this site. Placeholder
// until the real portal subdomain exists — update this one value when it does.
export const clientPortalUrl = "https://portal.ohmydesserts.com";

// Social profiles still live under the pre-rebrand "ohmychurrosmx" handle.
// Swap these two URLs once Instagram/Facebook move to ohmydessertsandsnacks.
export const socialLinks = {
  instagram: "https://www.instagram.com/ohmychurrosmx/",
  facebook: "https://www.facebook.com/ohmychurrosmx",
};

// Pages that currently have real, translated content at their `es` path.
// Everything else still resolves to the English page until translated.
export const builtEs = new Set<RouteKey>([
  "home",
  "contact",
  "desserts",
  "snacks",
  "weddings",
  "celebrations",
  "corporate",
  "booths",
  "gallery",
  "about",
  "faq",
  "privacy",
  "terms",
  "blog",
]);

/** The correct href for a nav item in the given language, respecting builtEs. */
export function localizedHref(key: RouteKey, lang: Locale): string {
  const entry = routes[key];
  if (lang === "es" && !builtEs.has(key)) return entry.en;
  return entry[lang];
}

/** Given the current path + language, find the equivalent page in the other language. */
export function altLangPath(currentPath: string, currentLang: Locale): string {
  const targetLang: Locale = currentLang === "en" ? "es" : "en";
  const normalize = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);
  const normalized = normalize(currentPath);

  const match = (Object.keys(routes) as RouteKey[]).find((key) => {
    return normalize(routes[key][currentLang]) === normalized;
  });

  if (!match) return targetLang === "es" ? routes.home.es : routes.home.en;
  return localizedHref(match, targetLang);
}
