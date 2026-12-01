import { BioCard } from "@/components/about/BioCard";
import {
	ExperienceTimeline,
	type ExperienceEntry,
} from "@/components/about/ExperienceTimeline";
import { TechStack, type Skill } from "@/components/about/TechStack";
import { BackHeader } from "@/components/ui/BackHeader";
import { Spacing } from "@/constants/theme";
import { ScrollView, StyleSheet, View } from "react-native";

const BIO =
	"Software Engineer with 6+ years shipping production React apps, dynamic forms, and reusable design systems. I turn complex product and design requirements into accessible, maintainable user workflows across frontend and full-stack environments.";

const SKILLS: Skill[] = [
	{ label: "React", variant: "primary" },
	{ label: "TypeScript", variant: "primary" },
	{ label: "Node.js", variant: "secondary" },
	{ label: "Redux", variant: "secondary" },
	{ label: "Tailwind CSS", variant: "muted" },
	{ label: "Docker", variant: "muted" },
];

const EXPERIENCE: ExperienceEntry[] = [
	{
		title: "Software Engineer",
		subtitle: "Trufla Technology",
		period: "Sep 2023 – Present",
		variant: "primary",
	},
	{
		title: "DevOps Engineering Track",
		subtitle: "Information Technology Institute",
		period: "Jul – Oct 2023",
		variant: "completed",
	},
	{
		title: "Software Engineer · Instructor",
		subtitle: "Arab Digital Expression Foundation",
		period: "Jun 2021 – Jun 2023",
		variant: "secondary",
	},
	{
		title: "Full-Stack Engineer",
		subtitle: "CAMP Agency",
		period: "Jul 2017 – Dec 2018",
		variant: "secondary",
	},
	{
		title: "BSc Computer Science",
		subtitle: "Modern Academy",
		period: "Jul 2018",
		variant: "completed",
	},
];

export default function AboutScreen() {
	return (
		<View style={styles.container}>
			<BackHeader title='About me' />
			<ScrollView
				style={{ flex: 1 }}
				contentContainerStyle={{ paddingVertical: 16, gap: Spacing.four }}
				showsVerticalScrollIndicator={false}
			>
				<BioCard bio={BIO} />
				<TechStack skills={SKILLS} />
				<ExperienceTimeline entries={EXPERIENCE} />
			</ScrollView>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		paddingTop: 56,
		paddingHorizontal: Spacing.four,
	},
});
