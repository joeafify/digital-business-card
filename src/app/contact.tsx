import { ContactInfoList } from "@/components/contact/ContactInfoList";
import { MessageForm } from "@/components/contact/MessageForm";
import { BackHeader } from "@/components/ui/BackHeader";
import { Spacing } from "@/constants/theme";
import {
	KeyboardAvoidingView,
	Platform,
	ScrollView,
	StyleSheet,
	View,
} from "react-native";

const CONTACT = {
	email: "joe.afify95@gmail.com",
	phone: "+20 100 000 0000",
	location: "Cairo, Egypt · Remote-friendly",
};

export default function ContactScreen() {
	return (
		<KeyboardAvoidingView
			style={styles.container}
			behavior={Platform.OS === "ios" ? "padding" : undefined}
		>
			<View style={styles.inner}>
				<BackHeader title='Contact us' />
				<ScrollView
					style={{ flex: 1 }}
					contentContainerStyle={{ paddingVertical: 16, gap: Spacing.three }}
					showsVerticalScrollIndicator={false}
					keyboardShouldPersistTaps='handled'
				>
					<ContactInfoList info={CONTACT} />
					<MessageForm toEmail={CONTACT.email} />
				</ScrollView>
			</View>
		</KeyboardAvoidingView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
	inner: {
		flex: 1,
		paddingTop: 56,
		paddingHorizontal: Spacing.four,
	},
});
