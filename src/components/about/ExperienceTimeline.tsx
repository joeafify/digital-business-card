import { SectionHeading } from "@/components/ui/SectionHeading";
import { Colors, Fonts, Glow } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";

export type ExperienceVariant = "primary" | "secondary" | "completed";

export interface ExperienceEntry {
	title: string;
	subtitle: string;
	period: string;
	variant: ExperienceVariant;
}

interface ExperienceTimelineProps {
	entries: ExperienceEntry[];
}

const dotStyles = {
	primary: { backgroundColor: Colors.accent, boxShadow: Glow.glow },
	secondary: { backgroundColor: Colors.accent2, boxShadow: Glow.glow2Soft },
	completed: {
		backgroundColor: Colors.gridBg,
		borderWidth: 2,
		borderColor: Colors.textTertiary,
	},
} as const;

const periodColors = {
	primary: Colors.accent,
	secondary: Colors.accent2,
	completed: Colors.textTertiary,
} as const;

export const ExperienceTimeline = ({ entries }: ExperienceTimelineProps) => (
	<View style={styles.container}>
		<SectionHeading>Experience</SectionHeading>

		<View style={styles.list}>
			{entries.map((entry, index) => {
				const isLast = index === entries.length - 1;
				return (
					<View
						key={`${entry.title}-${index}`}
						style={[styles.entry, !isLast && styles.entrySpacing]}
					>
						<View style={[styles.dot, dotStyles[entry.variant]]} />
						<Text style={styles.title}>{entry.title}</Text>
						<Text style={styles.subtitle}>
							{entry.subtitle}
							{" · "}
							<Text
								style={[styles.period, { color: periodColors[entry.variant] }]}
							>
								{entry.period}
							</Text>
						</Text>
					</View>
				);
			})}
		</View>
	</View>
);

const styles = StyleSheet.create({
	container: {
		flex: 1,
		gap: 14,
	},
	list: {
		borderLeftWidth: 2,
		borderLeftColor: Colors.borderAccentSoft,
		marginLeft: 6,
		paddingLeft: 20,
	},
	entry: {
		position: "relative",
		gap: 4,
	},
	entrySpacing: {
		paddingBottom: 18,
	},
	dot: {
		position: "absolute",
		left: -27,
		top: 4,
		width: 12,
		height: 12,
		borderRadius: 6,
	},
	title: {
		fontFamily: Fonts.body,
		fontSize: 16,
		fontWeight: "600",
		color: Colors.textPrimary,
	},
	subtitle: {
		fontFamily: Fonts.body,
		fontSize: 14,
		color: Colors.textSecondary,
	},
	period: {
		fontFamily: Fonts.code,
	},
});
