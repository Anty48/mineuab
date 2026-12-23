"use client";

import Link from "@/i18n/LocaleLink";
import { useLanguage } from "@/i18n/LanguageProvider";
import { SERVER_ADDRESS, WHITELIST_ENABLED } from "@/lib/links";
import { useCopyToClipboard } from "@/lib/useCopyToClipboard";
import { useServerStatus } from "@/lib/useServerStatus";
import PageHeader from "@/components/PageHeader";
import DiscordCta from "@/components/DiscordCta";
import JsonLd from "@/components/JsonLd";
import { ArrowIcon, CheckIcon, CopyIcon, PlusIcon } from "@/components/icons";

interface FaqItem {
  q: string;
  a: string;
  /** Ordres que es mostren sota la resposta. */
  code?: readonly string[];
  /** Dada en directe que es mostra sota la resposta. */
  extra?: "address" | "version";
  /** Enllaç a una altra part de la web. */
  link?: { href: string; label: string };
}

interface FaqGroup {
  /** L'àncora del grup: /faq#create. És la mateixa en tots dos idiomes. */
  id: string;
  title: string;
  items: FaqItem[];
}

/** La resposta en text pla per als cercadors, amb les ordres i l'adreça que a la pàgina van a sota. */
function plainAnswer({ a, code, extra }: FaqItem) {
  if (extra === "address") return `${a} ${SERVER_ADDRESS}`;
  // La versió es llegeix en directe del servidor, i als cercadors no els arriba.
  if (extra === "version") return a.replace(/:$/, ".");
  return code ? `${a} ${code.join(", ")}` : a;
}

export default function FaqContent() {
  const { t, raw } = useLanguage();
  // Amb whitelist, la seva pregunta és la primera de mineuab.
  const groups = (raw<FaqGroup[]>("faq.groups") ?? []).map((g) =>
    WHITELIST_ENABLED && g.id === "mineuab"
      ? { ...g, items: [raw<FaqItem>("faq.whitelistItem"), ...g.items] }
      : g,
  );
  // La numeració continua entre grups, com a les normes.
  const firstNumber = groups.map((_, i) => 1 + groups.slice(0, i).reduce((n, g) => n + g.items.length, 0));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: groups.flatMap((g) => g.items).map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: plainAnswer(item) },
          })),
        }}
      />
      <PageHeader
        crumb={t("nav.faq")}
        title={t("faq.title")}
        subtitle={t("faq.subtitle")}
      />

      <section className="py-16 md:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[17rem_1fr] lg:gap-16">
          <nav aria-label={t("faq.index")} className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">{t("faq.index")}</p>
            <ol className="mt-4 border-2 border-ink bg-paper-50">
              {groups.map((group) => (
                <li key={group.id} className="border-b-2 border-ink last:border-b-0">
                  <a
                    href={`#${group.id}`}
                    className="flex items-center gap-3 px-4 py-3 font-semibold transition-colors hover:bg-brand-600 hover:text-white"
                  >
                    {group.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="space-y-14">
            {groups.map((group, i) => (
              <section key={group.id} id={group.id}>
                <h2 className="border-b-2 border-ink pb-3 font-display text-3xl font-extrabold">{group.title}</h2>
                {group.items.map((item, j) => (
                  <details key={item.q} className="group border-b-2 border-ink">
                    <summary className="flex cursor-pointer list-none items-center gap-4 py-6 transition-colors hover:text-brand-600 sm:gap-6 [&::-webkit-details-marker]:hidden">
                      <span aria-hidden className="w-8 shrink-0 font-pixel text-sm text-brand-600">
                        {String(firstNumber[i] + j).padStart(2, "0")}
                      </span>
                      <span className="flex-1 text-balance font-display text-xl font-bold md:text-2xl">
                        {item.q}
                      </span>
                      <span
                        aria-hidden
                        className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-ink text-ink transition-colors group-open:bg-brand-500 group-open:text-white"
                      >
                        <PlusIcon size={18} className="transition-transform group-open:rotate-45" />
                      </span>
                    </summary>
                    <div className="pb-8 pl-12 pr-2 sm:pl-14 md:pr-16">
                      <p className="text-lg leading-relaxed text-ink-700">{item.a}</p>

                      {item.code && (
                        <div className="mt-4 max-w-md space-y-2">
                          {item.code.map((line) => (
                            <code key={line} className="code-line">
                              {line}
                            </code>
                          ))}
                        </div>
                      )}

                      {item.extra === "address" && <AddressChip />}
                      {item.extra === "version" && <VersionChip />}

                      {item.link && (
                        <Link
                          href={item.link.href}
                          className="group/link mt-5 flex w-fit items-center gap-2 font-bold text-brand-600 hover:underline"
                        >
                          {item.link.label}
                          <ArrowIcon size={18} className="transition-transform group-hover/link:translate-x-1" />
                        </Link>
                      )}
                    </div>
                  </details>
                ))}
              </section>
            ))}
          </div>
        </div>
      </section>

      <DiscordCta title={t("faq.ctaTitle")} body={t("faq.ctaBody")} />
    </>
  );
}

function AddressChip() {
  const { t } = useLanguage();
  const { copied, copy } = useCopyToClipboard();

  return (
    <button
      type="button"
      onClick={() => copy(SERVER_ADDRESS)}
      className="mt-4 flex items-center gap-3 border-2 border-ink bg-paper-50 px-3 py-2 font-mono font-semibold transition-colors hover:bg-white"
    >
      {SERVER_ADDRESS}
      {copied ? (
        <CheckIcon size={16} className="text-brand-600" />
      ) : (
        <CopyIcon size={16} className="text-ink-500" />
      )}
      <span aria-live="polite" className="sr-only">
        {copied ? t("server.copied") : t("server.copy")}
      </span>
    </button>
  );
}

function VersionChip() {
  const { t } = useLanguage();
  const status = useServerStatus();

  return (
    <p className="mt-4 w-fit border-2 border-ink bg-paper-50 px-3 py-2 text-sm text-ink-700">
      {t("server.version")}:{" "}
      <span className="font-mono font-bold text-brand-600">{status?.version ?? "…"}</span>
    </p>
  );
}
