import { skills } from "../data/constants";

// Skill names in `experiences` and `projects` don't always match the display
// names in `skills` ("Node" vs "Node Js", "PostgreSQL" vs "Postgresql"), so
// look icons up on a normalised key instead of an exact string match.
const normalize = (name) => String(name).toLowerCase().replace(/[^a-z0-9]/g, "");

const inlineIcon = (body) =>
	`data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#be1adb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`
	)}`;

// Skills that have no logo of their own — drawn in the theme accent so they
// sit alongside the real product marks without looking out of place.
const extraIcons = {
	typescript:
		"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
	aiagents: inlineIcon(
		'<rect x="6" y="6" width="12" height="12" rx="3"/><circle cx="12" cy="12" r="2.2" fill="#be1adb" stroke="none"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>'
	),
	rag: inlineIcon('<path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 12l9 4 9-4"/><path d="M3 17l9 4 9-4"/>'),
	mobiledevelopment: inlineIcon(
		'<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M10.5 18.5h3"/>'
	),
};

const iconIndex = {};

skills.forEach((category) => {
	category.skills.forEach((skill) => {
		const key = normalize(skill.name);
		iconIndex[key] = skill.image;

		// also register the name without a trailing "js" so "Node Js" answers to "Node"
		const bare = key.replace(/js$/, "");
		if (bare && !iconIndex[bare]) iconIndex[bare] = skill.image;
	});
});

Object.entries(extraIcons).forEach(([key, image]) => {
	if (!iconIndex[key]) iconIndex[key] = image;
});

export const getSkillIcon = (name) => {
	const key = normalize(name);
	return iconIndex[key] || iconIndex[key.replace(/js$/, "")];
};

export default getSkillIcon;
