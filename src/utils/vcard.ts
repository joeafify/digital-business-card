export interface VCardProfile {
	name: string;
	role?: string;
	email?: string;
	phone?: string;
	portfolioURL?: string;
	githubHandler?: string;
	linkedInURL?: string;
}

const escapeValue = (v: string) =>
	v.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");

const nameParts = (full: string) => {
	const parts = full.trim().split(/\s+/);
	if (parts.length <= 1) return { family: full, given: "" };
	return { family: parts[parts.length - 1], given: parts.slice(0, -1).join(" ") };
};

export const buildVCard = ({
	name,
	role,
	email,
	phone,
	portfolioURL,
	githubHandler,
	linkedInURL,
}: VCardProfile) => {
	const { family, given } = nameParts(name);
	const lines = [
		"BEGIN:VCARD",
		"VERSION:3.0",
		`FN:${escapeValue(name)}`,
		`N:${escapeValue(family)};${escapeValue(given)};;;`,
	];
	if (role) lines.push(`TITLE:${escapeValue(role)}`);
	if (email) lines.push(`EMAIL;TYPE=INTERNET:${email}`);
	if (phone) lines.push(`TEL;TYPE=CELL:${phone}`);
	if (portfolioURL) lines.push(`URL:${portfolioURL}`);
	if (githubHandler) lines.push(`URL:https://github.com/${githubHandler}`);
	if (linkedInURL) lines.push(`URL:${linkedInURL}`);
	lines.push("END:VCARD");
	return lines.join("\r\n");
};

export const vcardDataUrl = (profile: VCardProfile) =>
	`data:text/vcard;charset=utf-8,${encodeURIComponent(buildVCard(profile))}`;
