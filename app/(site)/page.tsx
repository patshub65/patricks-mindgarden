import type { Metadata } from "next"
import HomeSceneLoader from "@/components/client/home-scene-loader"
import SiteFooter from "@/components/server/site-footer"
import { SITE, SITE_TITLE } from "@/lib/positioning"

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE.description,
  openGraph: {
    title: SITE_TITLE,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE,
    description: SITE.description,
  },
}

export default function Home() {
  return (
    <>
      <HomeSceneLoader />
      <SiteFooter tone="light" showContact />
    </>
  )
}
