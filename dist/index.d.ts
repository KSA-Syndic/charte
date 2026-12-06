// @ksa-syndic/charte 1.4.0 : types TypeScript. Fichier généré par build/build.mjs, ne pas modifier.
export type TokenPath =
  | "color.white"
  | "color.black"
  | "color.brand.orange"
  | "color.brand.orange-dark"
  | "color.brand.orange-darker"
  | "color.brand.orange-light"
  | "color.brand.logo"
  | "color.neutral.50"
  | "color.neutral.100"
  | "color.neutral.150"
  | "color.neutral.200"
  | "color.neutral.300"
  | "color.neutral.400"
  | "color.neutral.500"
  | "color.neutral.600"
  | "color.neutral.700"
  | "color.neutral.800"
  | "color.neutral.900"
  | "color.blue.100"
  | "color.blue.600"
  | "color.blue.700"
  | "color.blue.800"
  | "color.green.100"
  | "color.green.600"
  | "color.green.700"
  | "color.yellow.100"
  | "color.yellow.600"
  | "color.yellow.700"
  | "color.yellow.900"
  | "color.red.100"
  | "color.red.600"
  | "color.red.700"
  | "color.cfdt.noir"
  | "color.cfdt.peche"
  | "color.cfdt.peche-fonce"
  | "color.cfdt.ambre"
  | "color.cfdt.rose"
  | "color.cfdt.lilas"
  | "color.cfdt.bordeaux"
  | "color.cfdt.brume"
  | "color.cfdt.lagon"
  | "color.cfdt.bleu"
  | "color.cfdt.indigo"
  | "color.cfdt.petrole"
  | "color.cfdt.greige"
  | "color.cfdt.anis"
  | "color.cfdt.vert"
  | "color.cfdt.olive"
  | "color.cfdt.kaki"
  | "color.alpha.orange-6"
  | "color.alpha.orange-25"
  | "color.alpha.black-45"
  | "color.alpha.white-8"
  | "color.text.default"
  | "color.text.muted"
  | "color.text.subtle"
  | "color.text.inverse"
  | "color.text.on-primary"
  | "color.background.default"
  | "color.background.subtle"
  | "color.background.muted"
  | "color.background.inverse"
  | "color.border.default"
  | "color.border.subtle"
  | "color.border.strong"
  | "color.border.inverse"
  | "color.primary.default"
  | "color.primary.strong"
  | "color.primary.soft"
  | "color.primary.tint"
  | "color.primary.subtle"
  | "color.primary.border"
  | "color.link.default"
  | "color.link.hover"
  | "color.link.icon"
  | "color.link.meta"
  | "color.focus"
  | "color.nav.text"
  | "color.nav.active"
  | "color.button.primary.background"
  | "color.button.primary.hover"
  | "color.button.primary.text"
  | "color.button.secondary.background"
  | "color.button.secondary.hover"
  | "color.button.secondary.border"
  | "color.button.secondary.border-hover"
  | "color.button.secondary.text"
  | "color.card.background"
  | "color.card.text"
  | "color.card.border"
  | "color.card.border-hover"
  | "color.card.shadow"
  | "color.card.peche.background"
  | "color.card.peche.text"
  | "color.card.orange.background"
  | "color.card.orange.text"
  | "color.card.indigo.background"
  | "color.card.indigo.text"
  | "color.card.bordeaux.background"
  | "color.card.bordeaux.text"
  | "color.card.petrole.background"
  | "color.card.petrole.text"
  | "color.success.default"
  | "color.success.text"
  | "color.success.subtle"
  | "color.warning.default"
  | "color.warning.text"
  | "color.warning.subtle"
  | "color.danger.default"
  | "color.danger.text"
  | "color.danger.subtle"
  | "color.info.default"
  | "color.info.text"
  | "color.info.subtle"
  | "color.overlay.backdrop"
  | "color.chart.1"
  | "color.chart.2"
  | "color.chart.3"
  | "color.chart.4"
  | "color.chart.5"
  | "color.chart.6"
  | "button.height"
  | "button.padding-x"
  | "button.padding-y"
  | "button.gap"
  | "button.spacing"
  | "button.icon"
  | "hint.padding-x"
  | "hint.padding-y"
  | "hint.border-width"
  | "hint.spacing"
  | "card.padding"
  | "card.gap"
  | "card.offset"
  | "card.lift"
  | "link.icon-size"
  | "link.icon-gap"
  | "link.meta-size"
  | "space.xs"
  | "space.sm"
  | "space.md"
  | "space.lg"
  | "space.xl"
  | "space.2xl"
  | "radius.none"
  | "radius.sm"
  | "radius.md"
  | "radius.lg"
  | "radius.pill"
  | "radius.button"
  | "radius.card"
  | "radius.hint"
  | "border.width.default"
  | "border.width.strong"
  | "border.width.accent"
  | "shadow.modal"
  | "shadow.tooltip"
  | "shadow.card"
  | "shadow.card-hover"
  | "shadow.popover"
  | "motion.duration.fast"
  | "motion.duration.normal"
  | "motion.duration.slow"
  | "motion.easing.standard"
  | "motion.easing.emphasized"
  | "size.target"
  | "size.content-max"
  | "size.breakpoint-mobile"
  | "font.family.body"
  | "font.family.heading"
  | "font.family.mono"
  | "font.weight.regular"
  | "font.weight.medium"
  | "font.weight.semibold"
  | "font.weight.bold"
  | "font.size.xs"
  | "font.size.sm"
  | "font.size.md"
  | "font.size.lg"
  | "font.size.xl"
  | "font.size.2xl"
  | "font.size.3xl"
  | "font.line-height.tight"
  | "font.line-height.normal"
  | "font.line-height.relaxed";
