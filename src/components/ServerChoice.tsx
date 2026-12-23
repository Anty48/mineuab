"use client";

import type { ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "@/i18n/LocaleLink";
import { useLanguage } from "@/i18n/LanguageProvider";
import modpack from "@/lib/createModpack.json";
import { PHOTOS } from "@/lib/gallery";
import { SERVER_ADDRESS } from "@/lib/links";
import { useCopyToClipboard } from "@/lib/useCopyToClipboard";
import { useServerStatus } from "@/lib/useServerStatus";
import { ArrowIcon, CheckIcon, CopyIcon, CreateWordmark } from "./icons";

const ACTION =
  "flex items-center justify-center gap-2 border-t-2 border-ink px-4 py-3 font-bold text-white transition-colors";

/** Els dos servidors de costat, a la capçalera de l'inici: l'adreça de mineuab i l'enllaç al Create. */
export default function ServerChoice() {
  const { t } = useLanguage();
  const { copied, copy } = useCopyToClipboard();
  const status = useServerStatus();

  let statusLabel = "";
  if (status) {
    statusLabel = !status.online
      ? t("server.offline")
      : status.players === 0
        ? t("server.online")
        : t(status.players === 1 ? "server.playersOne" : "server.playersMany", {
            count: status.players,
          });
  }

  return (
    <div className="mt-10 grid w-full gap-6 text-left sm:grid-cols-2">
      <Card
        photo={PHOTOS.andanaFerros}
        logo={
          <Image
            src="/assets/long_w.png"
            alt="mineuab"
            width={131}
            height={32}
            className="absolute bottom-4 left-4 h-8 w-auto"
          />
        }
        body={t("hero.servers.mineuab.body")}
        label={t("server.ipLabel")}
        value={<span className="select-all font-mono">{SERVER_ADDRESS}</span>}
        meta={
          status && (
            <span className="flex items-center gap-2">
              <span
                aria-hidden
                className={`h-2.5 w-2.5 shrink-0 ${status.online ? "animate-blink bg-brand-500" : "bg-terra-500"}`}
              />
              {statusLabel}
              {status.version && ` · Minecraft ${status.version}`}
            </span>
          )
        }
      >
        <button type="button" onClick={() => copy(SERVER_ADDRESS)} className={`${ACTION} bg-brand-600 hover:bg-brand-700`}>
          {copied ? <CheckIcon size={18} /> : <CopyIcon size={18} />}
          <span aria-live="polite">{copied ? t("server.copied") : t("server.copy")}</span>
        </button>
      </Card>

      <Card
        photo={PHOTOS.presaCreate}
        logo={
          <>
            <span className="sr-only">{t("create.title")}</span>
            <CreateWordmark size={162} className="absolute bottom-4 left-4 h-auto text-white" />
          </>
        }
        body={t("hero.servers.create.body")}
        label={t("hero.servers.create.label")}
        value={t("hero.servers.create.value")}
        meta={`Minecraft ${modpack.minecraft}`}
      >
        <Link href="/create" className={`${ACTION} bg-ink hover:bg-ink-700`}>
          {t("hero.servers.create.cta")}
          <ArrowIcon size={18} />
        </Link>
      </Card>
    </div>
  );
}

function Card({
  photo,
  logo,
  body,
  label,
  value,
  meta,
  children,
}: {
  photo: StaticImageData;
  logo: ReactNode;
  body: string;
  label: string;
  value: ReactNode;
  meta: ReactNode;
  /** El botó de sota. */
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col border-2 border-ink bg-paper-50 shadow-block">
      <div className="relative h-28 border-b-2 border-ink">
        <Image src={photo} alt="" fill placeholder="blur" sizes="(min-width: 640px) 324px, 100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-ink/45" />
        {logo}
      </div>
      <div className="flex-1 px-4 py-4">
        <p className="text-ink-600">{body}</p>
        <p className="field-label mt-4">{label}</p>
        <p className="truncate text-lg font-bold">{value}</p>
        {/* L'alçada hi és abans que arribi l'estat, perquè les targetes no es moguin. */}
        <p className="mt-1 min-h-5 text-sm text-ink-600">{meta}</p>
      </div>
      {children}
    </div>
  );
}
