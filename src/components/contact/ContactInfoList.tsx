import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/icons";
import { Colors } from "@/constants/theme";
import type { Href } from "expo-router";
import { StyleSheet, View } from "react-native";
import { ContactRow } from "./ContactRow";

interface ContactInfo {
	email: string;
	phone: string;
	location: string;
}

interface ContactInfoListProps {
	info: ContactInfo;
}

export const ContactInfoList = ({ info }: ContactInfoListProps) => (
	<View style={styles.list}>
		<ContactRow
			icon={<MailIcon color={Colors.accent} size={18} />}
			label='EMAIL'
			value={info.email}
			href={`mailto:${info.email}` as Href}
			variant='primary'
		/>
		<ContactRow
			icon={<PhoneIcon color={Colors.accent} size={18} />}
			label='PHONE'
			value={info.phone}
			href={`tel:${info.phone.replace(/\s+/g, "")}` as Href}
			variant='primary'
		/>
		<ContactRow
			icon={<MapPinIcon color={Colors.accent2} size={18} />}
			label='BASED IN'
			value={info.location}
			variant='secondary'
		/>
	</View>
);

const styles = StyleSheet.create({
	list: {
		gap: 8,
	},
});
