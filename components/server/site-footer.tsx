import Link from "next/link"
import { SITE } from "@/lib/positioning"

interface SiteFooterProps {
  /** "light" for the dark/fuchsia homepage, "dark" for light legal pages. */
  tone?: "light" | "dark"
  /** Show email + CV link (homepage). Server-rendered so crawlers see it. */
  showContact?: boolean
}

export default function SiteFooter({ tone = "light", showContact = false }: SiteFooterProps) {
  const isLight = tone === "light"
  const base = isLight ? "rgba(255,255,255,0.62)" : "var(--color-ink-muted)"
  const strong = isLight ? "rgba(255,255,255,0.85)" : "var(--color-ink)"

  return (
    <footer
      style={{
        position: "relative",
        zIndex: 5,
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        padding: "20px 24px calc(20px + env(safe-area-inset-bottom))",
        fontFamily: "var(--font-body)",
        fontSize: 12,
        lineHeight: 1.6,
        color: base,
        textShadow: isLight ? "0 1px 6px rgba(0,0,0,0.18)" : "none",
      }}
    >
      {showContact && (
        <>
          <a href={`mailto:${SITE.email}`} style={{ color: strong, textDecoration: "none" }}>
            {SITE.email}
          </a>
          {SITE.cvDe && (
            <>
              <span aria-hidden="true">·</span>
              <a href={SITE.cvDe} target="_blank" rel="noopener" style={{ color: strong, textDecoration: "none" }}>
                CV (PDF, Deutsch)
              </a>
            </>
          )}
          <span aria-hidden="true">·</span>
        </>
      )}
      <span>© Patrick Caire 2026</span>
      <span aria-hidden="true">·</span>
      <Link href="/impressum" style={{ color: strong, textDecoration: "none" }}>
        Impressum
      </Link>
      <span aria-hidden="true">·</span>
      <Link href="/datenschutz" style={{ color: strong, textDecoration: "none" }}>
        Datenschutz
      </Link>
    </footer>
  )
}
