import type { CSSProperties } from "react";

export type OndaMode = "light" | "dark";

export type OndaTheme = ReturnType<typeof createOndaTheme>;

/** Naranja del botón Enviar (neumórfico): mismo tono que el logo Onda / A Mano (#FF4500). Override con NEXT_PUBLIC_ONDA_ORANGE. */
const DEFAULT_ORANGE = "#FF4500";
function getSendOrange(): string {
  if (typeof process === "undefined") return DEFAULT_ORANGE;
  const v = process.env.NEXT_PUBLIC_ONDA_ORANGE;
  return (v && /^#[0-9A-Fa-f]{6}$/.test(v)) ? v : DEFAULT_ORANGE;
}

/** Paleta Onda Bot + colores neumórficos de referencia (amarillo, rojo, teal, púrpura, azul oscuro). */
function getOndaPalette() {
  return {
    orange: getSendOrange(),
    black: "#000000",
    white: "#FFFFFF",
    gray: "#646464",
    lightGray: "#A7A7A7",
    darkGray: "#333333",
    gradientStart: "#000000",
    gradientMid: "#FC3D01",
    gradientBright: "#FF8001",
    gradientLight: "#F08C5A",
  } as const;
}

/** Colores un poco más oscuros: verde/teal más oscuro, resto más saturado y profundo. */
export const NEU_COLORS = {
  yellow: "#D4B82A",
  red: "#C93C30",
  teal: "#1A8F72",
  purple: "#6B3D7A",
  darkBlue: "#152A45",
} as const;

/** Glass reconstruction: warm neutral, translucent surfaces, low-relief shadows.
 * Keep the existing token names for compatibility with every chat component. */
const NEU_LIGHT = {
  bg: "#f4efe9",
  surface: "rgba(255,255,255,0.86)",
  shadowDark: "rgba(36,49,72,0.12)",
  shadowLight: "rgba(255,255,255,0.85)",
  insetDark: "rgba(36,49,72,0.06)",
  insetLight: "rgba(255,255,255,0.65)",
  border: "rgba(83,107,143,0.24)",
  borderSoft: "rgba(83,107,143,0.16)",
} as const;

const NEU_DARK = {
  bg: "#182335",
  surface: "rgba(31,45,67,0.92)",
  shadowDark: "rgba(0,0,0,0.24)",
  shadowLight: "rgba(255,255,255,0.10)",
  insetDark: "rgba(0,0,0,0.12)",
  insetLight: "rgba(255,255,255,0.06)",
  border: "rgba(190,211,245,0.24)",
  borderSoft: "rgba(190,211,245,0.16)",
} as const;

export type OndaThemeOptions = { useFallback?: boolean };

export function createOndaTheme(mode: OndaMode, options?: OndaThemeOptions) {
  const isDark = mode === "dark";
  const neu = isDark ? NEU_DARK : NEU_LIGHT;
  const palette = getOndaPalette();

  const c = {
    bg0: neu.bg,
    bg1: neu.surface,
    surface: neu.surface,
    surface2: neu.surface,
    border: neu.border,
    borderSoft: neu.borderSoft,
    ink: isDark ? "#f0f5ff" : "#26364a",
    muted: isDark ? "#a0a0a0" : palette.gray,
    muted2: isDark ? "#b6c3dd" : "#58687b",
    brand: palette.orange,
    naranja: palette.orange,
    orange: palette.orange,
    black: palette.black,
    white: palette.white,
    gray: palette.gray,
    lightGray: palette.lightGray,
    darkGray: palette.darkGray,
    ring: "rgba(201, 60, 48, 0.5)",
    focus: "rgba(201, 60, 48, 0.35)",
    danger: "#ea3546",
    warnBg: "rgba(234, 53, 70, 0.1)",
    warnBorder: "rgba(234, 53, 70, 0.3)",
    warnText: "#c41e3a",
  } as const;

  const neuRaised = `0 3px 12px ${neu.shadowDark}, inset 0 1px 0 ${neu.shadowLight}`;
  const neuRaisedStrong = `0 6px 18px ${neu.shadowDark}, inset 0 1px 0 ${neu.shadowLight}`;
  const neuRaisedExtra = `0 16px 48px ${neu.shadowDark}, inset 0 1px 0 ${neu.shadowLight}`;
  const neuInset = `inset 0 2px 7px ${neu.insetDark}`;
  const neuInsetSoft = `inset 0 1px 4px ${neu.insetDark}`;

  const hexToRgba = (hex: string, a: number) => {
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${a})`;
  };
  /** Botones Onda: triple sombra = relieve + highlight interior (convexo neumórfico). */
  const neuRaisedColored = (hex: string) =>
    `0 5px 14px ${hexToRgba(hex, 0.22)}, inset 0 1px 0 rgba(255,255,255,0.35)`;
  const neuRaisedColoredHover = (hex: string) =>
    `0 7px 18px ${hexToRgba(hex, 0.28)}, inset 0 1px 0 rgba(255,255,255,0.4)`;
  /** Sólido 100%: solo sombra exterior (sin inset), color plano neumórfico. */
  const neuRaisedColoredSolid = (hex: string) =>
    `0 5px 14px ${hexToRgba(hex, 0.22)}`;
  const neuRaisedColoredSolidHover = (hex: string) =>
    `0 7px 18px ${hexToRgba(hex, 0.28)}`;
  /** Estado pulsado (botón Onda): hundido. */
  const neuPressedColored = (hex: string) =>
    `inset 0 2px 6px ${hexToRgba(hex, 0.28)}`;

  /** Extruido neumórfico: luz arriba-izquierda, sombra abajo-derecha (píldoras de intuición). */
  const extruded = neuRaised;
  const extrudedHover = neuRaisedStrong;

  const shadow = {
    s1: neuRaisedStrong,
    s2: neuRaised,
    s3: neuRaised,
    glassInset: neuInsetSoft,
    glassInsetStrong: neuInset,
    spectralEdge: "none",
    elevation: neuRaised,
    neuRaised,
    neuRaisedStrong,
    neuRaisedExtra,
    neuInset,
    neuInsetSoft,
    /** Píldoras de intuición: elementos extruidos del fondo (luz arriba-izquierda, sombra abajo-derecha). */
    extruded,
    extrudedHover,
    neuRaisedColored,
    neuRaisedColoredHover,
    neuRaisedColoredSolid,
    neuRaisedColoredSolidHover,
    neuPressedColored,
  } as const;

  const r = { lg: 24, md: 18, sm: 14, pill: 999 } as const;

  const font = {
    /** Cuerpo y UI: Avenir (pila en app/layout.tsx → --font-onda). */
    ui: `var(--font-onda), ui-sans-serif, system-ui, sans-serif`,
    /** Títulos y botones: misma familia (marca unificada). */
    heading: `var(--font-onda), ui-sans-serif, system-ui, sans-serif`,
    mono: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`,
  } as const;

  const pageBg = isDark
    ? "radial-gradient(ellipse at 15% 0%, #2d4660, transparent 60%), #182335"
    : "radial-gradient(ellipse at 12% 8%, rgba(255,172,98,.24), transparent 47%), radial-gradient(ellipse at 90% 20%, rgba(89,185,171,.17), transparent 52%), radial-gradient(ellipse at 78% 96%, rgba(139,123,214,.14), transparent 55%), #f4efe9";

  const grad = {
    pageBg,
    header: neu.surface,
    userBubble: NEU_COLORS.red,
    activeTab: neu.surface,
    badge: palette.orange,
    card: neu.surface,
    cardBorder: neu.border,
  } as const;

  const glass = {
    bg: neu.surface,
    border: neu.border,
    borderSoft: neu.borderSoft,
    plate: neu.surface,
  } as const;

  const blur = options?.useFallback ? "none" : "blur(16px)";
  const glassBlur = { backdropFilter: blur, WebkitBackdropFilter: blur };
  const fx = {
    /** Panel/card elevado (neumorphism). */
    glass: {
      background: neu.surface,
      ...glassBlur,
      border: `1px solid ${neu.border}`,
      boxShadow: neuRaised,
    } satisfies CSSProperties,
    glassSoft: {
      background: neu.surface,
      ...glassBlur,
      border: `1px solid ${neu.borderSoft}`,
      boxShadow: neuRaised,
    } satisfies CSSProperties,
    /** Botón/card elevado más marcado. */
    crystal: {
      background: neu.surface,
      ...glassBlur,
      border: `1px solid ${neu.border}`,
      boxShadow: neuRaisedStrong,
    } satisfies CSSProperties,
    /** Input/campo hundido. */
    plate: {
      background: neu.surface,
      ...glassBlur,
      border: `1px solid ${neu.border}`,
      boxShadow: neuInsetSoft,
    } satisfies CSSProperties,
    /** Hundido (pressed state). */
    pressed: {
      background: neu.surface,
      ...glassBlur,
      border: `1px solid ${neu.border}`,
      boxShadow: neuInset,
    } satisfies CSSProperties,
  } as const;

  return {
    mode,
    isDark,
    c,
    shadow,
    r,
    font,
    grad,
    fx,
    palette,
    neuColors: NEU_COLORS,
    glass,
    blur,
    useFallback: options?.useFallback ?? false,
    neu,
  } as const;
}
