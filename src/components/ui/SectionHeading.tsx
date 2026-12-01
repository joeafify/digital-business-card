import { Colors, Fonts } from "@/constants/theme";
import { StyleSheet, Text } from "react-native";

interface SectionHeadingProps {
	children: string;
}

export const SectionHeading = ({ children }: SectionHeadingProps) => (
	<Text style={styles.heading}>{children}</Text>
);

const styles = StyleSheet.create({
	heading: {
		fontFamily: Fonts.code,
		fontSize: 12,
		fontWeight: "500",
		letterSpacing: 2,
		color: Colors.textTertiary,
		textTransform: "uppercase",
	},
});
