import { ChevronRightIcon } from "@/components/icons";
import { IconTile } from "@/components/ui/IconTile";
import { Colors, Fonts, Glow, Radii } from "@/constants/theme";
import { Link, type Href } from "expo-router";
import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View, type ColorValue } from "react-native";

export type ContactRowVariant = "primary" | "secondary";

interface ContactRowProps {
	icon: ReactNode;
	label: string;
	value: string;
	href?: Href;
	variant?: ContactRowVariant;
	accessibilityLabel?: string;
}

const variantStyles: Record<
	ContactRowVariant,
	{
		borderColor: ColorValue;
		tileBg: ColorValue;
		tileGlow: string;
	}
> = {
	primary: {
		borderColor: Colors.borderAccentSoft,
		tileBg: Colors.accentTint,
		tileGlow: Glow.glowSoft,
	},
	secondary: {
		borderColor: Colors.borderAccent2,
		tileBg: Colors.accent2Tint,
		tileGlow: Glow.glow2Soft,
	},
};

export const ContactRow = ({
	icon,
	label,
	value,
	href,
	variant = "primary",
	accessibilityLabel,
}: ContactRowProps) => {
	const v = variantStyles[variant];
	const rowStyle = StyleSheet.flatten([styles.row, { borderColor: v.borderColor }]);

	const content = (
		<>
			<IconTile
				size={36}
				radius={Radii.tileSm}
				backgroundColor={v.tileBg}
				borderWidth={0}
				boxShadow={v.tileGlow}
			>
				{icon}
			</IconTile>
			<View style={styles.textCol}>
				<Text style={styles.label}>{label}</Text>
				<Text style={styles.value}>{value}</Text>
			</View>
			{href && <ChevronRightIcon color={Colors.textTertiary} size={16} />}
		</>
	);

	if (href) {
		return (
			<Link href={href} asChild>
				<Pressable
					style={rowStyle}
					accessibilityRole='link'
					accessibilityLabel={accessibilityLabel ?? `${label}: ${value}`}
				>
					{content}
				</Pressable>
			</Link>
		);
	}

	return (
		<View style={rowStyle} accessibilityLabel={accessibilityLabel ?? `${label}: ${value}`}>
			{content}
		</View>
	);
};

const styles = StyleSheet.create({
	row: {
		height: 56,
		borderRadius: Radii.button,
		borderWidth: 1,
		backgroundColor: Colors.surfaceStrong,
		flexDirection: "row",
		alignItems: "center",
		gap: 14,
		paddingHorizontal: 16,
	},
	textCol: {
		flex: 1,
		gap: 2,
	},
	label: {
		fontFamily: Fonts.code,
		fontSize: 11,
		letterSpacing: 1,
		color: Colors.textTertiary,
	},
	value: {
		fontFamily: Fonts.body,
		fontSize: 15,
		color: Colors.textPrimary,
	},
});
