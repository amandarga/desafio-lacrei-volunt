/**
 * Tema baseado no Marsha Design System (Lacrei Saúde).
 * Fonte: docs/marsha-tokens.md
 *
 * Só expõe os semantic tokens: os primitivos ficam como referência no doc
 * e não devem ser usados direto nos componentes.
 */

const colors = {
  background: {
    default: "#FFFFFF",
    subtle: "#F0F0F0",
    disabled: "#CFCFCF",
    success: "#DFF2ED",
    successHover: "#B2DFD0",
    successPressed: "#80CAB1",
    accent: "#018762",
    accentHover: "#007756",
    accentPressed: "#014C37",
    errorSubtle: "#FCE9E9",
    errorSubtleHover: "#F5BCBC",
    errorSubtlePressed: "#EE9090",
    error: "#BC1C1C",
    errorHover: "#9B1717",
    errorPressed: "#6F1111",
    warning: "#FDF4E6",
    info: "#EBF2F9",
  },
  text: {
    invert: "#FFFFFF",
    heading: "#131313",
    body: "#2D2D2D",
    accent: "#018762",
    hover: "#007756",
    pressed: "#014C37",
    disabledSubtle: "#BFBFBF",
    disabled: "#515151",
    error: "#BC1C1C",
    warning: "#B95113",
    success: "#298A46", // ⚠️ 4,36:1 — só texto grande
    info: "#28588A",
  },
  border: {
    focusOffset: "#FFFFFF",
    subtle: "#2D2D2D",
    default: "#131313",
    disabled: "#CFCFCF",
    hover: "#29A480",
    pressed: "#014C37",
    accent: "#018762",
    success: "#298A46",
    divider: "#B2DFD0",
    focusInfo: "#28588A",
    warning: "#B95113",
    error: "#BC1C1C",
    errorHover: "#9B1717",
    errorPressed: "#6F1111",
  },
  icon: {
    invert: "#FFFFFF",
    default: "#131313",
    accent: "#018762",
    hover: "#007756",
    pressed: "#014C37",
    disabledSubtle: "#BFBFBF",
    disabled: "#515151",
    success: "#298A46",
    error: "#BC1C1C",
    info: "#28588A",
    warning: "#B95113",
  },
} as const;

const fontWeights = {
  regular: 400,
  semibold: 600,
  bold: 700,
} as const;

const typography = {
  // A variável --font-nunito será criada pelo next/font no layout.tsx
  family: {
    nunito: "var(--font-nunito), system-ui, -apple-system, 'Segoe UI', sans-serif",
  },
  weights: fontWeights,
  headline: {
    xl: { fontSize: "3rem", fontWeight: fontWeights.bold, lineHeight: 1.2 }, // 48px
    lg: { fontSize: "2.5rem", fontWeight: fontWeights.bold, lineHeight: 1.2 }, // 40px
    base: { fontSize: "2rem", fontWeight: fontWeights.bold, lineHeight: 1.2 }, // 32px
    sm: { fontSize: "1.5rem", fontWeight: fontWeights.regular, lineHeight: 1.5 }, // 24px
    smHigh200: { fontSize: "1.5rem", fontWeight: fontWeights.bold, lineHeight: 1.5 }, // 24px
  },
  text: {
    xlHigh200: { fontSize: "1.125rem", fontWeight: fontWeights.bold, lineHeight: 1.5 }, // 18px
    xl: { fontSize: "1.125rem", fontWeight: fontWeights.regular, lineHeight: 1.5 }, // 18px
    base: { fontSize: "1rem", fontWeight: fontWeights.regular, lineHeight: 1.5 }, // 16px
    baseHigh200: { fontSize: "1rem", fontWeight: fontWeights.bold, lineHeight: 1.5 }, // 16px
    sm: { fontSize: "0.875rem", fontWeight: fontWeights.regular, lineHeight: 1.5 }, // 14px
    smHigh200: { fontSize: "0.875rem", fontWeight: fontWeights.semibold, lineHeight: 1.5 }, // 14px
    xs: { fontSize: "0.75rem", fontWeight: fontWeights.regular, lineHeight: 1.5 }, // 12px
    xsHigh200: { fontSize: "0.75rem", fontWeight: fontWeights.bold, lineHeight: 1.5 }, // 12px
  },
  /** Largura de leitura confortável (45–75 caracteres) */
  measure: "65ch",
} as const;

/** Escala de 8px (com 4px como meio passo). */
const spacing = {
  xxs: "4px",
  xs: "8px",
  sm: "16px",
  md: "24px",
  lg: "32px",
  xl: "40px",
  xxl: "48px",
  xxxl: "64px",
} as const;

/** Mobile-first: usar sempre com min-width. */
const breakpoints = {
  md: "600px", // tablet
  lg: "1024px", // desktop (container 840px)
  xl: "1200px", // desktop largo (container 1116px)
} as const;

const media = {
  md: `@media (min-width: ${breakpoints.md})`,
  lg: `@media (min-width: ${breakpoints.lg})`,
  xl: `@media (min-width: ${breakpoints.xl})`,
} as const;

const container = {
  padding: spacing.md, // margin do grid: 24px
  maxWidth: {
    lg: "840px",
    xl: "1116px",
  },
} as const;

export const theme = {
  colors,
  typography,
  spacing,
  breakpoints,
  media,
  container,
} as const;

export type AppTheme = typeof theme;
