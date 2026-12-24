import type { Career } from "@/lib/useProfiles";

/** Lluminositat relativa d'un color "#rrggbb" (WCAG), o null si no ho és. */
function luminance(hex: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!m) return null;
  const n = parseInt(m[1], 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Si sobre aquest color es llegeix millor el text negre que el blanc: el que doni més contrast.
 * Negre pur i no el fosc de la web (ink): així, amb qualsevol color, un dels dos passa del 4,5:1.
 */
function isLight(hex: string) {
  const l = luminance(hex);
  if (l === null) return true;
  return (l + 0.05) / 0.05 > 1.05 / (l + 0.05);
}

/**
 * La carrera del jugador amb el color del seu tag de Minecraft.
 * "solid" pinta tota l'etiqueta (capçalera del perfil); "swatch" només un quadret (llistes).
 */
export default function CareerTag({
  career,
  variant = "swatch",
  className = "",
}: {
  career: Career;
  variant?: "solid" | "swatch";
  className?: string;
}) {
  // Sense color, el verd fosc de la marca: amb el #088F40 no arriba al 4,5:1 ni el blanc ni el fosc.
  const color = career.color ?? "#087334";

  if (variant === "solid") {
    return (
      <span
        style={{ backgroundColor: color }}
        className={`inline-flex items-center border-2 border-ink px-3 py-1 tag-label ${
          isLight(color) ? "text-black" : "text-white"
        } ${className}`}
      >
        {career.name}
      </span>
    );
  }

  return (
    <span className={`inline-flex min-w-0 items-center gap-1.5 text-sm font-semibold text-ink-700 ${className}`}>
      <span aria-hidden style={{ backgroundColor: color }} className="h-2.5 w-2.5 shrink-0 border border-ink/40" />
      <span className="truncate">{career.name}</span>
    </span>
  );
}
