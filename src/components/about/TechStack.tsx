import { Chip, type ChipVariant } from "@/components/ui/Chip";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StyleSheet, View } from "react-native";

export interface Skill {
	label: string;
	variant?: ChipVariant;
}

interface TechStackProps {
	skills: Skill[];
}

export const TechStack = ({ skills }: TechStackProps) => (
	<View style={styles.container}>
		<SectionHeading>Tech stack</SectionHeading>
		<View style={styles.chips}>
			{skills.map((skill, index) => (
				<Chip key={`${skill.label}-${index}`} variant={skill.variant}>
					{skill.label}
				</Chip>
			))}
		</View>
	</View>
);

const styles = StyleSheet.create({
	container: {
		gap: 12,
	},
	chips: {
		flexDirection: "row",
		flexWrap: "wrap",
		gap: 8,
	},
});
