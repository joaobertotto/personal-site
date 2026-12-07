import type { Metadata } from "next"

import { SaberBuilderStory } from "@/components/portfolio/saber-builder-story"
import { getDictionary } from "@/lib/i18n/get-dictionary"
import { getRequestLocale } from "@/lib/i18n/get-locale"
import { buildPageMetadata } from "@/lib/seo/site"

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  const dictionary = await getDictionary(locale)

  return buildPageMetadata({
    ...dictionary.meta.saberBuilder,
    path: "/portfolio/saber-builder",
    locale,
  })
}

export default function SaberBuilderPage() {
  return <SaberBuilderStory />
}
