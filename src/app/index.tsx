import { ProfileCard } from "@/components/ProfileCard";

export default function HomeScreen() {
	return (
		<ProfileCard
			name='Youssef Afify'
			role='Software Engineer'
			email='joe.afify95@gmail.com'
			profileImage={{
				uri: "https://avatars.githubusercontent.com/u/62317463?v=4",
			}}
			phone='+20 100 000 0000'
			githubHandler='joeafify'
			linkedInURL='https://www.linkedin.com/in/joeafify'
			portfolioURL='https://joeafify.dev'
			pitch='Building web applications that effectively solve client problems.'
		/>
	);
}
