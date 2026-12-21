// Lloc únic per a l'adreça del servidor i els enllaços de la comunitat.

/** El que escriuen els jugadors a Minecraft. També és el futur domini de la web. */
export const SERVER_ADDRESS = "www.mineuab.org";
export const SITE_URL = "https://www.mineuab.org";

/**
 * Mapa en directe (BlueMap). Ha de ser https perquè el navegador deixi incrustar-lo a la web:
 * és el port 8080 del servidor, publicat amb el túnel de Cloudflare «mineuab-mapa» (des del 15/11).
 * Si canvien aquestes adreces, canvieu també la CSP a next.config.mjs.
 */
export const MAP_URL = "https://map.mineuab.org/";

/**
 * Rànquing de crèdits en directe: l'API del plugin Credits (127.0.0.1:25580 al servidor),
 * publicada pel mateix túnel. Es llegeix des del navegador, per això no porta token.
 */
export const RANKING_URL = "https://credits.mineuab.org/ranking.json";

/**
 * Perfils dels jugadors: l'API del plugin MineUABPerfil (127.0.0.1:25581 al servidor), pel mateix túnel.
 * Hi ha jugadors.json, jugador/<nom>.json i les imatges de les skins, i les receptes de Craftorithm
 * (receptes.json i les icones dels ítems). Acaba en barra.
 * Per provar la web amb un servidor local: NEXT_PUBLIC_PROFILES_URL=http://127.0.0.1:25581/ npm run dev
 */
export const PROFILES_URL =
  process.env.NEXT_PUBLIC_PROFILES_URL ?? "https://perfil.mineuab.org/";

/**
 * Whitelist. Quan s'activi al servidor, poseu-ho a `true`: surt el pas per demanar accés
 * a "Com entrar" i a la FAQ, i el carnet passa de "Obert a tothom" a "Amb whitelist".
 */
export const WHITELIST_ENABLED = false;
/** On s'envien les sol·licituds. És la mateixa adreça del missatge de la whitelist (spigot.yml). */
export const WHITELIST_EMAIL = "mine.uab.suport@gmail.com";

/** Descàrrega de l'app de Modrinth, amb la qual s'instal·la el modpack de MineUAB Create. */
export const MODRINTH_APP_URL = "https://modrinth.com/app";

/**
 * Instal·lador i actualitzador de MineUAB Create, un fitxer per sistema (els fa
 * MineUAB-Create/scripts/fes_actualitzador.py a dist/baixades/, sempre amb el mateix nom).
 * Són a les releases de github.com/daagafr/mineuab-create (des del 21/12): «latest» és sempre l'última.
 */
export const CREATE_DOWNLOADS_BASE = "https://github.com/daagafr/mineuab-create/releases/latest/download/";
export const CREATE_DOWNLOADS = {
  windows: `${CREATE_DOWNLOADS_BASE}MineUAB-Create-Windows.exe`,
  mac: `${CREATE_DOWNLOADS_BASE}MineUAB-Create-Mac.zip`,
  linux: `${CREATE_DOWNLOADS_BASE}MineUAB-Create-Linux.sh`,
} as const;

export const DISCORD_URL = "https://discord.gg/CfXau5xy3U";
export const YOUTUBE_URL = "https://www.youtube.com/@MineUAB";
// Actualitzeu-los amb els comptes reals quan els tinguem.
export const INSTAGRAM_URL = "https://instagram.com/mineuab";
export const TWITCH_URL = "https://twitch.tv/mineuab";

export const SOCIAL_LINKS = [
  { name: "Discord", href: DISCORD_URL },
  { name: "YouTube", href: YOUTUBE_URL },
  { name: "Instagram", href: INSTAGRAM_URL },
  { name: "Twitch", href: TWITCH_URL },
] as const;

// Les claus dels enllaços apunten a translations.ts.

export interface NavLink {
  href: string;
  key: string;
}

export interface NavGroup {
  key: string;
  children: readonly NavLink[];
}

/** Navegació superior. Un grup és un desplegable a l'escriptori i una llista amb títol al menú mòbil. */
export const NAV_LINKS: readonly (NavLink | NavGroup)[] = [
  { href: "/#com-entrar", key: "nav.howToJoin" },
  { href: "/mapa", key: "nav.map" },
  {
    key: "nav.community",
    children: [
      { href: "/ranquing", key: "nav.ranking" },
      { href: "/jugadors", key: "nav.players" },
      { href: "/receptes", key: "nav.recipes" },
      { href: "/estrelles", key: "nav.stars" },
    ],
  },
  { href: "/galeria", key: "nav.gallery" },
  { href: "/normes", key: "nav.rules" },
  { href: "/faq", key: "nav.faq" },
  // Noms curts perquè tot càpiga a la barra a partir de 1024 px.
  { href: "/historia", key: "nav.historyShort" },
  { href: "/create", key: "nav.createShort" },
];

/** Totes les pàgines i seccions de l'inici, llistades al peu de pàgina. */
export const SITE_LINKS = [
  { href: "/", key: "nav.home" },
  { href: "/#com-entrar", key: "nav.howToJoin" },
  { href: "/#sobre-nosaltres", key: "nav.about" },
  { href: "/mapa", key: "nav.map" },
  { href: "/ranquing", key: "nav.ranking" },
  { href: "/jugadors", key: "nav.players" },
  { href: "/receptes", key: "nav.recipes" },
  { href: "/galeria", key: "nav.gallery" },
  { href: "/normes", key: "nav.rules" },
  { href: "/estrelles", key: "nav.stars" },
  { href: "/faq", key: "faq.title" },
  { href: "/historia", key: "nav.history" },
  { href: "/create", key: "nav.create" },
  { href: "/#xarxes", key: "nav.socials" },
] as const;
