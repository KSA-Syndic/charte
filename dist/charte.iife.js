/* @ksa-syndic/charte 1.4.0 : script pour <script src>, expose window.CharteSyndic. Fichier généré par build/build.mjs, ne pas modifier. */
(function (root) {
'use strict';
const CSS_PREFIX = '--charte-';

/** 'color.text.default' -> '--charte-color-text' (le dernier segment « default » est omis). */
function cssVarName(path) {
  const parts = String(path).split('.');
  if (parts.length > 1 && parts[parts.length - 1] === 'default') parts.pop();
  return CSS_PREFIX + parts.join('-');
}

/** '#RRGGBB', '#RRGGBBAA', 'rgb(...)' ou 'rgba(...)' -> [r, g, b, a] (a entre 0 et 1). */
function parseColor(value) {
  const s = String(value).trim();
  let m = /^#([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(s);
  if (m) {
    const n = parseInt(m[1], 16);
    const a = m[2] === undefined ? 1 : parseInt(m[2], 16) / 255;
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255, a];
  }
  m = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+)\s*)?\)$/i.exec(s);
  if (m) return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] === undefined ? 1 : Number(m[4])];
  throw new Error('Couleur non reconnue : ' + value);
}

/** Couleur -> [r, g, b] opaque, composée sur un fond (blanc par défaut). Pour jsPDF, pptxgenjs… */
function toRgb(value, background) {
  const [r, g, b, a] = parseColor(value);
  const [br, bg, bb] = background ? parseColor(background) : [255, 255, 255];
  const mix = (c, f) => Math.round(c * a + f * (1 - a));
  return [mix(r, br), mix(g, bg), mix(b, bb)];
}

