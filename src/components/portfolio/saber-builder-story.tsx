"use client"

import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { useState } from "react"

import { useDictionary } from "@/components/i18n/language-provider"
import { LocaleText } from "@/components/i18n/locale-text"
import { LinkButton } from "@/components/ui/button"
import type { ProjectImage } from "@/content/types"

function ShotFrame({ image }: { image: ProjectImage }) {
  const [failed, setFailed] = useState(false)

  if (!image.src || failed) {
    return null
  }

  return (
    <figure className="flex flex-col gap-2">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-muted">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          onError={() => setFailed(true)}
          className="object-cover object-top"
          sizes="(max-width: 768px) 100vw, 48rem"
        />
      </div>
      <figcaption className="pl-1 text-xs font-medium tracking-wide text-muted-foreground uppercase sm:text-sm">
        <LocaleText>{image.caption}</LocaleText>
      </figcaption>
    </figure>
  )
}

export function SaberBuilderStory() {
  const { saberBuilder: page } = useDictionary()
  const [first, ...rest] = page.images

  return (
    <article
      className="mx-auto flex w-full max-w-3xl flex-col gap-12 px-4 sm:px-6"
      aria-labelledby="saber-builder-title"
    >
      <header className="flex flex-col gap-5">
        <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
          <LocaleText>{page.eyebrow}</LocaleText>
        </p>
        <h1 id="saber-builder-title" className="text-display text-4xl">
          <LocaleText>{page.title}</LocaleText>
        </h1>
        <p className="max-w-xl text-lg text-pretty text-muted-foreground">
          <LocaleText>{page.tagline}</LocaleText>
        </p>
        <div className="flex flex-wrap gap-2">
          <LinkButton
            href={page.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            data-umami-event="project:visit"
            data-umami-event-project="saber-builder"
          >
            <LocaleText>{page.openLive}</LocaleText>
            <ArrowUpRight aria-hidden />
          </LinkButton>
          <LinkButton
            href={page.legacyUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            size="lg"
            data-umami-event="project:visit"
            data-umami-event-project="saber-builder-legacy"
          >
            <LocaleText>{page.seeOriginal}</LocaleText>
            <ArrowUpRight aria-hidden />
          </LinkButton>
        </div>
        <div className="flex flex-col gap-2">
          <p className="sr-only">
            <LocaleText>{page.stackLabel}</LocaleText>
          </p>
          <ul className="flex list-none flex-wrap gap-2 p-0">
            {page.stack.map((item) => (
              <li
                key={item}
                className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
              >
                <LocaleText>{item}</LocaleText>
              </li>
            ))}
          </ul>
        </div>
        {first ? <ShotFrame image={first} /> : null}
      </header>

      {page.sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          aria-labelledby={`${section.id}-heading`}
          className="flex flex-col gap-2"
        >
          <h2
            id={`${section.id}-heading`}
            className="text-sm font-medium tracking-wide text-muted-foreground uppercase"
          >
            <LocaleText>{section.heading}</LocaleText>
          </h2>
          <p className="max-w-2xl text-lg text-pretty">
            <LocaleText>{section.body}</LocaleText>
          </p>
          {section.id === "today"
            ? rest.map((image) => (
                <div key={image.src} className="pt-4">
                  <ShotFrame image={image} />
                </div>
              ))
            : null}
        </section>
      ))}
    </article>
  )
}
