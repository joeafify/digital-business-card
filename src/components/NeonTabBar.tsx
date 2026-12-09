import { Colors, Fonts, Radii, Spacing, TextGlow } from "@/constants/theme";
import { Tabs } from "expo-router";
import type { ComponentProps } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type NeonTabBarProps = Parameters<
	NonNullable<ComponentProps<typeof Tabs>["tabBar"]>
>[0];

export const NeonTabBar = ({
	state,
	descriptors,
	emitter,
	navigateToTab,
	insets,
}: NeonTabBarProps) => {
	return (
		<View
			style={[
				styles.container,
				{ paddingBottom: Math.max(28, insets.bottom + 8) },
			]}
		>
			<View style={styles.pill}>
				{state.routes.map((route, index) => {
					const isFocused = state.index === index;
					const { options } = descriptors[route.key];
					const label =
						typeof options.tabBarLabel === "string"
							? options.tabBarLabel
							: (options.title ?? route.name);
					const Icon = options.tabBarIcon;
					const color = isFocused ? Colors.accent : Colors.textTertiary;

					const onPress = () => {
						const event = emitter.emit({
							type: "tabPress",
							target: route.key,
							canPreventDefault: true,
						});
						if (!isFocused && !event.defaultPrevented) {
							navigateToTab(route.key);
						}
					};

					const onLongPress = () => {
						emitter.emit({ type: "tabLongPress", target: route.key });
					};

					return (
						<Pressable
							key={route.key}
							onPress={onPress}
							onLongPress={onLongPress}
							accessibilityRole='button'
							accessibilityState={isFocused ? { selected: true } : {}}
							accessibilityLabel={options.tabBarAccessibilityLabel}
							style={styles.item}
						>
							<View style={isFocused ? styles.iconGlow : undefined}>
								{Icon
									? Icon({ focused: isFocused, color, size: 22 })
									: null}
							</View>
							<Text
								style={[
									styles.label,
									{ color },
									isFocused && styles.labelActive,
									isFocused && TextGlow.accent,
								]}
							>
								{label}
							</Text>
						</Pressable>
					);
				})}
			</View>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		paddingHorizontal: 16,
		marginTop: Spacing.three,
		backgroundColor: "transparent",
	},
	pill: {
		height: 68,
		borderRadius: Radii.cardLg,
		backgroundColor: Colors.tabBar,
		borderWidth: 1,
		borderColor: Colors.borderAccentFaint,
		flexDirection: "row",
		alignItems: "center",
		overflow: "hidden",
	},
	item: {
		flex: 1,
		height: "100%",
		alignItems: "center",
		justifyContent: "center",
		gap: 4,
	},
	label: {
		fontSize: 12,
		fontFamily: Fonts.body,
		fontWeight: "500",
	},
	labelActive: {
		fontWeight: "600",
	},
	iconGlow: {
		filter: `drop-shadow(0 0 6px ${Colors.accent})`,
	},
});