export type Rgb = [number, number, number];
export interface OfficeFont { family: string; office: string; stack: string }
export interface OfficeTheme {
  name: string;
  version: string;
  /** Couleurs du thème Office (dk1, lt1, accent1…), en RRGGBB sans dièse. */
  scheme: Record<'dk1' | 'lt1' | 'dk2' | 'lt2' | 'accent1' | 'accent2' | 'accent3' | 'accent4' | 'accent5' | 'accent6' | 'hlink' | 'folHlink', string>;
  /** Toutes les couleurs, en RRGGBB opaque (transparence composée sur blanc). */
  colors: Record<string, string>;
  /** Toutes les couleurs, en [r, g, b] (jsPDF : doc.setTextColor(...rgb)). */
  rgb: Record<string, Rgb>;
  chart: string[];
  fonts: Record<'heading' | 'body' | 'mono', OfficeFont>;
  fontSizePt: Record<string, number>;
}
export declare const version: string;
export declare const tokens: {
  readonly color: {
    readonly white: "#FFFFFF";
    readonly black: "#000000";
    readonly brand: {
      readonly orange: "#E7591C";
      readonly "orange-dark": "#C04E0F";
      readonly "orange-darker": "#A3430D";
      readonly "orange-light": "#F4A261";
      readonly logo: "#E7591C";
    };
    readonly neutral: {
      readonly "50": "#F5F6F8";
      readonly "100": "#F2F4F7";
      readonly "150": "#EEF0F3";
      readonly "200": "#E3E6EB";
      readonly "300": "#D5DAE1";
      readonly "400": "#A9B4C1";
      readonly "500": "#8C95A1";
      readonly "600": "#5B6370";
      readonly "700": "#3D434B";
      readonly "800": "#2B313A";
      readonly "900": "#14171C";
    };
    readonly blue: {
      readonly "100": "#E8EFFA";
      readonly "600": "#1F5FBF";
      readonly "700": "#1F4FB0";
      readonly "800": "#143D9A";
    };
    readonly green: {
      readonly "100": "#E7F3EE";
      readonly "600": "#16A34A";
      readonly "700": "#2E7D62";
    };
    readonly yellow: {
      readonly "100": "#FDEBC8";
      readonly "600": "#CA8A04";
      readonly "700": "#B8891A";
      readonly "900": "#7A4B00";
    };
    readonly red: {
      readonly "100": "#FBE9EB";
      readonly "600": "#DC2626";
      readonly "700": "#C8102E";
    };
    readonly cfdt: {
      readonly noir: "#555554";
      readonly peche: "#FBD6B9";
      readonly "peche-fonce": "#F7C29A";
      readonly ambre: "#F6A924";
      readonly rose: "#F2AAC8";
      readonly lilas: "#BB9AC4";
      readonly bordeaux: "#6B3A3F";
      readonly brume: "#DFE7EC";
      readonly lagon: "#89CCCF";
      readonly bleu: "#6A85BE";
      readonly indigo: "#474090";
      readonly petrole: "#00455E";
      readonly greige: "#D4CBC7";
      readonly anis: "#E4E039";
      readonly vert: "#AAC955";
      readonly olive: "#ADA34B";
      readonly kaki: "#59562F";
    };
    readonly alpha: {
      readonly "orange-6": "rgba(231, 89, 28, 0.06)";
      readonly "orange-25": "rgba(231, 89, 28, 0.25)";
      readonly "black-45": "rgba(0, 0, 0, 0.45)";
      readonly "white-8": "rgba(255, 255, 255, 0.08)";
    };
    readonly text: {
      readonly default: "#14171C";
      readonly muted: "#5B6370";
      readonly subtle: "#8C95A1";
      readonly inverse: "#FFFFFF";
      readonly "on-primary": "#FFFFFF";
    };
    readonly background: {
      readonly default: "#FFFFFF";
      readonly subtle: "#F5F6F8";
      readonly muted: "#F2F4F7";
      readonly inverse: "#14171C";
    };
    readonly border: {
      readonly default: "#E3E6EB";
      readonly subtle: "#EEF0F3";
      readonly strong: "#D5DAE1";
      readonly inverse: "rgba(255, 255, 255, 0.08)";
    };
    readonly primary: {
      readonly default: "#E7591C";
      readonly strong: "#C04E0F";
      readonly soft: "#F4A261";
      readonly tint: "rgba(231, 89, 28, 0.06)";
      readonly subtle: "#FBD6B9";
      readonly border: "rgba(231, 89, 28, 0.25)";
    };
    readonly link: {
      readonly default: "#1F4FB0";
      readonly hover: "#143D9A";
      readonly icon: "#E7591C";
      readonly meta: "#5B6370";
    };
    readonly focus: "#1F4FB0";
    readonly nav: {
      readonly text: "#14171C";
      readonly active: "#E7591C";
    };
    readonly button: {
      readonly primary: {
        readonly background: "#E7591C";
        readonly hover: "#C04E0F";
        readonly text: "#FFFFFF";
      };
      readonly secondary: {
        readonly background: "#FBD6B9";
        readonly hover: "#F7C29A";
        readonly border: "#FBD6B9";
        readonly "border-hover": "#C04E0F";
        readonly text: "#14171C";
      };
    };
    readonly card: {
      readonly background: "#FFFFFF";
      readonly text: "#14171C";
      readonly border: "#E3E6EB";
      readonly "border-hover": "rgba(231, 89, 28, 0.25)";
      readonly shadow: "#3D434B";
      readonly peche: {
        readonly background: "#FBD6B9";
        readonly text: "#14171C";
      };
      readonly orange: {
        readonly background: "#C04E0F";
        readonly text: "#FFFFFF";
      };
      readonly indigo: {
        readonly background: "#474090";
        readonly text: "#FFFFFF";
      };
      readonly bordeaux: {
        readonly background: "#6B3A3F";
        readonly text: "#FFFFFF";
      };
      readonly petrole: {
        readonly background: "#00455E";
        readonly text: "#FFFFFF";
      };
    };
    readonly success: {
      readonly default: "#16A34A";
      readonly text: "#2E7D62";
      readonly subtle: "#E7F3EE";
    };
    readonly warning: {
      readonly default: "#CA8A04";
      readonly text: "#7A4B00";
      readonly subtle: "#FDEBC8";
    };
    readonly danger: {
      readonly default: "#DC2626";
      readonly text: "#C8102E";
      readonly subtle: "#FBE9EB";
    };
    readonly info: {
      readonly default: "#1F5FBF";
      readonly text: "#1F4FB0";
      readonly subtle: "#E8EFFA";
    };
    readonly overlay: {
      readonly backdrop: "rgba(0, 0, 0, 0.45)";
    };
    readonly chart: {
      readonly "1": "#E7591C";
      readonly "2": "#1F5FBF";
      readonly "3": "#2E7D62";
      readonly "4": "#C8102E";
      readonly "5": "#B8891A";
      readonly "6": "#5B6370";
    };
  };
  readonly button: {
    readonly height: "44px";
    readonly "padding-x": "1.5rem";
    readonly "padding-y": "0.25rem";
    readonly gap: "0.5rem";
    readonly spacing: "0.5rem";
    readonly icon: "28px";
  };
  readonly hint: {
    readonly "padding-x": "1rem";
    readonly "padding-y": "0.5rem";
    readonly "border-width": "4px";
    readonly spacing: "1rem";
  };
  readonly card: {
    readonly padding: "1.5rem";
    readonly gap: "1rem";
    readonly offset: "0";
    readonly lift: "2px";
  };
  readonly link: {
    readonly "icon-size": "1em";
    readonly "icon-gap": "0.3em";
    readonly "meta-size": "0.8em";
  };
  readonly space: {
    readonly xs: "0.25rem";
    readonly sm: "0.5rem";
    readonly md: "1rem";
    readonly lg: "1.5rem";
    readonly xl: "2rem";
    readonly "2xl": "3rem";
  };
  readonly radius: {
    readonly none: "0";
    readonly sm: "6px";
    readonly md: "8px";
    readonly lg: "10px";
    readonly pill: "999px";
    readonly button: "999px";
    readonly card: "0";
    readonly hint: "0";
  };
  readonly border: {
    readonly width: {
      readonly default: "1px";
      readonly strong: "2px";
      readonly accent: "4px";
    };
  };
  readonly shadow: {
    readonly modal: "0 8px 32px rgba(0, 0, 0, 0.18)";
    readonly tooltip: "0 6px 20px rgba(0, 0, 0, 0.28)";
    readonly card: "0 0 0 rgba(0, 0, 0, 0)";
    readonly "card-hover": "0 10px 24px rgba(20, 23, 28, 0.25)";
    readonly popover: "0 10px 24px rgba(20, 23, 28, 0.25)";
  };
  readonly motion: {
    readonly duration: {
      readonly fast: "120ms";
      readonly normal: "200ms";
      readonly slow: "650ms";
    };
    readonly easing: {
      readonly standard: "cubic-bezier(0.25, 0.1, 0.25, 1)";
      readonly emphasized: "cubic-bezier(0.22, 1, 0.36, 1)";
    };
  };
  readonly size: {
    readonly target: "44px";
    readonly "content-max": "54rem";
    readonly "breakpoint-mobile": "56rem";
  };
  readonly font: {
    readonly family: {
      readonly body: "\"Inter\", system-ui, -apple-system, \"Segoe UI\", \"Roboto\", sans-serif";
      readonly heading: "\"Inter Tight\", \"Inter\", system-ui, sans-serif";
      readonly mono: "\"IBM Plex Mono\", ui-monospace, monospace";
    };
    readonly weight: {
      readonly regular: 400;
      readonly medium: 500;
      readonly semibold: 600;
      readonly bold: 700;
    };
    readonly size: {
      readonly xs: "0.75rem";
      readonly sm: "0.875rem";
      readonly md: "1rem";
      readonly lg: "1.125rem";
      readonly xl: "1.4rem";
      readonly "2xl": "1.75rem";
      readonly "3xl": "2.25rem";
    };
    readonly "line-height": {
      readonly tight: 1.2;
      readonly normal: 1.5;
      readonly relaxed: 1.6;
    };
  };
};
export declare const flat: Readonly<Record<TokenPath, string | number>>;
export declare const office: OfficeTheme;
/** Couleurs des séries de graphiques, dans l'ordre. */
export declare const chart: readonly string[];
export declare const CSS_PREFIX: string;
export declare function get(path: TokenPath): string | number;
export declare function cssVarName(path: TokenPath | string): string;
export declare function cssVar(path: TokenPath, withFallback?: boolean): string;
export declare function parseColor(value: string): [number, number, number, number];
export declare function toRgb(value: string, background?: string): Rgb;
export declare function toOfficeHex(value: string, background?: string): string;
export declare function luminance(value: string): number;
export declare function contrast(a: string, b: string): number;
declare const _default: {
  version: typeof version; tokens: typeof tokens; flat: typeof flat; office: typeof office; chart: typeof chart;
  get: typeof get; cssVar: typeof cssVar; cssVarName: typeof cssVarName; CSS_PREFIX: string; parseColor: typeof parseColor;
  toRgb: typeof toRgb; toOfficeHex: typeof toOfficeHex; luminance: typeof luminance; contrast: typeof contrast;
};
export default _default;
