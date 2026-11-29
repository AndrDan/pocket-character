import type { Background, Character, Skill, Talent } from "../types/Character";
import {
	ARTIFACTS,
	BACKGROUNDS,
	SKILLS,
	SPELLS,
	TALENTS,
	WEAPONS,
	NAMES,
} from "./constants";
import { pickFromPool, rollDice } from "./dice";

function rollSkills(): Skill[] {
	const skills = SKILLS.map((skill) => ({
		...skill,
		value: 2,
	}));
	let points = 5;

	while (points > 0) {
		const index = rollDice(1, skills.length) - 1;
		if (skills[index].value < 5) {
			skills[index].value += 1;
			points -= 1;
		}
	}

	return skills;
}

function rollTalents(): Talent[] {
	const first = TALENTS[rollDice(1, TALENTS.length) - 1];
	const rest = TALENTS.filter((talent) => talent.id !== first.id);
	const second = rest[rollDice(1, rest.length) - 1];

	return [first, second];
}

function rollBackground(): Background {
	const sum = rollDice(2, 6);
	return (
		BACKGROUNDS.find((background) => background.id === sum) ?? BACKGROUNDS[0]
	);
}

function buildInventory(talents: Talent[]): string[] {
	const inventory: string[] = [];

	for (const talent of talents) {
		if (talent.id === "spellbook") {
			inventory.push(...pickFromPool(SPELLS, 3, [2, 6], true));
		}
		if (talent.id === "magic-artifact") {
			inventory.push(...pickFromPool(ARTIFACTS, 1, [2, 6], true));
		}
		if (talent.id === "weaponry") {
			inventory.push(...pickFromPool(WEAPONS, 1, [1, 3]));
		}
	}

	return inventory;
}

export function createCharacter(): Character {
	const name = pickFromPool(NAMES, 1, [1, NAMES.length])[0];
	const skills = rollSkills();
	const talents = rollTalents();
	const background = rollBackground();
	const con = skills.find((skill) => skill.id === "con")?.value ?? 2;
	const cha = skills.find((skill) => skill.id === "cha")?.value ?? 2;
	const hp = rollDice(2, 3) + con;
	const gold = rollDice(1, 3);
	const luck = rollDice(1, 6) + cha;
	const inventory = buildInventory(talents);

	let armourDice = 0;
	let powerDice = 0;

	for (const talent of talents) {
		if (talent.id === "armor") armourDice += 2;
		if (talent.id === "spellbook" || talent.id === "magic-artifact")
			powerDice += 2;
	}

	for (let i = 0; i < 3; i += 1) {
		if (rollDice(1, 2) === 1) {
			armourDice++;
		} else {
			powerDice++;
		}
	}

	return {
		name,
		background,
		level: 1,
		skills,
		hp,
		gold,
		luck,
		armourDice,
		powerDice,
		talents,
		inventory,
	};
}
