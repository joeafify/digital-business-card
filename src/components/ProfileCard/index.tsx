import { Link, type Href } from "expo-router";
import { CodeXml, Mail, UsersCollaboration } from "lucide-react-native";
import { Image, Text, View } from "react-native";
import { styles } from "./styles";

interface ProfileCardProps {
	name: string;
	role: string;
	email: string;
	githubHandler?: string;
	socialMediaURL?: string;
	profileImage: { uri: string };
}

export const ProfileCard = ({
	name,
	role,
	email,
	githubHandler,
	socialMediaURL,
	profileImage,
}: ProfileCardProps) => {
	return (
		<View style={styles.card}>
			<Image source={profileImage} style={styles.profileImage} />
			<View style={styles.textContainer}>
				<Text style={styles.name}>{name}</Text>
				<Text style={styles.role}>{role}</Text>
			</View>
			<View style={styles.contactInfo}>
				<Link href={`mailto:${email}` as Href} style={styles.contactText}>
					<Mail stroke='#00FF00' />
				</Link>
				{githubHandler && (
					<Link
						href={`https://github.com/${githubHandler}` as Href}
						style={styles.contactText}
					>
						<CodeXml stroke='#00FF00' />
					</Link>
				)}
				{socialMediaURL && (
					<Link href={socialMediaURL as Href} style={styles.contactText}>
						<UsersCollaboration stroke='#00FF00' />
					</Link>
				)}
			</View>
		</View>
	);
};
