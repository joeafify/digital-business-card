import { Colors, Radii } from "@/constants/theme";
import { Link, type Href } from "expo-router";
import type { ReactNode } from "react";
import {
	Pressable,
	StyleSheet,
	View,
	type ColorValue,
	type ViewStyle,
} from "react-native";

interface IconTileProps {
	children: ReactNode;
	size?: number;
	radius?: number;
	backgroundColor?: ColorValue;
	borderColor?: ColorValue;
	borderWidth?: number;
	boxShadow?: string;
	onPress?: () => void;
	href?: Href;
	accessibilityLabel?: string;
	style?: ViewStyle;
}

export const IconTile = ({
	children,
	size = 56,
	radius = Radii.button,
	backgroundColor = Colors.surface,
	borderColor = Colors.borderAccentSoft,
	borderWidth = 1,
	boxShadow,
	onPress,
	href,
	accessibilityLabel,
	style,
}: IconTileProps) => {
	const base: ViewStyle = {
		width: size,
		height: size,
		borderRadius: radius,
		backgroundColor,
		borderWidth,
		borderColor,
		alignItems: "center",
		justifyContent: "center",
		boxShadow,
	};
	const tileStyle = StyleSheet.flatten([base, style]) as ViewStyle;

	if (href) {
		return (
			<Link href={href} asChild>
				<Pressable
					style={tileStyle}
					accessibilityRole='link'
					accessibilityLabel={accessibilityLabel}
				>
					{children}
				</Pressable>
			</Link>
		);
	}

	if (onPress) {
		return (
			<Pressable
				onPress={onPress}
				style={tileStyle}
				accessibilityRole='button'
				accessibilityLabel={accessibilityLabel}
			>
				{children}
			</Pressable>
		);
	}

	return (
		<View style={tileStyle} accessibilityLabel={accessibilityLabel}>
			{children}
		</View>
	);
};
