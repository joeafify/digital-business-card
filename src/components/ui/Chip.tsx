import { Colors, Fonts, Glow, Radii } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";

export type ChipVariant = "primary" | "secondary" | "muted";

interface ChipProps {
	children: string;
	variant?: ChipVariant;
}

const variantStyles = {
	primary: {
		container: { borderColor: Colors.accent, boxShadow: Glow.glowSoft },
		text: { color: Colors.accent },
	},
	secondary: {
		container: { borderColor: Colors.accent2, boxShadow: Glow.glow2Soft },
		text: { color: Colors.accent2 },
	},
	muted: {
		container: { borderColor: Colors.borderMutedStrong },
		text: { color: Colors.textBody },
	},
} as const;

export const Chip = ({ children, variant = "primary" }: ChipProps) => {
	const { container, text } = variantStyles[variant];
	return (
		<View style={[styles.base, container]}>
			<Text style={[styles.text, text]}>{children}</Text>
		</View>
	);
};

const styles = StyleSheet.create({
	base: {
		paddingHorizontal: 14,
		paddingVertical: 8,
		borderRadius: Radii.pill,
		borderWidth: 1,
	},
	text: {
		fontFamily: Fonts.body,
		fontSize: 14,
		fontWeight: "500",
	},
});
