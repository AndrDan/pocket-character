import type { Background, Skill, Talent } from "../types/Character";

export const SKILLS: Skill[] = [
	{ id: "str", name: "Strength" },
	{ id: "dex", name: "Dexterity" },
	{ id: "con", name: "Constitution" },
	{ id: "int", name: "Intelligence" },
	{ id: "wis", name: "Wisdom" },
	{ id: "cha", name: "Charisma" },
];

export const TALENTS: Talent[] = [
	{ id: "scribing", name: "Scribing" },
	{ id: "armor", name: "Armor" },
	{ id: "weaponry", name: "Weaponry" },
	{ id: "magic-artifact", name: "Magic Artifact" },
	{ id: "spellbook", name: "Spellbook" },
	{ id: "alchemy", name: "Alchemy" },
] as const;

export const BACKGROUNDS: Background[] = [
	{
		id: 2,
		title: "Knight",
		description:
			"Experienced in the ways of battle, you are a warrior as well as a communicator and a tactician. You are adept at maintaining your arms, riding horses, and keeping a cool head under pressure.",
	},
	{
		id: 3,
		title: "Outlander",
		description:
			"In these lands you are a rare sight: you might be an elf, a mutant, or something only alluded to in legends. Your looks, manner, dress, and speech set you apart, as does your knowledge of arcane secrets and diverse history.",
	},
	{
		id: 4,
		title: "Crafter",
		description:
			"You are skilled in making things whole and new, as well as brokering deals, and knowing materials and engineering. You might have been a potter, a carpenter, an alchemist, or something else; in any case, you still have your tools.",
	},
	{
		id: 5,
		title: "Hunter",
		description:
			"The intimate knowledge of forest, tundra, swamp, and steppe are ingrained in you, as well your ability to track, handle, and predict the aims of wild creatures. You are sharp-eyed, clever, and relentless in pursuit of your prey.",
	},
	{
		id: 6,
		title: "Criminal",
		description:
			"A talented liar, gambler, forger, and escape artist, you now put these abilities to new ends. On this new journey you bring your quick intuition, stealthy nature, and a set of lockpicks. Just in case.",
	},
	{
		id: 7,
		title: "Courier",
		description:
			"On foot or in the saddle, few can boast to match your speed. You are swift, determined, and rarely lose your bearings. Finding people is a sharply honed skill of yours.",
	},
	{
		id: 8,
		title: "Pauper",
		description:
			"You are low-born and penniless. The only direction then is up, right? You have survived all life has to throw at you, and in so doing developed a strong constitution and thick skin. You are a resourceful problem solver with keen powers of observation.",
	},
	{
		id: 9,
		title: "Librarian",
		description:
			"Your mind is a repository of knowledge on a sprawling vista of topics, and any knowledge you lack, you surely know where to find. You are adept at understanding languages, scrolls, and tomes, perhaps even magical ones.",
	},
	{
		id: 10,
		title: "Shaman",
		description:
			"Your practice is medicine, more or less; rituals, potions, herbs, and legends are your tools. You understand the unseen parts of the world, or at least claim to. Your skill at oration and deception cover the rest.",
	},
	{
		id: 11,
		title: "Noble",
		description:
			"While you have brought only scant hundreds of silver along, beside your natural, undeniable charm you bring a commanding presence, diplomatic words, and study on a few topics you still recall from conservatory.",
	},
	{
		id: 12,
		title: "Entertainer",
		description:
			"Your talent for fascinating a crowd is unmistakable and the proper words to impress are always on your lips. A flourish and spark insinuate themselves to your every doing as you charm, cajole, and schmooze your way through life.",
	},
] as const;

export const SPELLS: string[] = [
	"Wizard Dart",
	"Fireball",
	"Cold Eye",
	"Magic Magnet",
	"Magic Glue",
	"Invisibility",
	"Panacea",
	"Bonechatter",
	"Treespeak",
	"Wallwalk",
	"Transpose",
];

export const ARTIFACTS: string[] = [
	"Wizard’s Clock",
	"Star Shard",
	"Dark Star",
	"Mage Coin",
	"Magic Turnshoes",
	"Mageplume",
	"Volcanic Staff",
	"Archon’s Sash",
	"Icebrand",
	"Bag of Beasts",
	"Demiportal Bag",
];

export const WEAPONS: string[] = [
	"Light Weapon",
	"Medium Weapon",
	"Heavy Weapon",
];

export const NAMES: string[] = [
	"Alijah",
	"Nathen",
	"Nikolaus",
	"Rol",
	"Quirin",
	"Ralf",
	"Jaren",
	"Alec",
	"Ethelred",
	"Javen",
	"Richmond",
	"Redfield",
	"Marwin",
	"Oswall",
	"Nikol",
	"Gill",
	"Liselotte",
	"Fleur",
	"Franzi",
	"Ursina",
	"Gratia",
	"Laci",
	"Breana",
	"Tiziana",
	"Alhertine",
	"Grania",
	"Gudula",
	"Roswita",
	"Ashlee",
	"Tiana",
	"Ashe",
	"Isolda",
];
