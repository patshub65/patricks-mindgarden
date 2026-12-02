// Single source for the positioning copy. The title is provisional, so change it here only.
export const SITE = {
  name: "Patrick Caire",
  title: "Creative Lead & Facilitator",
  subline:
    "I lead teams from the first workshop to the finished product, and still design hands-on.",
  description:
    "Creative Lead & Facilitator in Berlin. I lead teams from the first workshop to the finished product, and still design hands-on.",
  url: "https://patrickcaire.me",
  // Same address as on /impressum
  email: "patrick.caire@gmail.com",
  // German CV placeholder path. The PDF is not committed: a corrected CV (school name, phone number) is pending from the user.
  cvDe: "/cv/patrick-caire-cv-de.pdf",
} as const

export const SITE_TITLE = `${SITE.name} — ${SITE.title}`
