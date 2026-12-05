# Écarts entre les apps et la charte

Généré par `npm run build` (version 1.2.0). Pour chaque couche de compatibilité, la valeur que l'app
utilisait avant et celle que la charte lui donne. « nouvelle » : variable utilisée par l'app mais jamais définie.

## Simulateur CCNM (Classification_simulateur)

Fichier : `dist/css/compat/simulateur.css`. 14 valeur(s) modifiée(s) sur 43.

| Variable | Token | Avant | Charte | |
|---|---|---|---|---|
| `--color-primary` | `color.primary.default` | `#e15c12` | `#E15C12` | identique |
| `--color-primary-dark` | `color.primary.strong` | `#c04e0f` | `#C04E0F` | identique |
| `--color-primary-light` | `color.primary.soft` | `#f4a261` | `#F4A261` | identique |
| `--color-primary-bg` | `color.primary.tint` | `rgba(225, 92, 18, 0.06)` | `rgba(225, 92, 18, 0.06)` | identique |
| `--color-primary-border` | `color.primary.border` | `rgba(225, 92, 18, 0.25)` | `rgba(225, 92, 18, 0.25)` | identique |
| `--color-link` | `color.primary.default` | `#e15c12` | `#E15C12` | identique |
| `--color-hyperlink` | `color.link.default` | `#1a0dab` | `#1F4FB0` | modifiée |
| `--color-hyperlink-hover` | `color.link.hover` | `#143d9a` | `#143D9A` | identique |
| `--body-background` | `color.background.default` | `#ffffff` | `#FFFFFF` | identique |
| `--body-font-color` | `color.text.default` | `#1a1a1a` | `#14171C` | modifiée |
| `--text-secondary` | `color.text.muted` |  | `#5B6370` | nouvelle |
| `--border-color` | `color.border.default` |  | `#E3E6EB` | nouvelle |
| `--border-subtle` | `color.border.subtle` |  | `#EEF0F3` | nouvelle |
| `--gray-50` | `color.neutral.50` | `#f9fafb` | `#F5F6F8` | modifiée |
| `--gray-100` | `color.neutral.100` | `#f5f5f5` | `#F2F4F7` | modifiée |
| `--gray-200` | `color.neutral.200` | `#e5e5e5` | `#E3E6EB` | modifiée |
| `--gray-300` | `color.neutral.300` | `#d4d4d4` | `#D5DAE1` | modifiée |
| `--gray-400` | `color.neutral.400` | `#a3a3a3` | `#A9B4C1` | modifiée |
| `--gray-500` | `color.neutral.500` | `#737373` | `#8C95A1` | modifiée |
| `--gray-600` | `color.neutral.600` | `#525252` | `#5B6370` | modifiée |
| `--gray-700` | `color.neutral.700` | `#374151` | `#3D434B` | modifiée |
| `--gray-800` | `color.neutral.800` |  | `#2B313A` | nouvelle |
| `--color-success` | `color.success.default` | `#16a34a` | `#16A34A` | identique |
| `--color-success-text` | `color.success.text` |  | `#2E7D62` | nouvelle |
| `--color-warning` | `color.warning.default` | `#ca8a04` | `#CA8A04` | identique |
| `--color-danger` | `color.danger.default` | `#dc2626` | `#DC2626` | identique |
| `--color-error` | `color.danger.default` |  | `#DC2626` | nouvelle |
| `--color-info` | `color.primary.default` | `#e15c12` | `#E15C12` | identique |
| `--border-radius` | `radius.sm` | `0px` | `6px` | modifiée |
| `--radius-md` | `radius.md` | `8px` | `8px` | identique |
| `--modal-radius` | `radius.md` | `8px` | `8px` | identique |
| `--modal-border-width` | `border.width.default` | `1px` | `1px` | identique |
| `--modal-border-color` | `color.border.strong` | `#d4d4d4` | `#D5DAE1` | modifiée |
| `--modal-padding` | `space.lg` | `1.5rem` | `1.5rem` | identique |
| `--modal-shadow` | `shadow.modal` | `0 8px 32px rgba(0, 0, 0, 0.18)` | `0 8px 32px rgba(0, 0, 0, 0.18)` | identique |
| `--modal-backdrop-bg` | `color.overlay.backdrop` | `rgba(0, 0, 0, 0.45)` | `rgba(0, 0, 0, 0.45)` | identique |
| `--color-bg-tooltip` | `color.background.inverse` | `#2d2418` | `#14171C` | modifiée |
| `--tooltip-bg` | `color.background.inverse` | `#2d2418` | `#14171C` | modifiée |
| `--tooltip-text` | `color.text.inverse` | `#ffffff` | `#FFFFFF` | identique |
| `--tooltip-border` | `color.border.inverse` | `rgba(255, 255, 255, 0.08)` | `rgba(255, 255, 255, 0.08)` | identique |
| `--tooltip-shadow` | `shadow.tooltip` | `0 6px 20px rgba(0, 0, 0, 0.28)` | `0 6px 20px rgba(0, 0, 0, 0.28)` | identique |
| `--transition-fast` | `{motion.duration.fast} {motion.easing.standard}` | `0.12s ease` | `120ms cubic-bezier(0.25, 0.1, 0.25, 1)` | identique |
| `--transition-normal` | `{motion.duration.normal} {motion.easing.standard}` | `0.2s ease` | `200ms cubic-bezier(0.25, 0.1, 0.25, 1)` | identique |

## Site cfdt-kuhn (thème hugo-book, mode clair)

Fichier : `dist/css/compat/hugo-book.css`. 25 valeur(s) modifiée(s) sur 26.

