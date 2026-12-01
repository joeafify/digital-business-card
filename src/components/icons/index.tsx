import type { ReactNode } from "react";
import type { ColorValue } from "react-native";
import Svg, { Circle, Line, Path, Polygon, Polyline, Rect } from "react-native-svg";

interface IconProps {
	size?: number;
	color?: ColorValue;
	strokeWidth?: number;
}

const createIcon = (children: ReactNode) => {
	const Icon = ({ size = 24, color, strokeWidth = 2 }: IconProps) => (
		<Svg
			width={size}
			height={size}
			viewBox='0 0 24 24'
			fill='none'
			stroke={color ?? "currentColor"}
			strokeWidth={strokeWidth}
			strokeLinecap='round'
			strokeLinejoin='round'
		>
			{children}
		</Svg>
	);
	return Icon;
};

export const HomeIcon = createIcon(<Path d='M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z' />);

export const UserIcon = createIcon(
	<>
		<Circle cx={12} cy={8} r={4} />
		<Path d='M4 21a8 8 0 0 1 16 0' />
	</>,
);

export const MailIcon = createIcon(
	<>
		<Rect x={3} y={5} width={18} height={14} rx={2} />
		<Polyline points='3 7 12 13 21 7' />
	</>,
);

export const ChevronLeftIcon = createIcon(
	<Polyline points='15 18 9 12 15 6' />,
);

export const ChevronRightIcon = createIcon(
	<Polyline points='9 18 15 12 9 6' />,
);

export const ShareIcon = createIcon(
	<>
		<Circle cx={18} cy={5} r={3} />
		<Circle cx={6} cy={12} r={3} />
		<Circle cx={18} cy={19} r={3} />
		<Line x1={8.6} y1={13.5} x2={15.4} y2={17.5} />
		<Line x1={15.4} y1={6.5} x2={8.6} y2={10.5} />
	</>,
);

export const UserPlusIcon = createIcon(
	<>
		<Path d='M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2' />
		<Circle cx={12} cy={7} r={4} />
		<Line x1={20.5} y1={9} x2={20.5} y2={13} />
		<Line x1={22.5} y1={11} x2={18} y2={11} />
	</>,
);

export const MessageSquareIcon = createIcon(
	<Path d='M4 4h16v12H5.2L4 17.2z' />,
);

export const GithubIcon = createIcon(
	<Path d='M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21' />,
);

export const LinkedInIcon = createIcon(
	<>
		<Path d='M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z' />
		<Rect x={2} y={9} width={4} height={12} />
		<Circle cx={4} cy={4} r={2} />
	</>,
);

export const CodeIcon = createIcon(
	<>
		<Polyline points='16 18 22 12 16 6' />
		<Polyline points='8 6 2 12 8 18' />
	</>,
);

export const QrCodeIcon = createIcon(
	<>
		<Rect x={3} y={3} width={7} height={7} rx={1} />
		<Rect x={14} y={3} width={7} height={7} rx={1} />
		<Rect x={3} y={14} width={7} height={7} rx={1} />
		<Path d='M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3' />
	</>,
);

export const PhoneIcon = createIcon(
	<Path d='M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z' />,
);

export const MapPinIcon = createIcon(
	<>
		<Path d='M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z' />
		<Circle cx={12} cy={10} r={2.5} />
	</>,
);

export const SendIcon = createIcon(
	<>
		<Line x1={22} y1={2} x2={11} y2={13} />
		<Polygon points='22 2 15 22 11 13 2 9 22 2' />
	</>,
);