/** Couleur -> 'RRGGBB' sans dièse, opaque (format des thèmes Office, pptxgenjs, docx). */
function toOfficeHex(value, background) {
  return toRgb(value, background)
    .map((c) => c.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
}

/** Luminance relative WCAG 2. */
function luminance(value) {
  const lin = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const [r, g, b] = toRgb(value);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

/** Rapport de contraste WCAG 2 entre deux couleurs (1 à 21). */
function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const version = "1.4.0";
const flat = Object.freeze({
  "color.white": "#FFFFFF",
  "color.black": "#000000",
  "color.brand.orange": "#E7591C",
  "color.brand.orange-dark": "#C04E0F",
  "color.brand.orange-darker": "#A3430D",
  "color.brand.orange-light": "#F4A261",
  "color.brand.logo": "#E7591C",
  "color.neutral.50": "#F5F6F8",
  "color.neutral.100": "#F2F4F7",
  "color.neutral.150": "#EEF0F3",
  "color.neutral.200": "#E3E6EB",
  "color.neutral.300": "#D5DAE1",
  "color.neutral.400": "#A9B4C1",
  "color.neutral.500": "#8C95A1",
  "color.neutral.600": "#5B6370",
  "color.neutral.700": "#3D434B",
  "color.neutral.800": "#2B313A",
  "color.neutral.900": "#14171C",
  "color.blue.100": "#E8EFFA",
  "color.blue.600": "#1F5FBF",
  "color.blue.700": "#1F4FB0",
  "color.blue.800": "#143D9A",
  "color.green.100": "#E7F3EE",
  "color.green.600": "#16A34A",
  "color.green.700": "#2E7D62",
  "color.yellow.100": "#FDEBC8",
  "color.yellow.600": "#CA8A04",
  "color.yellow.700": "#B8891A",
  "color.yellow.900": "#7A4B00",
  "color.red.100": "#FBE9EB",
  "color.red.600": "#DC2626",
  "color.red.700": "#C8102E",
  "color.cfdt.noir": "#555554",
  "color.cfdt.peche": "#FBD6B9",
  "color.cfdt.peche-fonce": "#F7C29A",
  "color.cfdt.ambre": "#F6A924",
  "color.cfdt.rose": "#F2AAC8",
  "color.cfdt.lilas": "#BB9AC4",
  "color.cfdt.bordeaux": "#6B3A3F",
  "color.cfdt.brume": "#DFE7EC",
  "color.cfdt.lagon": "#89CCCF",
  "color.cfdt.bleu": "#6A85BE",
  "color.cfdt.indigo": "#474090",
  "color.cfdt.petrole": "#00455E",
  "color.cfdt.greige": "#D4CBC7",
  "color.cfdt.anis": "#E4E039",
  "color.cfdt.vert": "#AAC955",
  "color.cfdt.olive": "#ADA34B",
  "color.cfdt.kaki": "#59562F",
  "color.alpha.orange-6": "rgba(231, 89, 28, 0.06)",
  "color.alpha.orange-25": "rgba(231, 89, 28, 0.25)",
  "color.alpha.black-45": "rgba(0, 0, 0, 0.45)",
  "color.alpha.white-8": "rgba(255, 255, 255, 0.08)",
  "color.text.default": "#14171C",
  "color.text.muted": "#5B6370",
  "color.text.subtle": "#8C95A1",
  "color.text.inverse": "#FFFFFF",
  "color.text.on-primary": "#FFFFFF",
  "color.background.default": "#FFFFFF",
  "color.background.subtle": "#F5F6F8",
  "color.background.muted": "#F2F4F7",
  "color.background.inverse": "#14171C",
  "color.border.default": "#E3E6EB",
  "color.border.subtle": "#EEF0F3",
  "color.border.strong": "#D5DAE1",
  "color.border.inverse": "rgba(255, 255, 255, 0.08)",
  "color.primary.default": "#E7591C",
  "color.primary.strong": "#C04E0F",
  "color.primary.soft": "#F4A261",
  "color.primary.tint": "rgba(231, 89, 28, 0.06)",
  "color.primary.subtle": "#FBD6B9",
  "color.primary.border": "rgba(231, 89, 28, 0.25)",
  "color.link.default": "#1F4FB0",
  "color.link.hover": "#143D9A",
  "color.link.icon": "#E7591C",
  "color.link.meta": "#5B6370",
  "color.focus": "#1F4FB0",
  "color.nav.text": "#14171C",
  "color.nav.active": "#E7591C",
  "color.button.primary.background": "#E7591C",
  "color.button.primary.hover": "#C04E0F",
  "color.button.primary.text": "#FFFFFF",
  "color.button.secondary.background": "#FBD6B9",
  "color.button.secondary.hover": "#F7C29A",
  "color.button.secondary.border": "#FBD6B9",
  "color.button.secondary.border-hover": "#C04E0F",
  "color.button.secondary.text": "#14171C",
  "color.card.background": "#FFFFFF",
  "color.card.text": "#14171C",
  "color.card.border": "#E3E6EB",
  "color.card.border-hover": "rgba(231, 89, 28, 0.25)",
  "color.card.shadow": "#3D434B",
  "color.card.peche.background": "#FBD6B9",
  "color.card.peche.text": "#14171C",
  "color.card.orange.background": "#C04E0F",
  "color.card.orange.text": "#FFFFFF",
  "color.card.indigo.background": "#474090",
  "color.card.indigo.text": "#FFFFFF",
  "color.card.bordeaux.background": "#6B3A3F",
  "color.card.bordeaux.text": "#FFFFFF",
  "color.card.petrole.background": "#00455E",
  "color.card.petrole.text": "#FFFFFF",
  "color.success.default": "#16A34A",
  "color.success.text": "#2E7D62",
  "color.success.subtle": "#E7F3EE",
  "color.warning.default": "#CA8A04",
  "color.warning.text": "#7A4B00",
  "color.warning.subtle": "#FDEBC8",
  "color.danger.default": "#DC2626",
  "color.danger.text": "#C8102E",
  "color.danger.subtle": "#FBE9EB",
  "color.info.default": "#1F5FBF",
  "color.info.text": "#1F4FB0",
  "color.info.subtle": "#E8EFFA",
  "color.overlay.backdrop": "rgba(0, 0, 0, 0.45)",
  "color.chart.1": "#E7591C",
  "color.chart.2": "#1F5FBF",
  "color.chart.3": "#2E7D62",
  "color.chart.4": "#C8102E",
  "color.chart.5": "#B8891A",
  "color.chart.6": "#5B6370",
  "button.height": "44px",
  "button.padding-x": "1.5rem",
  "button.padding-y": "0.25rem",
  "button.gap": "0.5rem",
  "button.spacing": "0.5rem",
  "button.icon": "28px",
  "hint.padding-x": "1rem",
  "hint.padding-y": "0.5rem",
  "hint.border-width": "4px",
  "hint.spacing": "1rem",
  "card.padding": "1.5rem",
  "card.gap": "1rem",
  "card.offset": "0",
  "card.lift": "2px",
  "link.icon-size": "1em",
  "link.icon-gap": "0.3em",
  "link.meta-size": "0.8em",
  "space.xs": "0.25rem",
  "space.sm": "0.5rem",
  "space.md": "1rem",
  "space.lg": "1.5rem",
  "space.xl": "2rem",
  "space.2xl": "3rem",
  "radius.none": "0",
  "radius.sm": "6px",
  "radius.md": "8px",
  "radius.lg": "10px",
  "radius.pill": "999px",
  "radius.button": "999px",
  "radius.card": "0",
  "radius.hint": "0",
  "border.width.default": "1px",
  "border.width.strong": "2px",
  "border.width.accent": "4px",
  "shadow.modal": "0 8px 32px rgba(0, 0, 0, 0.18)",
  "shadow.tooltip": "0 6px 20px rgba(0, 0, 0, 0.28)",
  "shadow.card": "0 0 0 rgba(0, 0, 0, 0)",
  "shadow.card-hover": "0 10px 24px rgba(20, 23, 28, 0.25)",
  "shadow.popover": "0 10px 24px rgba(20, 23, 28, 0.25)",
  "motion.duration.fast": "120ms",
  "motion.duration.normal": "200ms",
  "motion.duration.slow": "650ms",
  "motion.easing.standard": "cubic-bezier(0.25, 0.1, 0.25, 1)",
  "motion.easing.emphasized": "cubic-bezier(0.22, 1, 0.36, 1)",
  "size.target": "44px",
  "size.content-max": "54rem",
  "size.breakpoint-mobile": "56rem",
  "font.family.body": "\"Inter\", system-ui, -apple-system, \"Segoe UI\", \"Roboto\", sans-serif",
  "font.family.heading": "\"Inter Tight\", \"Inter\", system-ui, sans-serif",
  "font.family.mono": "\"IBM Plex Mono\", ui-monospace, monospace",
  "font.weight.regular": 400,
  "font.weight.medium": 500,
  "font.weight.semibold": 600,
  "font.weight.bold": 700,
  "font.size.xs": "0.75rem",
  "font.size.sm": "0.875rem",
  "font.size.md": "1rem",
  "font.size.lg": "1.125rem",
  "font.size.xl": "1.4rem",
  "font.size.2xl": "1.75rem",
  "font.size.3xl": "2.25rem",
  "font.line-height.tight": 1.2,
  "font.line-height.normal": 1.5,
  "font.line-height.relaxed": 1.6
});
const tokens = {
  "color": {
    "white": "#FFFFFF",
    "black": "#000000",
    "brand": {
      "orange": "#E7591C",
      "orange-dark": "#C04E0F",
      "orange-darker": "#A3430D",
      "orange-light": "#F4A261",
      "logo": "#E7591C"
    },
    "neutral": {
      "50": "#F5F6F8",
      "100": "#F2F4F7",
      "150": "#EEF0F3",
      "200": "#E3E6EB",
      "300": "#D5DAE1",
      "400": "#A9B4C1",
      "500": "#8C95A1",
      "600": "#5B6370",
      "700": "#3D434B",
      "800": "#2B313A",
      "900": "#14171C"
    },
    "blue": {
      "100": "#E8EFFA",
      "600": "#1F5FBF",
      "700": "#1F4FB0",
      "800": "#143D9A"
    },
    "green": {
      "100": "#E7F3EE",
      "600": "#16A34A",
      "700": "#2E7D62"
    },
    "yellow": {
      "100": "#FDEBC8",
      "600": "#CA8A04",
      "700": "#B8891A",
      "900": "#7A4B00"
    },
    "red": {
      "100": "#FBE9EB",
      "600": "#DC2626",
      "700": "#C8102E"
    },
    "cfdt": {
      "noir": "#555554",
      "peche": "#FBD6B9",
      "peche-fonce": "#F7C29A",
      "ambre": "#F6A924",
      "rose": "#F2AAC8",
      "lilas": "#BB9AC4",
      "bordeaux": "#6B3A3F",
      "brume": "#DFE7EC",
      "lagon": "#89CCCF",
      "bleu": "#6A85BE",
      "indigo": "#474090",
      "petrole": "#00455E",
      "greige": "#D4CBC7",
      "anis": "#E4E039",
      "vert": "#AAC955",
      "olive": "#ADA34B",
      "kaki": "#59562F"
    },
    "alpha": {
      "orange-6": "rgba(231, 89, 28, 0.06)",
      "orange-25": "rgba(231, 89, 28, 0.25)",
      "black-45": "rgba(0, 0, 0, 0.45)",
      "white-8": "rgba(255, 255, 255, 0.08)"
    },
    "text": {
      "default": "#14171C",
      "muted": "#5B6370",
      "subtle": "#8C95A1",
      "inverse": "#FFFFFF",
      "on-primary": "#FFFFFF"
    },
    "background": {
      "default": "#FFFFFF",
      "subtle": "#F5F6F8",
      "muted": "#F2F4F7",
      "inverse": "#14171C"
    },
    "border": {
      "default": "#E3E6EB",
      "subtle": "#EEF0F3",
      "strong": "#D5DAE1",
      "inverse": "rgba(255, 255, 255, 0.08)"
    },
    "primary": {
      "default": "#E7591C",
      "strong": "#C04E0F",
      "soft": "#F4A261",
      "tint": "rgba(231, 89, 28, 0.06)",
      "subtle": "#FBD6B9",
      "border": "rgba(231, 89, 28, 0.25)"
    },
    "link": {
      "default": "#1F4FB0",
      "hover": "#143D9A",
      "icon": "#E7591C",
      "meta": "#5B6370"
    },
    "focus": "#1F4FB0",
    "nav": {
      "text": "#14171C",
      "active": "#E7591C"
    },
    "button": {
      "primary": {
        "background": "#E7591C",
        "hover": "#C04E0F",
        "text": "#FFFFFF"
      },
      "secondary": {
        "background": "#FBD6B9",
        "hover": "#F7C29A",
        "border": "#FBD6B9",
        "border-hover": "#C04E0F",
        "text": "#14171C"
      }
    },
    "card": {
      "background": "#FFFFFF",
      "text": "#14171C",
      "border": "#E3E6EB",
      "border-hover": "rgba(231, 89, 28, 0.25)",
      "shadow": "#3D434B",
      "peche": {
        "background": "#FBD6B9",
        "text": "#14171C"
      },
      "orange": {
        "background": "#C04E0F",
        "text": "#FFFFFF"
      },
      "indigo": {
        "background": "#474090",
        "text": "#FFFFFF"
      },
      "bordeaux": {
        "background": "#6B3A3F",
        "text": "#FFFFFF"
      },
      "petrole": {
        "background": "#00455E",
        "text": "#FFFFFF"
      }
    },
    "success": {
      "default": "#16A34A",
      "text": "#2E7D62",
      "subtle": "#E7F3EE"
    },
    "warning": {
      "default": "#CA8A04",
      "text": "#7A4B00",
      "subtle": "#FDEBC8"
    },
    "danger": {
      "default": "#DC2626",
      "text": "#C8102E",
      "subtle": "#FBE9EB"
    },
    "info": {
      "default": "#1F5FBF",
      "text": "#1F4FB0",
      "subtle": "#E8EFFA"
    },
    "overlay": {
      "backdrop": "rgba(0, 0, 0, 0.45)"
    },
    "chart": {
      "1": "#E7591C",
      "2": "#1F5FBF",
      "3": "#2E7D62",
      "4": "#C8102E",
      "5": "#B8891A",
      "6": "#5B6370"
    }
  },
  "button": {
    "height": "44px",
    "padding-x": "1.5rem",
    "padding-y": "0.25rem",
    "gap": "0.5rem",
    "spacing": "0.5rem",
    "icon": "28px"
  },
  "hint": {
    "padding-x": "1rem",
    "padding-y": "0.5rem",
    "border-width": "4px",
    "spacing": "1rem"
  },
  "card": {
    "padding": "1.5rem",
    "gap": "1rem",
    "offset": "0",
    "lift": "2px"
  },
  "link": {
    "icon-size": "1em",
    "icon-gap": "0.3em",
    "meta-size": "0.8em"
  },
  "space": {
    "xs": "0.25rem",
    "sm": "0.5rem",
    "md": "1rem",
    "lg": "1.5rem",
    "xl": "2rem",
    "2xl": "3rem"
  },
  "radius": {
    "none": "0",
    "sm": "6px",
    "md": "8px",
    "lg": "10px",
    "pill": "999px",
    "button": "999px",
    "card": "0",
    "hint": "0"
  },
  "border": {
    "width": {
      "default": "1px",
      "strong": "2px",
      "accent": "4px"
    }
  },
  "shadow": {
    "modal": "0 8px 32px rgba(0, 0, 0, 0.18)",
    "tooltip": "0 6px 20px rgba(0, 0, 0, 0.28)",
    "card": "0 0 0 rgba(0, 0, 0, 0)",
    "card-hover": "0 10px 24px rgba(20, 23, 28, 0.25)",
    "popover": "0 10px 24px rgba(20, 23, 28, 0.25)"
  },
  "motion": {
    "duration": {
      "fast": "120ms",
      "normal": "200ms",
      "slow": "650ms"
    },
    "easing": {
      "standard": "cubic-bezier(0.25, 0.1, 0.25, 1)",
      "emphasized": "cubic-bezier(0.22, 1, 0.36, 1)"
    }
  },
  "size": {
    "target": "44px",
    "content-max": "54rem",
    "breakpoint-mobile": "56rem"
  },
  "font": {
    "family": {
      "body": "\"Inter\", system-ui, -apple-system, \"Segoe UI\", \"Roboto\", sans-serif",
      "heading": "\"Inter Tight\", \"Inter\", system-ui, sans-serif",
      "mono": "\"IBM Plex Mono\", ui-monospace, monospace"
    },
    "weight": {
      "regular": 400,
      "medium": 500,
      "semibold": 600,
      "bold": 700
    },
    "size": {
      "xs": "0.75rem",
      "sm": "0.875rem",
      "md": "1rem",
      "lg": "1.125rem",
      "xl": "1.4rem",
      "2xl": "1.75rem",
      "3xl": "2.25rem"
    },
    "line-height": {
      "tight": 1.2,
      "normal": 1.5,
      "relaxed": 1.6
    }
  }
};
const office = {
  "name": "Charte KSA Syndic",
  "version": "1.4.0",
  "scheme": {
    "dk1": "14171C",
    "lt1": "FFFFFF",
    "dk2": "2B313A",
    "lt2": "F5F6F8",
    "accent1": "E7591C",
    "accent2": "1F5FBF",
    "accent3": "2E7D62",
    "accent4": "C8102E",
    "accent5": "B8891A",
    "accent6": "5B6370",
    "hlink": "1F4FB0",
    "folHlink": "1F4FB0"
  },
  "colors": {
    "color.white": "FFFFFF",
    "color.black": "000000",
    "color.brand.orange": "E7591C",
    "color.brand.orange-dark": "C04E0F",
    "color.brand.orange-darker": "A3430D",
    "color.brand.orange-light": "F4A261",
    "color.brand.logo": "E7591C",
    "color.neutral.50": "F5F6F8",
    "color.neutral.100": "F2F4F7",
    "color.neutral.150": "EEF0F3",
    "color.neutral.200": "E3E6EB",
    "color.neutral.300": "D5DAE1",
    "color.neutral.400": "A9B4C1",
    "color.neutral.500": "8C95A1",
    "color.neutral.600": "5B6370",
    "color.neutral.700": "3D434B",
    "color.neutral.800": "2B313A",
    "color.neutral.900": "14171C",
    "color.blue.100": "E8EFFA",
    "color.blue.600": "1F5FBF",
    "color.blue.700": "1F4FB0",
    "color.blue.800": "143D9A",
    "color.green.100": "E7F3EE",
    "color.green.600": "16A34A",
    "color.green.700": "2E7D62",
    "color.yellow.100": "FDEBC8",
    "color.yellow.600": "CA8A04",
    "color.yellow.700": "B8891A",
    "color.yellow.900": "7A4B00",
    "color.red.100": "FBE9EB",
    "color.red.600": "DC2626",
    "color.red.700": "C8102E",
    "color.cfdt.noir": "555554",
    "color.cfdt.peche": "FBD6B9",
    "color.cfdt.peche-fonce": "F7C29A",
    "color.cfdt.ambre": "F6A924",
    "color.cfdt.rose": "F2AAC8",
    "color.cfdt.lilas": "BB9AC4",
    "color.cfdt.bordeaux": "6B3A3F",
    "color.cfdt.brume": "DFE7EC",
    "color.cfdt.lagon": "89CCCF",
    "color.cfdt.bleu": "6A85BE",
    "color.cfdt.indigo": "474090",
    "color.cfdt.petrole": "00455E",
    "color.cfdt.greige": "D4CBC7",
    "color.cfdt.anis": "E4E039",
    "color.cfdt.vert": "AAC955",
    "color.cfdt.olive": "ADA34B",
    "color.cfdt.kaki": "59562F",
    "color.alpha.orange-6": "FEF5F2",
    "color.alpha.orange-25": "F9D5C6",
    "color.alpha.black-45": "8C8C8C",
    "color.alpha.white-8": "FFFFFF",
    "color.text.default": "14171C",
    "color.text.muted": "5B6370",
    "color.text.subtle": "8C95A1",
    "color.text.inverse": "FFFFFF",
    "color.text.on-primary": "FFFFFF",
    "color.background.default": "FFFFFF",
    "color.background.subtle": "F5F6F8",
    "color.background.muted": "F2F4F7",
    "color.background.inverse": "14171C",
    "color.border.default": "E3E6EB",
    "color.border.subtle": "EEF0F3",
    "color.border.strong": "D5DAE1",
    "color.border.inverse": "FFFFFF",
    "color.primary.default": "E7591C",
    "color.primary.strong": "C04E0F",
    "color.primary.soft": "F4A261",
    "color.primary.tint": "FEF5F2",
    "color.primary.subtle": "FBD6B9",
    "color.primary.border": "F9D5C6",
    "color.link.default": "1F4FB0",
    "color.link.hover": "143D9A",
    "color.link.icon": "E7591C",
    "color.link.meta": "5B6370",
    "color.focus": "1F4FB0",
    "color.nav.text": "14171C",
    "color.nav.active": "E7591C",
    "color.button.primary.background": "E7591C",
    "color.button.primary.hover": "C04E0F",
    "color.button.primary.text": "FFFFFF",
    "color.button.secondary.background": "FBD6B9",
    "color.button.secondary.hover": "F7C29A",
    "color.button.secondary.border": "FBD6B9",
    "color.button.secondary.border-hover": "C04E0F",
    "color.button.secondary.text": "14171C",
    "color.card.background": "FFFFFF",
    "color.card.text": "14171C",
    "color.card.border": "E3E6EB",
    "color.card.border-hover": "F9D5C6",
    "color.card.shadow": "3D434B",
    "color.card.peche.background": "FBD6B9",
    "color.card.peche.text": "14171C",
    "color.card.orange.background": "C04E0F",
    "color.card.orange.text": "FFFFFF",
    "color.card.indigo.background": "474090",
    "color.card.indigo.text": "FFFFFF",
    "color.card.bordeaux.background": "6B3A3F",
    "color.card.bordeaux.text": "FFFFFF",
    "color.card.petrole.background": "00455E",
    "color.card.petrole.text": "FFFFFF",
    "color.success.default": "16A34A",
    "color.success.text": "2E7D62",
    "color.success.subtle": "E7F3EE",
    "color.warning.default": "CA8A04",
    "color.warning.text": "7A4B00",
    "color.warning.subtle": "FDEBC8",
    "color.danger.default": "DC2626",
    "color.danger.text": "C8102E",
    "color.danger.subtle": "FBE9EB",
    "color.info.default": "1F5FBF",
    "color.info.text": "1F4FB0",
    "color.info.subtle": "E8EFFA",
    "color.overlay.backdrop": "8C8C8C",
    "color.chart.1": "E7591C",
    "color.chart.2": "1F5FBF",
    "color.chart.3": "2E7D62",
    "color.chart.4": "C8102E",
    "color.chart.5": "B8891A",
    "color.chart.6": "5B6370"
  },
  "rgb": {
    "color.white": [
      255,
      255,
      255
    ],
    "color.black": [
      0,
      0,
      0
    ],
    "color.brand.orange": [
      231,
      89,
      28
    ],
    "color.brand.orange-dark": [
      192,
      78,
      15
    ],
    "color.brand.orange-darker": [
      163,
      67,
      13
    ],
    "color.brand.orange-light": [
      244,
      162,
      97
    ],
    "color.brand.logo": [
      231,
      89,
      28
    ],
    "color.neutral.50": [
      245,
      246,
      248
    ],
    "color.neutral.100": [
      242,
      244,
      247
    ],
    "color.neutral.150": [
      238,
      240,
      243
    ],
    "color.neutral.200": [
      227,
      230,
      235
    ],
    "color.neutral.300": [
      213,
      218,
      225
    ],
    "color.neutral.400": [
      169,
      180,
      193
    ],
    "color.neutral.500": [
      140,
      149,
      161
    ],
    "color.neutral.600": [
      91,
      99,
      112
    ],
    "color.neutral.700": [
      61,
      67,
      75
    ],
    "color.neutral.800": [
      43,
      49,
      58
    ],
    "color.neutral.900": [
      20,
      23,
      28
    ],
    "color.blue.100": [
      232,
      239,
      250
    ],
    "color.blue.600": [
      31,
      95,
      191
    ],
    "color.blue.700": [
      31,
      79,
      176
    ],
    "color.blue.800": [
      20,
      61,
      154
    ],
    "color.green.100": [
      231,
      243,
      238
    ],
    "color.green.600": [
      22,
      163,
      74
    ],
    "color.green.700": [
      46,
      125,
      98
    ],
    "color.yellow.100": [
      253,
      235,
      200
    ],
    "color.yellow.600": [
      202,
      138,
      4
    ],
    "color.yellow.700": [
      184,
      137,
      26
    ],
    "color.yellow.900": [
      122,
      75,
      0
    ],
    "color.red.100": [
      251,
      233,
      235
    ],
    "color.red.600": [
      220,
      38,
      38
    ],
    "color.red.700": [
      200,
      16,
      46
    ],
    "color.cfdt.noir": [
      85,
      85,
      84
    ],
    "color.cfdt.peche": [
      251,
      214,
      185
    ],
    "color.cfdt.peche-fonce": [
      247,
      194,
      154
    ],
    "color.cfdt.ambre": [
      246,
      169,
      36
    ],
    "color.cfdt.rose": [
      242,
      170,
      200
    ],
    "color.cfdt.lilas": [
      187,
      154,
      196
    ],
    "color.cfdt.bordeaux": [
      107,
      58,
      63
    ],
    "color.cfdt.brume": [
      223,
      231,
      236
    ],
    "color.cfdt.lagon": [
      137,
      204,
      207
    ],
    "color.cfdt.bleu": [
      106,
      133,
      190
    ],
    "color.cfdt.indigo": [
      71,
      64,
      144
    ],
    "color.cfdt.petrole": [
      0,
      69,
      94
    ],
    "color.cfdt.greige": [
      212,
      203,
      199
    ],
    "color.cfdt.anis": [
      228,
      224,
      57
    ],
    "color.cfdt.vert": [
      170,
      201,
      85
    ],
    "color.cfdt.olive": [
      173,
      163,
      75
    ],
    "color.cfdt.kaki": [
      89,
      86,
      47
    ],
    "color.alpha.orange-6": [
      254,
      245,
      242
    ],
    "color.alpha.orange-25": [
      249,
      213,
      198
    ],
    "color.alpha.black-45": [
      140,
      140,
      140
    ],
    "color.alpha.white-8": [
      255,
      255,
      255
    ],
    "color.text.default": [
      20,
      23,
      28
    ],
    "color.text.muted": [
      91,
      99,
      112
    ],
    "color.text.subtle": [
      140,
      149,
      161
    ],
    "color.text.inverse": [
      255,
      255,
      255
    ],
    "color.text.on-primary": [
      255,
      255,
      255
    ],
    "color.background.default": [
      255,
      255,
      255
    ],
    "color.background.subtle": [
      245,
      246,
      248
    ],
    "color.background.muted": [
      242,
      244,
      247
    ],
    "color.background.inverse": [
      20,
      23,
      28
    ],
    "color.border.default": [
      227,
      230,
      235
    ],
    "color.border.subtle": [
      238,
      240,
      243
    ],
    "color.border.strong": [
      213,
      218,
      225
    ],
    "color.border.inverse": [
      255,
      255,
      255
    ],
    "color.primary.default": [
      231,
      89,
      28
    ],
    "color.primary.strong": [
      192,
      78,
      15
    ],
    "color.primary.soft": [
      244,
      162,
      97
    ],
    "color.primary.tint": [
      254,
      245,
      242
    ],
    "color.primary.subtle": [
      251,
      214,
      185
    ],
    "color.primary.border": [
      249,
      213,
      198
    ],
    "color.link.default": [
      31,
      79,
      176
    ],
    "color.link.hover": [
      20,
      61,
      154
    ],
    "color.link.icon": [
      231,
      89,
      28
    ],
    "color.link.meta": [
      91,
      99,
      112
    ],
    "color.focus": [
      31,
      79,
      176
    ],
    "color.nav.text": [
      20,
      23,
      28
    ],
    "color.nav.active": [
      231,
      89,
      28
    ],
    "color.button.primary.background": [
      231,
      89,
      28
    ],
    "color.button.primary.hover": [
      192,
      78,
      15
    ],
    "color.button.primary.text": [
      255,
      255,
      255
    ],
    "color.button.secondary.background": [
      251,
      214,
      185
    ],
    "color.button.secondary.hover": [
      247,
      194,
      154
    ],
    "color.button.secondary.border": [
      251,
      214,
      185
    ],
    "color.button.secondary.border-hover": [
      192,
      78,
      15
    ],
    "color.button.secondary.text": [
      20,
      23,
      28
    ],
    "color.card.background": [
      255,
      255,
      255
    ],
    "color.card.text": [
      20,
      23,
      28
    ],
    "color.card.border": [
      227,
      230,
      235
    ],
    "color.card.border-hover": [
      249,
      213,
      198
    ],
    "color.card.shadow": [
      61,
      67,
      75
    ],
    "color.card.peche.background": [
      251,
      214,
      185
    ],
    "color.card.peche.text": [
      20,
      23,
      28
    ],
    "color.card.orange.background": [
      192,
      78,
      15
    ],
    "color.card.orange.text": [
      255,
      255,
      255
    ],
    "color.card.indigo.background": [
      71,
      64,
      144
    ],
    "color.card.indigo.text": [
      255,
      255,
      255
    ],
    "color.card.bordeaux.background": [
      107,
      58,
      63
    ],
    "color.card.bordeaux.text": [
      255,
      255,
      255
    ],
    "color.card.petrole.background": [
      0,
      69,
      94
    ],
    "color.card.petrole.text": [
      255,
      255,
      255
    ],
    "color.success.default": [
      22,
      163,
      74
    ],
    "color.success.text": [
      46,
      125,
      98
    ],
    "color.success.subtle": [
      231,
      243,
      238
    ],
    "color.warning.default": [
      202,
      138,
      4
    ],
    "color.warning.text": [
      122,
      75,
      0
    ],
    "color.warning.subtle": [
      253,
      235,
      200
    ],
    "color.danger.default": [
      220,
      38,
      38
    ],
    "color.danger.text": [
      200,
      16,
      46
    ],
    "color.danger.subtle": [
      251,
      233,
      235
    ],
    "color.info.default": [
      31,
      95,
      191
    ],
    "color.info.text": [
      31,
      79,
      176
    ],
    "color.info.subtle": [
      232,
      239,
      250
    ],
    "color.overlay.backdrop": [
      140,
      140,
      140
    ],
    "color.chart.1": [
      231,
      89,
      28
    ],
    "color.chart.2": [
      31,
      95,
      191
    ],
    "color.chart.3": [
      46,
      125,
      98
    ],
    "color.chart.4": [
      200,
      16,
      46
    ],
    "color.chart.5": [
      184,
      137,
      26
    ],
    "color.chart.6": [
      91,
      99,
      112
    ]
  },
  "chart": [
    "E7591C",
    "1F5FBF",
    "2E7D62",
    "C8102E",
    "B8891A",
    "5B6370"
  ],
  "fonts": {
    "heading": {
      "family": "Inter Tight",
      "office": "Arial",
      "stack": "\"Inter Tight\", \"Inter\", system-ui, sans-serif"
    },
    "body": {
      "family": "Inter",
      "office": "Arial",
      "stack": "\"Inter\", system-ui, -apple-system, \"Segoe UI\", \"Roboto\", sans-serif"
    },
    "mono": {
      "family": "IBM Plex Mono",
      "office": "Consolas",
      "stack": "\"IBM Plex Mono\", ui-monospace, monospace"
    }
  },
  "fontSizePt": {
    "xs": 9,
    "sm": 10.5,
    "md": 12,
    "lg": 13.5,
    "xl": 16.8,
    "2xl": 21,
    "3xl": 27
  }
};
const chart = Object.freeze(Object.keys(flat).filter((k) => k.startsWith('color.chart.')).map((k) => flat[k]));
/** Valeur d'un token par son chemin ('color.primary.default'). */
function get(path) {
  if (!(path in flat)) throw new Error('Token inconnu : ' + path);
  return flat[path];
}
/** 'var(--charte-…, valeur)' pour un style en ligne, Vue, React… */
function cssVar(path, withFallback = true) {
  return withFallback ? 'var(' + cssVarName(path) + ', ' + get(path) + ')' : 'var(' + cssVarName(path) + ')';
}

root.CharteSyndic = Object.freeze({ version, tokens, flat, office, chart, get, cssVar, CSS_PREFIX, cssVarName, parseColor, toRgb, toOfficeHex, luminance, contrast });
})(typeof globalThis !== 'undefined' ? globalThis : this);
