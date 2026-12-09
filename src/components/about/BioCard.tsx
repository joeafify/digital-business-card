import { Colors, Fonts, Glow, Radii } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";

interface BioCardProps {
	bio: string;
}

export const BioCard = ({ bio }: BioCardProps) => (
	<View style={styles.card}>
		<Text style={styles.codeLine}>{"const bio = {"}</Text>
		<Text style={styles.body}>{bio}</Text>
		<Text style={styles.codeLine}>{"};"}</Text>
	</View>
);

const styles = StyleSheet.create({
	card: {
		padding: 20,
		borderRadius: Radii.card,
		borderWidth: 1,
		borderColor: Colors.accent,
		backgroundColor: Colors.surfaceStrong,
		boxShadow: Glow.glowSoft,
		gap: 10,
	},
	codeLine: {
		fontFamily: Fonts.code,
		fontSize: 13,
		color: Colors.accent2,
	},
	body: {
		marginLeft: 14,
		fontFamily: Fonts.mono,
		fontSize: 15,
		lineHeight: 23,
		color: Colors.textMuted,
	},
});