| Variable | Token | Avant | Charte | |
|---|---|---|---|---|
| `--body-background` | `color.background.default` | `white` | `#FFFFFF` | identique |
| `--body-font-color` | `color.text.default` | `black` | `#14171C` | modifiée |
| `--color-link` | `color.link.default` | `#0055bb` | `#1F4FB0` | modifiée |
| `--color-visited-link` | `color.link.default` | `#5500bb` | `#1F4FB0` | modifiée |
| `--gray-100` | `color.neutral.100` | `#f8f9fa` | `#F2F4F7` | modifiée |
| `--gray-200` | `color.neutral.200` | `#e9ecef` | `#E3E6EB` | modifiée |
| `--gray-500` | `color.neutral.500` | `#adb5bd` | `#8C95A1` | modifiée |
| `--color-accent-default` | `color.neutral.600` | `#64748b` | `#5B6370` | modifiée |
| `--color-accent-default-tint` | `color.background.subtle` | `rgba(100, 116, 139, 0.1)` | `#F5F6F8` | modifiée |
| `--color-accent-note` | `color.info.default` | `#4486dd` | `#1F5FBF` | modifiée |
| `--color-accent-note-tint` | `color.info.subtle` | `rgba(68, 134, 221, 0.1)` | `#E8EFFA` | modifiée |
| `--color-accent-info` | `color.info.default` | `#4486dd` | `#1F5FBF` | modifiée |
| `--color-accent-info-tint` | `color.info.subtle` | `rgba(68, 134, 221, 0.1)` | `#E8EFFA` | modifiée |
| `--color-accent-tip` | `color.success.default` | `#3bad3b` | `#16A34A` | modifiée |
| `--color-accent-tip-tint` | `color.success.subtle` | `rgba(59, 173, 59, 0.1)` | `#E7F3EE` | modifiée |
| `--color-accent-success` | `color.success.default` | `#3bad3b` | `#16A34A` | modifiée |
| `--color-accent-success-tint` | `color.success.subtle` | `rgba(59, 173, 59, 0.1)` | `#E7F3EE` | modifiée |
| `--color-accent-important` | `color.primary.default` | `#8144dd` | `#E15C12` | modifiée |
| `--color-accent-important-tint` | `color.primary.tint` | `rgba(129, 68, 221, 0.1)` | `rgba(225, 92, 18, 0.06)` | modifiée |
| `--color-accent-warning` | `color.warning.default` | `#f59e42` | `#CA8A04` | modifiée |
| `--color-accent-warning-tint` | `color.warning.subtle` | `rgba(245, 158, 66, 0.1)` | `#FDEBC8` | modifiée |
| `--color-accent-caution` | `color.danger.default` | `#d84747` | `#DC2626` | modifiée |
| `--color-accent-caution-tint` | `color.danger.subtle` | `rgba(216, 71, 71, 0.1)` | `#FBE9EB` | modifiée |
| `--color-accent-danger` | `color.danger.default` | `#d84747` | `#DC2626` | modifiée |
| `--color-accent-danger-tint` | `color.danger.subtle` | `rgba(216, 71, 71, 0.1)` | `#FBE9EB` | modifiée |
| `--border-radius` | `radius.md` | `0.25rem` | `8px` | modifiée |

## Pages interactives du site (static/interactifs/_commun/base.css)

Fichier : `dist/css/compat/interactifs.css`. 0 valeur(s) modifiée(s) sur 19.

| Variable | Token | Avant | Charte | |
|---|---|---|---|---|
| `--encre` | `color.neutral.900` | `#14171C` | `#14171C` | identique |
| `--encre-2` | `color.neutral.800` | `#2B313A` | `#2B313A` | identique |
| `--gris` | `color.neutral.600` | `#5B6370` | `#5B6370` | identique |
| `--gris-clair` | `color.neutral.500` | `#8C95A1` | `#8C95A1` | identique |
| `--trait` | `color.neutral.200` | `#E3E6EB` | `#E3E6EB` | identique |
| `--trait-2` | `color.neutral.150` | `#EEF0F3` | `#EEF0F3` | identique |
| `--fond` | `color.white` | `#FFFFFF` | `#FFFFFF` | identique |
| `--fond-2` | `color.neutral.50` | `#F5F6F8` | `#F5F6F8` | identique |
| `--fond-3` | `color.neutral.100` | `#F2F4F7` | `#F2F4F7` | identique |
| `--rouge` | `color.red.700` | `#C8102E` | `#C8102E` | identique |
| `--bleu` | `color.blue.600` | `#1F5FBF` | `#1F5FBF` | identique |
| `--lien` | `color.link.default` | `#1F4FB0` | `#1F4FB0` | identique |
| `--estimation-fond` | `color.warning.subtle` | `#FDEBC8` | `#FDEBC8` | identique |
| `--estimation-texte` | `color.warning.text` | `#7A4B00` | `#7A4B00` | identique |
| `--police` | `font.family.body` | `"Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` | `"Inter", system-ui, -apple-system, "Segoe UI", "Roboto", sans-serif` | identique |
| `--police-titre` | `font.family.heading` | `"Inter Tight", "Inter", system-ui, sans-serif` | `"Inter Tight", "Inter", system-ui, sans-serif` | identique |
| `--police-mono` | `font.family.mono` | `"IBM Plex Mono", ui-monospace, monospace` | `"IBM Plex Mono", ui-monospace, monospace` | identique |
| `--rayon` | `radius.lg` | `10px` | `10px` | identique |
| `--cible` | `size.target` | `44px` | `44px` | identique |
