import { NeonTabBar } from "@/components/NeonTabBar";
import { ScreenBackground } from "@/components/ScreenBackground";
import { Tabs } from "expo-router";
import { HomeIcon, MailIcon, UserIcon } from "@/components/icons";
import { StyleSheet } from "react-native";

export default function RootLayout() {
	return (
		<ScreenBackground>
			<Tabs
				tabBar={(props) => <NeonTabBar {...props} />}
				screenOptions={{
					headerShown: false,
					sceneStyle: styles.scene,
				}}
			>
				<Tabs.Screen
					name='index'
					options={{
						title: "Home",
						tabBarIcon: ({ color }) => (
							<HomeIcon color={color} size={22} strokeWidth={2} />
						),
					}}
				/>
				<Tabs.Screen
					name='about'
					options={{
						title: "About",
						tabBarIcon: ({ color }) => (
							<UserIcon color={color} size={22} strokeWidth={2} />
						),
					}}
				/>
				<Tabs.Screen
					name='contact'
					options={{
						title: "Contact",
						tabBarIcon: ({ color }) => (
							<MailIcon color={color} size={22} strokeWidth={2} />
						),
					}}
				/>
			</Tabs>
		</ScreenBackground>
	);
}

const styles = StyleSheet.create({
	scene: {
		backgroundColor: "transparent",
	},
});
