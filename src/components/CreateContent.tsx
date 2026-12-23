"use client";

import Image from "next/image";
import Link from "@/i18n/LocaleLink";
import { useLanguage } from "@/i18n/LanguageProvider";
import { PHOTOS } from "@/lib/gallery";
import { DISCORD_URL, MODRINTH_APP_URL } from "@/lib/links";
// La genera MineUAB-Create/scripts/fes_llista_web.py a partir de mods-lock.json.
import modpack from "@/lib/createModpack.json";
import SectionHeading from "@/components/SectionHeading";
import DiscordCta from "@/components/DiscordCta";
import ModpackCard from "@/components/ModpackCard";
import { CreateWordmark, DiscordIcon, PixelCogIcon, PixelStarIcon, PlusIcon } from "@/components/icons";

interface Point {
  title: string;
  body: string;
}

interface Step {
  title: string;
  body: string;
  /** Ordres que es mostren sota el pas. */
  code?: readonly string[];
  /** Botó al final del pas: "discord", "modrinth" (la descàrrega de Modrinth App) o "baixades" (la fitxa). */
  cta?: { label: string; target: string };
}

interface Group {
  /** El grup de mods.py sense accents ni espais, com el posa fes_llista_web.py. */
  id: string;
  title: string;
  body: string;
}

const modrinthUrl = (slug: string) => `https://modrinth.com/mod/${slug}`;

