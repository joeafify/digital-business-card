import { Colors, Fonts } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";

export default function ContactScreen() {
	return (
		<View style={styles.container}>
			<Text style={styles.placeholder}>Contact</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
	},
	placeholder: {
		color: Colors.textPrimary,
		fontFamily: Fonts.body,
		fontSize: 24,
	},
});
