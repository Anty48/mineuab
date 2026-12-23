"use client";

import Image from "next/image";
import Link from "@/i18n/LocaleLink";
import { useLanguage } from "@/i18n/LanguageProvider";
import { PHOTOS } from "@/lib/gallery";
import { ArrowIcon, CreateWordmark } from "@/components/icons";

/** MineUAB Create a l'inici: una foto del servidor de banda a banda i els enllaços a /create. */
export default function CreateBanner() {
  const { t } = useLanguage();

  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Image
        src={PHOTOS.presaCreate}
        alt=""
        fill
        quality={85}
        placeholder="blur"
        sizes="100vw"
        className="-z-20 object-cover object-[35%_40%]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/45 via-45% to-ink/10" />
      <div className="container-page flex min-h-[36rem] flex-col justify-between gap-40 pb-16 pt-20 md:min-h-[44rem] md:pb-20 md:pt-24">
        <h2>
          <span className="sr-only">{t("create.title")}</span>
          <CreateWordmark
            size={455}
            className="h-auto w-full max-w-[260px] [filter:drop-shadow(4px_4px_0_#131a16)] md:max-w-[455px]"
          />
        </h2>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="max-w-2xl text-balance font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
              {t("createBanner.titleLead")} <span className="text-brand-300">{t("createBanner.titleAccent")}</span>
            </p>
            <p className="mt-4 text-lg text-white/85">{t("createBanner.subtitle")}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-4">
            <Link href="/create#baixades" className="btn-primary px-6 py-3 text-base">
              {t("create.downloadTitle")}
            </Link>
            <Link href="/create" className="btn-secondary px-6 py-3 text-base">
              {t("createBanner.more")}
              <ArrowIcon size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
