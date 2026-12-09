import { Colors, Fonts, Glow, Radii } from "@/constants/theme";
import { Link, type Href } from "expo-router";
import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, type ViewStyle } from "react-native";

type Variant = "filled" | "outlined";

interface NeonButtonProps {
	children: string;
	variant?: Variant;
	icon?: ReactNode;
	onPress?: () => void;
	href?: Href;
	accessibilityLabel?: string;
	style?: ViewStyle;
}

export const NeonButton = ({
	children,
	variant = "filled",
	icon,
	onPress,
	href,
	accessibilityLabel,
	style,
}: NeonButtonProps) => {
	const isFilled = variant === "filled";
	const containerStyle = StyleSheet.flatten([
		styles.base,
		isFilled ? styles.filled : styles.outlined,
		style,
	]);
	const labelStyle = isFilled ? styles.labelFilled : styles.labelOutlined;

	if (href) {
		return (
			<Link href={href} asChild>
				<Pressable
					style={containerStyle}
					accessibilityRole='link'
					accessibilityLabel={accessibilityLabel ?? children}
				>
					{icon}
					<Text style={labelStyle}>{children}</Text>
				</Pressable>
			</Link>
		);
	}

	return (
		<Pressable
			onPress={onPress}
			style={containerStyle}
			accessibilityRole='button'
			accessibilityLabel={accessibilityLabel ?? children}
		>
			{icon}
			<Text style={labelStyle}>{children}</Text>
		</Pressable>
	);
};

const styles = StyleSheet.create({
	base: {
		flex: 1,
		height: 52,
		borderRadius: Radii.button,
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "center",
		gap: 8,
	},
	filled: {
		backgroundColor: Colors.accent,
		boxShadow: Glow.glow,
	},
	outlined: {
		backgroundColor: "transparent",
		borderWidth: 1.5,
		borderColor: Colors.accent2,
		boxShadow: Glow.glow2Soft,
	},
	labelFilled: {
		color: Colors.bg,
		fontFamily: Fonts.bodySemi,
		fontSize: 16,
		fontWeight: "600",
	},
	labelOutlined: {
		color: Colors.textPrimary,
		fontFamily: Fonts.bodySemi,
		fontSize: 16,
		fontWeight: "600",
	},
});