export default function CreateContent() {
  const { t, raw } = useLanguage();
  const points = raw<Point[]>("create.points") ?? [];
  const steps = raw<Step[]>("create.steps") ?? [];
  const texts = raw<Group[]>("create.groups") ?? [];
  // Un grup nou de mods.py que encara no té text a translations.ts surt al final, amb el seu id.
  const known = new Set(texts.map((g) => g.id));
  const groups = [
    ...texts,
    ...[...new Set(modpack.mods.map((m) => m.group))]
      .filter((id) => !known.has(id))
      .map((id) => ({ id, title: id, body: "" })),
  ];

  return (
    <>
      <CreateHero />
      <div aria-hidden className="belt" />

      <section className="pb-20 pt-14 md:pb-28 md:pt-20">
        <div className="container-page">
          <SectionHeading title={t("create.howTitle")} subtitle={t("create.howSubtitle")} />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p.title} className="border-2 border-ink bg-paper-50 p-6">
                <h3 className="flex items-center gap-3 font-display text-xl font-bold">
                  <PixelCogIcon size={16} className="shrink-0 text-brand-500" />
                  {p.title}
                </h3>
                <p className="mt-2 leading-relaxed text-ink-600">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="com-entrar"
        className="edge-top bg-brand-950 py-20 text-paper [--edge:#022112] md:py-28"
      >
        <div className="container-page">
          <SectionHeading
            title={t("create.joinTitle")}
            subtitle={t("create.joinSubtitle")}
            tone="dark"
          />

          <ol className="mt-14 max-w-3xl">
            {steps.map((step, i) => (
              <li key={step.title} className="relative grid grid-cols-[3.5rem_1fr] gap-5 pb-12 last:pb-0">
                {/* Un eix d'andesita fins al pas següent, com els que uneixen les peces de Create. */}
                {i < steps.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute bottom-0 left-[1.75rem] top-14 w-2.5 -translate-x-1/2 border-x-2 border-ink bg-andesite-400 [background-image:repeating-linear-gradient(180deg,transparent_0_10px,rgb(0_0_0/0.3)_10px_12px)]"
                  />
                )}
                {/* El número, en una caixa de llautó amb el bisell dels blocs del mod. */}
                <span
                  aria-hidden
                  className="flex h-14 w-14 items-center justify-center border-2 border-ink bg-brass-400 font-pixel text-xl text-ink shadow-[inset_0_4px_0_0_rgb(255_255_255/0.35),inset_0_-4px_0_0_rgb(0_0_0/0.2)]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="pt-2">
                  <h3 className="font-display text-2xl font-bold">{step.title}</h3>
                  <p className="mt-2 max-w-xl leading-relaxed text-paper/75">{step.body}</p>

                  {step.code && (
                    <div className="mt-4 max-w-md space-y-2">
                      {step.code.map((line) => (
                        <code key={line} className="code-line border-paper/30">
                          {line}
                        </code>
                      ))}
                    </div>
                  )}

                  {step.cta && step.cta.target === "baixades" && (
                    <a href="#baixades" className="btn-secondary mt-5">
                      {step.cta.label}
                    </a>
                  )}
                  {step.cta && step.cta.target !== "baixades" && (
                    <a
                      href={step.cta.target === "discord" ? DISCORD_URL : MODRINTH_APP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary mt-5"
                    >
                      {step.cta.target === "discord" && <DiscordIcon size={18} />}
                      {step.cta.label}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-12 max-w-xl border-l-4 border-brass-300 bg-paper/10 px-4 py-3 text-sm leading-relaxed text-paper/85">
            {t("create.optionalTip")}
          </p>
        </div>
      </section>

      <section id="mods" className="py-20 md:py-28">
        <div className="container-page">
          <SectionHeading
            title={t("create.modsTitle")}
            subtitle={t("create.modsSubtitle", { count: modpack.mods.length })}
          />

          <p className="mt-8 flex max-w-2xl items-start gap-3 border-l-4 border-brass-400 bg-brass-100 px-4 py-3 text-sm leading-relaxed">
            <PixelStarIcon size={18} className="mt-0.5 shrink-0 text-brass-500" />
            {t("create.ownNote")}
          </p>

          {/* En columnes perquè cada grup té una alçada diferent. */}
          <div className="mt-12 gap-6 md:columns-2">
            {groups.map((g) => {
              const mods = modpack.mods.filter((m) => m.group === g.id);
              if (mods.length === 0) return null;
              return (
                <section key={g.id} className="mb-6 break-inside-avoid border-2 border-ink bg-paper-50">
                  <header className="flex items-baseline justify-between gap-4 border-b-2 border-ink px-5 py-4">
                    <h3 className="font-display text-2xl font-extrabold">{g.title}</h3>
                    <span className="font-pixel text-xs text-brand-600">{mods.length}</span>
                  </header>
                  <div className="p-5">
                    {g.body && <p className="mb-4 leading-relaxed text-ink-600">{g.body}</p>}
                    <ul className="flex flex-wrap gap-2">
                      {mods.map((m) => {
                        const contingut = (
                          <>
                            {m.own && <PixelStarIcon size={18} className="shrink-0 text-brass-500" />}
                            {m.name}
                            {m.own && (
                              <span className="font-pixel text-[9px] uppercase opacity-70">{t("create.ownTag")}</span>
                            )}
                            {(m.optional || m.serverOnly) && (
                              <span className="font-pixel text-[9px] uppercase opacity-70">
                                {t(m.optional ? "create.optional" : "create.serverOnly")}
                              </span>
                            )}
                          </>
                        );
                        const estil = `inline-flex items-center gap-2 border-2 border-ink px-2.5 py-1 text-sm font-semibold ${
                          m.own ? "bg-brass-100" : "bg-white"
                        }`;
                        return (
                          <li key={m.slug}>
                            {/* Els mods propis que no són a Modrinth no tenen pàgina on enllaçar. */}
                            {m.modrinth ? (
                              <a
                                href={modrinthUrl(m.slug)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${estil} transition-colors hover:bg-brand-600 hover:text-white`}
                              >
                                {contingut}
                              </a>
                            ) : (
                              <span className={estil}>{contingut}</span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </section>
              );
            })}
          </div>

          <details className="group mt-2 border-y-2 border-ink">
            <summary className="flex cursor-pointer list-none items-center gap-4 py-5 transition-colors hover:text-brand-600 [&::-webkit-details-marker]:hidden">
              <span className="flex-1 font-display text-lg font-bold">
                {t("create.libraries", { count: modpack.libraries.length })}
              </span>
              <span
                aria-hidden
                className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-ink text-ink transition-colors group-open:bg-brand-500 group-open:text-white"
              >
                <PlusIcon size={18} className="transition-transform group-open:rotate-45" />
              </span>
            </summary>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 pb-6 text-sm">
              {modpack.libraries.map((l) => (
                <li key={l.slug}>
                  <a
                    href={modrinthUrl(l.slug)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink-600 underline decoration-ink/30 underline-offset-2 hover:text-brand-600"
                  >
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </section>

      <DiscordCta
        title={t("create.ctaTitle")}
        body={t("create.ctaBody")}
        action={{ href: "#baixades", label: t("create.downloadTitle") }}
      />
    </>
  );
}

/** Capçalera de /create: una foto del servidor de banda a banda i, a sobre, la fitxa amb les baixades. */
function CreateHero() {
  const { t } = useLanguage();

  return (
    <header className="relative isolate overflow-hidden bg-ink text-white">
      <Image
        src={PHOTOS.baseCreate}
        alt=""
        fill
        priority
        quality={85}
        placeholder="blur"
        sizes="100vw"
        className="-z-20 object-cover object-[60%_50%]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/50 to-ink/35 lg:bg-gradient-to-r lg:from-ink/75 lg:via-ink/20 lg:to-transparent"
      />
      <div className="container-page grid gap-12 pb-14 pt-12 lg:grid-cols-[1fr_minmax(0,25rem)] lg:pt-10">
        <div className="flex flex-col justify-between gap-16">
          <div>
            <p className="eyebrow text-white">
              <Link href="/" className="hover:underline">
                mineuab
              </Link>
              <span aria-hidden className="text-white/50">
                /
              </span>
              {t("nav.createShort")}
            </p>
            {/* 65 quadrets d'ample: a 325 i 455 px cada quadret fa 5 i 7 px. */}
            <h1 className="mt-6">
              <span className="sr-only">{t("create.title")}</span>
              <CreateWordmark
                size={325}
                className="h-auto max-w-full [filter:drop-shadow(4px_4px_0_#131a16)] md:w-[455px]"
              />
            </h1>
          </div>
          <div>
            <p className="max-w-lg text-balance font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
              {t("create.heroLead")} <span className="text-brand-300">{t("create.heroAccent")}</span>
            </p>
            <p className="mt-4 max-w-md text-pretty text-lg text-white/85">
              {t("create.heroNote", { count: modpack.mods.length })}
            </p>
          </div>
        </div>
        <ModpackCard heading="h2" className="mx-auto lg:mx-0" />
      </div>
    </header>
  );
}
