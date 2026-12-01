import { SendIcon } from "@/components/icons";
import { NeonButton } from "@/components/ui/NeonButton";
import { Colors, Fonts, Glow, Radii } from "@/constants/theme";
import { useState } from "react";
import {
	Alert,
	Linking,
	StyleSheet,
	Text,
	TextInput,
	View,
	type TextInputProps,
} from "react-native";

interface MessageFormProps {
	toEmail: string;
}

export const MessageForm = ({ toEmail }: MessageFormProps) => {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		message: "",
	});

	const handleSend = async () => {
		const { name, email, message } = formData;
		if (!message.trim()) {
			Alert.alert("Message required", "Please write a message before sending.");
			return;
		}
		const subject = encodeURIComponent(`Message from ${name || "someone"}`);
		const body = encodeURIComponent(
			`${message}\n\n— ${name || "Anonymous"}${email ? ` <${email}>` : ""}`,
		);
		const url = `mailto:${toEmail}?subject=${subject}&body=${body}`;
		const canOpen = await Linking.canOpenURL(url);
		if (canOpen) {
			await Linking.openURL(url);
		} else {
			Alert.alert(
				"Cannot open mail client",
				`Please email ${toEmail} directly.`,
			);
		}
	};

	return (
		<View style={styles.card}>
			<Text style={styles.eyebrow}>{"> send_message()"}</Text>

			<View style={styles.row}>
				<FieldInput
					label='Name'
					placeholder='Jane Doe'
					value={formData.name}
					onChangeText={(text) => setFormData({ ...formData, name: text })}
					autoCapitalize='words'
					autoComplete='name'
				/>
				<FieldInput
					label='Email'
					placeholder='jane@mail.com'
					value={formData.email}
					onChangeText={(text) => setFormData({ ...formData, email: text })}
					autoCapitalize='none'
					autoComplete='email'
					keyboardType='email-address'
				/>
			</View>

			<FieldInput
				label='Message'
				placeholder='Tell me about your project…'
				value={formData.message}
				onChangeText={(text) => setFormData({ ...formData, message: text })}
				multiline
				numberOfLines={3}
				textAlignVertical='top'
				inputStyle={styles.textarea}
			/>

			<NeonButton
				onPress={handleSend}
				icon={<SendIcon color={Colors.bg} size={18} strokeWidth={2.2} />}
			>
				Send message
			</NeonButton>
		</View>
	);
};

interface FieldInputProps extends TextInputProps {
	label: string;
	inputStyle?: TextInputProps["style"];
}

const FieldInput = ({ label, inputStyle, ...rest }: FieldInputProps) => {
	const [focused, setFocused] = useState(false);
	return (
		<View style={styles.field}>
			<Text style={styles.fieldLabel}>{label}</Text>
			<TextInput
				placeholderTextColor={Colors.textPlaceholder}
				{...rest}
				onFocus={(e) => {
					setFocused(true);
					rest.onFocus?.(e);
				}}
				onBlur={(e) => {
					setFocused(false);
					rest.onBlur?.(e);
				}}
				style={[styles.input, focused && styles.inputFocused, inputStyle]}
			/>
		</View>
	);
};

const styles = StyleSheet.create({
	card: {
		padding: 18,
		borderRadius: Radii.card,
		borderWidth: 1,
		borderColor: Colors.accent2,
		backgroundColor: Colors.surfaceStronger,
		boxShadow: Glow.glow2Soft,
		gap: 12,
	},
	eyebrow: {
		fontFamily: Fonts.code,
		fontSize: 12,
		letterSpacing: 2,
		color: Colors.accent2,
		textTransform: "uppercase",
	},
	row: {
		flexDirection: "row",
		gap: 10,
	},
	field: {
		flex: 1,
		gap: 6,
	},
	fieldLabel: {
		fontFamily: Fonts.body,
		fontSize: 13,
		color: Colors.textSecondary,
	},
	input: {
		height: 44,
		borderRadius: Radii.tile - 2,
		borderWidth: 1,
		borderColor: Colors.borderMuted,
		backgroundColor: Colors.inputBg,
		color: Colors.textPrimary,
		padding: 10,
		fontFamily: Fonts.body,
		fontSize: 15,
	},
	inputFocused: {
		borderColor: Colors.accent,
		boxShadow: Glow.focus,
	},
	textarea: {
		height: 88,
		padding: 10,
	},
});
