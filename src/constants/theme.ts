import "@/global.css";

import { Platform } from "react-native";

const systemFonts = Platform.select({
	ios: {
		/** iOS `UIFontDescriptorSystemDesignDefault` */
		sans: "system-ui",
		/** iOS `UIFontDescriptorSystemDesignSerif` */
		serif: "ui-serif",
		/** iOS `UIFontDescriptorSystemDesignRounded` */
		rounded: "ui-rounded",
		/** iOS `UIFontDescriptorSystemDesignMonospaced` */
		mono: "ui-monospace",
	},
	default: {
		sans: "normal",
		serif: "serif",
		rounded: "normal",
		mono: "monospace",
	},
	web: {
		sans: "var(--font-display)",
		serif: "var(--font-serif)",
		rounded: "var(--font-rounded)",
		mono: "var(--font-mono)",
	},
});

export const Fonts = {
	...systemFonts,
	display: "Orbitron_800ExtraBold",
	displaySemi: "Orbitron_600SemiBold",
	body: "SpaceGrotesk_500Medium",
	bodyRegular: "SpaceGrotesk_400Regular",
	bodySemi: "SpaceGrotesk_600SemiBold",
	code: "JetBrainsMono_400Regular",
	codeMedium: "JetBrainsMono_500Medium",
} as const;

export const Spacing = {
	half: 2,
	one: 4,
	two: 8,
	three: 16,
	four: 24,
	five: 32,
	six: 64,
} as const;

export const Colors = {
	bg: "#05050A",
	gridBg: "#07070D",
	avatarInnerBg: "#121222",
	inputBg: "#0B0B16",

	surface: "rgba(16,16,30,0.85)",
	surfaceStrong: "rgba(16,16,30,0.88)",
	surfaceStronger: "rgba(16,16,30,0.9)",
	tabBar: "rgba(12,12,22,0.95)",

	textPrimary: "#FFFFFF",
	textBody: "#E8ECF5",
	textMuted: "#D4DAE6",
	textSecondary: "#B4BCCE",
	textTertiary: "#9AA3B8",
	textPlaceholder: "#7D869C",

	accent: "#22F0FF",
	accent2: "#FF3EC8",

	accentTintSoft: "rgba(34,240,255,0.06)",
	accentTint: "rgba(34,240,255,0.1)",
	accent2Tint: "rgba(255,62,200,0.1)",

	borderAccentFaint: "rgba(34,240,255,0.25)",
	borderAccentSoft: "rgba(34,240,255,0.35)",
	borderAccentMid: "rgba(34,240,255,0.4)",
	borderAccent2: "rgba(255,62,200,0.45)",
	borderAccent2Strong: "rgba(255,62,200,0.6)",
	borderMuted: "rgba(232,236,245,0.2)",
	borderMutedStrong: "rgba(232,236,245,0.35)",

	gridLine: "rgba(34,240,255,0.05)",
} as const;

export const AccentOptions = {
	primary: ["#22F0FF", "#39FF88", "#FFE14D", "#B14DFF"],
	secondary: ["#FF3EC8", "#FF6B2B", "#22F0FF", "#7C5CFF"],
} as const;

export const Radii = {
	device: 40,
	card: 22,
	cardLg: 24,
	button: 16,
	buttonSm: 14,
	tile: 14,
	tileSm: 10,
	pill: 999,
} as const;

export const Glow = {
	glow: `0 0 8px ${Colors.accent}, 0 0 26px ${Colors.accent}88`,
	glowSoft: `0 0 12px ${Colors.accent}55`,
	glow2: `0 0 8px ${Colors.accent2}, 0 0 22px ${Colors.accent2}88`,
	glow2Soft: `0 0 18px ${Colors.accent2}44`,
	focus: `0 0 0 1px ${Colors.accent}, 0 0 16px rgba(34,240,255,0.45)`,
} as const;

export const TextGlow = {
	accent: {
		textShadowColor: Colors.accent,
		textShadowOffset: { width: 0, height: 0 },
		textShadowRadius: 18,
	},
	accent2: {
		textShadowColor: Colors.accent2,
		textShadowOffset: { width: 0, height: 0 },
		textShadowRadius: 18,
	},
} as const;
