"use client";

import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { DISCORD_URL, MODRINTH_APP_URL, SERVER_ADDRESS, WHITELIST_ENABLED } from "@/lib/links";
import { DiscordIcon, GrassBlockIcon, PixelCogIcon } from "@/components/icons";
import ModpackCard from "@/components/ModpackCard";
import SectionHeading from "@/components/SectionHeading";
import ServerCard from "@/components/ServerCard";
import WhitelistRequest from "@/components/WhitelistRequest";

interface Step {
  title: string;
  body: string;
  /** Línies que es mostren com a ordres; `{address}` es substitueix per l'adreça del servidor. */
  code?: readonly string[];
  /** Botó al final del pas: "discord", "modrinth" (la descàrrega de Modrinth App) o "baixades" (la fitxa). */
  cta?: { label: string; target: string };
  /** El pas de demanar accés, amb el formulari de la whitelist. */
  whitelist?: boolean;
}

const SERVERS = [
  { key: "mineuab", Icon: GrassBlockIcon },
  { key: "create", Icon: PixelCogIcon },
] as const;

export default function HowToJoin() {
  const { t, raw } = useLanguage();
  const [server, setServer] = useState<(typeof SERVERS)[number]["key"]>("mineuab");
  const steps: Step[] = [...(raw<Step[]>(`howToJoin.${server === "create" ? "createSteps" : "steps"}`) ?? [])];
  if (WHITELIST_ENABLED && server === "mineuab") {
    steps.unshift({ ...raw<Step>("howToJoin.whitelistStep"), whitelist: true });
  }

  return (
    <section id="com-entrar" className="edge-bottom pb-20 pt-16 [--edge:#f4f1ea] md:pb-28 md:pt-24">
      <div className="container-page">
        <SectionHeading
          title={t("howToJoin.title")}
          subtitle={t("howToJoin.subtitle")}
        />

        <div role="group" aria-label={t("howToJoin.serverLabel")} className="mt-10 grid gap-3 sm:grid-cols-2">
          {SERVERS.map(({ key, Icon }) => (
            <button
              key={key}
              type="button"
              aria-pressed={server === key}
              onClick={() => setServer(key)}
              className="group flex items-center gap-4 border-2 border-ink bg-paper-50 px-5 py-4 text-left transition-colors hover:bg-white aria-pressed:bg-brand-600 aria-pressed:text-white"
            >
              <Icon size={32} className="shrink-0" />
              <span>
                <span className="block font-display text-xl font-extrabold">{t(`howToJoin.servers.${key}.name`)}</span>
                <span className="block text-sm text-ink-600 group-aria-pressed:text-white/90">
                  {t(`howToJoin.servers.${key}.note`)}
                </span>
              </span>
            </button>
          ))}
        </div>

        <div className="mt-14 grid gap-16 lg:grid-cols-[1fr_minmax(0,27rem)] lg:gap-14">
          <div>
            <ol>
              {steps.map((step, i) => (
                <li key={step.title} className="relative grid grid-cols-[3.5rem_1fr] gap-5 pb-12 last:pb-0">
                  {/* Línia puntejada fins al pas següent. */}
                  {i < steps.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute bottom-0 left-[1.75rem] top-14 w-0.5 -translate-x-1/2 [background-image:linear-gradient(#131a16_50%,transparent_0)] [background-size:2px_10px]"
                    />
                  )}
                  <span
                    aria-hidden
                    className="flex h-14 w-14 items-center justify-center border-2 border-ink bg-brand-600 font-pixel text-xl text-white"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="pt-2">
                    <h3 className="font-display text-2xl font-bold">{step.title}</h3>
                    <p className="mt-2 max-w-lg leading-relaxed text-ink-600">{step.body}</p>

                    {step.code && (
                      <div className="mt-4 max-w-md space-y-2">
                        {step.code.map((line) => (
                          <code key={line} className="code-line">
                            {line.replace("{address}", SERVER_ADDRESS)}
                          </code>
                        ))}
                      </div>
                    )}

                    {step.whitelist && <WhitelistRequest />}
                    {step.cta && <StepCta {...step.cta} />}
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-12 max-w-lg border-l-4 border-terra-500 bg-terra-100 px-4 py-3 text-sm text-ink-700">
              {t("howToJoin.passwordTip")}
            </p>
          </div>

          <div>
            {server === "create" ? (
              <ModpackCard className="mx-auto" />
            ) : (
              <ServerCard className="mx-auto lg:sticky lg:top-28" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function StepCta({ label, target }: NonNullable<Step["cta"]>) {
  if (target === "baixades") {
    return (
      <a href="#baixades" className="btn-secondary mt-5">
        {label}
      </a>
    );
  }
  const discord = target === "discord";
  return (
    <a
      href={discord ? DISCORD_URL : MODRINTH_APP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${discord ? "btn-primary" : "btn-secondary"} mt-5`}
    >
      {discord && <DiscordIcon size={18} />}
      {label}
    </a>
  );
}
