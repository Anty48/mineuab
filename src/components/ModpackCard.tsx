"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import modpack from "@/lib/createModpack.json";
import { CREATE_DOWNLOADS, DISCORD_URL } from "@/lib/links";
import { DiscordIcon, PixelCogIcon } from "./icons";

/** La fitxa del modpack, com el carnet de jugador de l'inici però sense adreça: el servidor ja ve dins. */
export default function ModpackCard({
  className = "",
  heading: Heading = "h3",
}: {
  className?: string;
  /** El nivell del títol: "h2" si la fitxa no és dins de cap secció amb títol. */
  heading?: "h2" | "h3";
}) {
  const { t } = useLanguage();
  const rows = [
    { label: t("create.minecraft"), value: modpack.minecraft },
    { label: t("create.loader"), value: modpack.neoforge },
    { label: t("create.modCount"), value: String(modpack.mods.length) },
    { label: t("create.version"), value: modpack.version ?? "—" },
  ];

  return (
    <div className={`group w-full max-w-md border-2 border-ink bg-paper-50 text-ink shadow-block ${className}`}>
      <div className="flex items-center justify-between gap-4 border-b-2 border-ink bg-brand-600 px-5 py-4 text-white">
        <div>
          <p className="font-pixel text-[11px] uppercase text-brand-100">{t("create.cardTag")}</p>
          <Heading className="mt-1 font-display text-2xl font-extrabold">{t("create.title")}</Heading>
        </div>
        {/* Gira quan passes el ratolí per la fitxa. */}
        <PixelCogIcon size={48} className="shrink-0 group-hover:animate-cog-fast" />
      </div>

      <div className="p-5">
        <p className="field-label">{t("create.status")}</p>
        <p className="mt-1 flex items-center gap-2.5 font-display text-2xl font-extrabold">
          <span aria-hidden className="h-2.5 w-2.5 shrink-0 animate-blink bg-brand-500" />
          {t("create.statusValue")}
        </p>

        <dl className="mt-4 grid grid-cols-2 border-t-2 border-dashed border-ink/25">
          {rows.map((r, i) => (
            <div
              key={r.label}
              className={`flex flex-col-reverse border-b-2 border-dashed border-ink/25 py-3 ${
                i % 2 ? "border-l-2 pl-3" : "pr-3"
              }`}
            >
              <dt className="field-label">{r.label}</dt>
              <dd className="truncate font-mono text-sm font-bold">{r.value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-4 text-sm leading-relaxed text-ink-600">{t("create.cardNote")}</p>
      </div>

      <Downloads />

      <div className="px-5 pb-5">
        <a
          href={DISCORD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary w-full py-2.5"
        >
          <DiscordIcon size={18} />
          {t("create.cardCta")}
        </a>
      </div>
    </div>
  );
}

type Os = keyof typeof CREATE_DOWNLOADS;
const OS_NAMES: Record<Os, string> = { windows: "Windows", mac: "Mac", linux: "Linux" };

/** El sistema del visitant, per posar primer la seva baixada. Null si no se sap (mòbils, per exemple). */
function detectOs(): Os | null {
  const ua = navigator.userAgent;
  if (/Android|iPhone|iPad|iPod/i.test(ua)) return null;
  if (/Windows/i.test(ua)) return "windows";
  if (/Mac OS X|Macintosh/i.test(ua)) return "mac";
  if (/Linux|X11/i.test(ua)) return "linux";
  return null;
}

/** Les tres baixades de l'instal·lador; la del sistema del visitant (o Windows), gran i amb la nota de com obrir-lo. */
function Downloads() {
  const { t } = useLanguage();
  // Windows mentre no se sap (i als mòbils): és el que fa servir la majoria.
  const [os, setOs] = useState<Os>("windows");
  useEffect(() => {
    const detected = detectOs();
    if (detected) setOs(detected);
  }, []);
  const others = (Object.keys(CREATE_DOWNLOADS) as Os[]).filter((o) => o !== os);

  return (
    <div id="baixades" className="scroll-mt-28 border-t-2 border-ink px-5 pb-4 pt-5">
      <p className="field-label">{t("create.downloadTitle")}</p>
      <a href={CREATE_DOWNLOADS[os]} className="btn-primary mt-3 w-full py-3 text-base" download>
        {t("create.downloadFor", { os: OS_NAMES[os] })}
      </a>
      <p className="mt-2 text-xs leading-relaxed text-ink-600">{t(`create.downloadNotes.${os}`)}</p>
      <p className="field-label mt-4">{t("create.downloadOther")}</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {others.map((o) => (
          <a key={o} href={CREATE_DOWNLOADS[o]} className="btn-secondary py-2 text-sm" download>
            {OS_NAMES[o]}
          </a>
        ))}
      </div>
    </div>
  );
}
