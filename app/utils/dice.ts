export function rollDice(count = 1, sides = 6): number {
	let total = 0;

	for (let i = 0; i < count; i += 1) {
		total += Math.floor(Math.random() * sides) + 1;
	}

	return total;
}

export function pickFromPool(
	pool: string[],
	count: number,
	dice: [count: number, sides: number],
	unique = false,
): string[] {
	if (pool.length === 0 || count <= 0) return [];

	const [diceCount, diceSides] = dice;
	const picked: string[] = [];

	while (picked.length < count) {
		const index = rollDice(diceCount, diceSides) - diceCount;
		const item = pool[index];

		if (item && (!unique || !picked.includes(item))) {
			picked.push(item);
		}
	}

	return picked;
}
