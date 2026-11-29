export interface Skill {
	id: string;
	name: string;
	value?: number;
}

export interface Talent {
	id: string;
	name: string;
}

export interface Background {
	id: number;
	title: string;
	description: string;
}

export interface Character {
	name: string;
	background: Background;
	level: number;
	skills: Skill[];
	hp: number;
	gold: number;
	luck: number;
	armourDice: number;
	powerDice: number;
	talents: Talent[];
	inventory: string[];
}

export interface RollOption {
	roll: number;
	name: string;
}
