import {
	CodeIcon,
	GithubIcon,
	LinkedInIcon,
	MessageSquareIcon,
	QrCodeIcon,
	ShareIcon,
	UserPlusIcon,
} from "@/components/icons";
import { IconTile } from "@/components/ui/IconTile";
import { NeonButton } from "@/components/ui/NeonButton";
import { Colors, Glow } from "@/constants/theme";
import { type Href } from "expo-router";
import { Image, Text, View } from "react-native";
import { styles } from "./styles";

interface ProfileCardProps {
	name: string;
	role: string;
	profileImage?: { uri: string };
	email: string;
	pitch?: string;
	initials?: string;
	githubHandler?: string;
	linkedInURL?: string;
	portfolioURL?: string;
	onShare?: () => void;
	onSaveContact?: () => void;
	onMessage?: () => void;
}

const computeInitials = (name: string) =>
	name
		.split(/\s+/)
		.map((part) => part[0])
		.filter(Boolean)
		.slice(0, 2)
		.join("")
		.toUpperCase();

export const ProfileCard = ({
	name,
	role,
	email,
	profileImage,
	pitch = "[One-line pitch: what you build and who for]",
	initials,
	githubHandler,
	linkedInURL,
	portfolioURL,
	onShare,
	onSaveContact,
	onMessage,
}: ProfileCardProps) => {
	const avatarText = initials ?? computeInitials(name);

	return (
		<View style={styles.container}>
			<View style={styles.header}>
				<IconTile
					size={44}
					radius={14}
					backgroundColor={Colors.accentTintSoft}
					borderColor={Colors.accent}
					boxShadow={Glow.glowSoft}
					onPress={onShare}
					accessibilityLabel='Share card'
				>
					<ShareIcon color={Colors.accent} size={20} />
				</IconTile>
			</View>

			<View style={styles.profile}>
				<View style={styles.avatarOuter}>
					<View style={styles.avatarInner}>
						{profileImage ? (
							<Image
								source={profileImage}
								style={styles.avatarImage}
								resizeMode='cover'
							/>
						) : (
							<Text style={styles.initials}>{avatarText}</Text>
						)}
					</View>
				</View>
				<View style={styles.identity}>
					<Text style={styles.name}>{name}</Text>
					<Text style={styles.role}>{`// ${role}`}</Text>
					<Text style={styles.pitch}>{pitch}</Text>
				</View>
			</View>

			<View style={styles.qrCard}>
				<View style={styles.qrPlaceholder}>
					<QrCodeIcon color={Colors.accent} size={44} strokeWidth={1.6} />
				</View>
				<View style={styles.qrText}>
					<Text style={styles.qrEyebrow}>SCAN TO CONNECT</Text>
					<Text style={styles.qrCopy}>
						Point a camera here to save my contact instantly.
					</Text>
				</View>
			</View>

			<View style={styles.actionRow}>
				<NeonButton
					variant='filled'
					icon={<UserPlusIcon color={Colors.bg} size={18} strokeWidth={2.2} />}
					onPress={onSaveContact}
				>
					Save contact
				</NeonButton>
				<NeonButton
					variant='outlined'
					icon={
						<MessageSquareIcon
							color={Colors.accent2}
							size={18}
							strokeWidth={2.2}
						/>
					}
					onPress={onMessage}
					href={onMessage ? undefined : (`mailto:${email}` as Href)}
				>
					Message
				</NeonButton>
			</View>

			<View style={styles.quickLinks}>
				<IconTile
					style={styles.quickLinkTile}
					href={
						githubHandler
							? (`https://github.com/${githubHandler}` as Href)
							: undefined
					}
					accessibilityLabel='GitHub'
				>
					<GithubIcon color={Colors.accent} size={22} strokeWidth={1.8} />
				</IconTile>
				<IconTile
					style={styles.quickLinkTile}
					href={linkedInURL as Href | undefined}
					accessibilityLabel='LinkedIn'
				>
					<LinkedInIcon color={Colors.accent} size={22} strokeWidth={1.8} />
				</IconTile>
				<IconTile
					style={styles.quickLinkTile}
					href={portfolioURL as Href | undefined}
					accessibilityLabel='Portfolio website'
				>
					<CodeIcon color={Colors.accent} size={22} strokeWidth={1.8} />
				</IconTile>
			</View>
		</View>
	);
};
