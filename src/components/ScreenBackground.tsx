import { Colors } from "@/constants/theme";
import { useState, type ReactNode } from "react";
import {
	StyleSheet,
	View,
	type LayoutChangeEvent,
	type ViewStyle,
} from "react-native";
import Svg, { Defs, Path, Pattern, Rect } from "react-native-svg";

interface ScreenBackgroundProps {
	children?: ReactNode;
	style?: ViewStyle;
}

export const ScreenBackground = ({ children, style }: ScreenBackgroundProps) => {
	const [size, setSize] = useState({ width: 0, height: 0 });

	const onLayout = (event: LayoutChangeEvent) => {
		const { width, height } = event.nativeEvent.layout;
		setSize({ width, height });
	};

	return (
		<View style={[styles.root, style]} onLayout={onLayout}>
			{size.width > 0 && size.height > 0 && (
				<Svg
					width={size.width}
					height={size.height}
					style={StyleSheet.absoluteFill}
					pointerEvents='none'
				>
					<Defs>
						<Pattern
							id='neon-grid'
							width={28}
							height={28}
							patternUnits='userSpaceOnUse'
						>
							<Path
								d='M 28 0 L 0 0 0 28'
								fill='none'
								stroke={Colors.gridLine}
								strokeWidth={1}
							/>
						</Pattern>
					</Defs>
					<Rect
						width={size.width}
						height={size.height}
						fill='url(#neon-grid)'
					/>
				</Svg>
			)}
			{children}
		</View>
	);
};

const styles = StyleSheet.create({
	root: {
		flex: 1,
		backgroundColor: Colors.gridBg,
	},
});
