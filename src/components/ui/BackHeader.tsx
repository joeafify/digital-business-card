import { ChevronLeftIcon } from "@/components/icons";
import { Colors, Fonts, TextGlow } from "@/constants/theme";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface BackHeaderProps {
	title: string;
	onBack?: () => void;
}

export const BackHeader = ({ title, onBack }: BackHeaderProps) => {
	const handleBack = () => {
		if (onBack) {
			onBack();
			return;
		}
		if (router.canGoBack()) {
			router.back();
		} else {
			router.navigate("/");
		}
	};

	return (
		<View style={styles.container}>
			<Pressable
				onPress={handleBack}
				style={styles.button}
				accessibilityRole='button'
				accessibilityLabel='Back to Home'
			>
				<ChevronLeftIcon color={Colors.accent} size={20} />
			</Pressable>
			<Text style={styles.title}>{title}</Text>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		flexDirection: "row",
		alignItems: "center",
		gap: 12,
	},
	button: {
		width: 44,
		height: 44,
		borderRadius: 14,
		borderWidth: 1,
		borderColor: Colors.borderAccentMid,
		alignItems: "center",
		justifyContent: "center",
	},
	title: {
		fontFamily: Fonts.display,
		fontSize: 24,
		fontWeight: "800",
		letterSpacing: 1,
		color: Colors.textPrimary,
		...TextGlow.accent,
	},
});
