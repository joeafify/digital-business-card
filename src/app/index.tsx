import { ProfileCard } from "@/components/ProfileCard";
import { Spacing } from "@/constants/theme";
import { StyleSheet, View } from "react-native";

export default function HomeScreen() {
	return (
		<View style={styles.container}>
			<ProfileCard
				name='Youssef Afify'
				role='Software Engineer'
				email='joe.afify95@gmail.com'
				profileImage={{
					uri: "https://avatars.githubusercontent.com/u/62317463?v=4",
				}}
				githubHandler='joeafify'
				socialMediaURL='https://www.linkedin.com/in/joeafify'
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		flexDirection: "row",
		paddingRight: Spacing.four,
		paddingLeft: Spacing.four,
		paddingBottom: Spacing.four * 2,
		paddingTop: Spacing.four * 2,
		backgroundColor: "#111",
	},
});
