import { Fonts, Spacing } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
	card: {
		alignItems: "center",
		borderRadius: Spacing.three,
		gap: Spacing.five,
		borderWidth: 3,
		borderColor: "#00FF00",
		padding: Spacing.five * 1.5,
		boxShadow: "-2px -2px 20px 10px green",
	},
	profileImage: {
		width: 100,
		height: 100,
		borderRadius: 50,
		borderColor: "#00FF00",
		borderWidth: 2,
	},
	textContainer: {
		alignItems: "center",
	},
	name: {
		fontSize: 32,
		fontWeight: "bold",
		color: "#00FF00",
		fontFamily: Fonts.sans,
	},
	role: {
		fontSize: 16,
		color: "#00ee00",
		fontFamily: Fonts.mono,
	},
	contactInfo: {
		marginTop: Spacing.two,
		flexDirection: "row",
		gap: Spacing.five,
	},
	contactText: {
		fontSize: 14,
	},
});
