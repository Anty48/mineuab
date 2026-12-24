"use client";

import Image from "next/image";
import { useLanguage } from "@/i18n/LanguageProvider";
import { DISCORD_URL } from "@/lib/links";
import { PHOTOS } from "@/lib/gallery";
import { DiscordIcon } from "@/components/icons";
import ServerChoice from "@/components/ServerChoice";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="edge-bottom isolate bg-ink text-white [--edge:#131a16]">
      {/* La plaça cívica de fons, enfosquida com la foto de /create perquè es llegeixi el text.
          En pantalles de més de 1920 px no s'estira més (es veuria pixelada): els costats es fonen. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 mx-auto max-w-[1920px] min-[1921px]:[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
      >
        <Image
          src={PHOTOS.placaCivica}
          alt=""
          fill
          priority
          quality={90}
          placeholder="blur"
          sizes="(min-width: 1920px) 1920px, 100vw"
          className="object-cover"
        />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/65 to-ink/65" />

      <div className="container-page pb-16 pt-16 md:pb-20 md:pt-24 lg:pt-28">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <p className="eyebrow justify-center text-white">{t("hero.eyebrow")}</p>
          <h1 className="mt-4 text-balance font-display text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
            {t("hero.titleLead")}{" "}
            <span className="whitespace-nowrap text-brand-300">{t("hero.titleAccent")}</span>
          </h1>
          <p className="mt-6 max-w-lg text-pretty text-lg text-white/85 md:text-xl">
            {t("hero.subtitle")}
          </p>

          <ServerChoice />

          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary mt-8"
          >
            <DiscordIcon size={18} />
            {t("hero.ctaDiscord")}
          </a>
        </div>
      </div>
    </section>
  );
}
