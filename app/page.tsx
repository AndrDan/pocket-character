"use client";

import { useState } from "react";
import type { Character } from "./types/Character";
import { createCharacter } from "./utils/character";
import Section from "./components/Section";
import BulletList from "./components/BulletList";
import IntroRoll from "./components/IntroRoll";

export default function Home() {
	const [character, setCharacter] = useState<Character | null>(null);

	return (
		<div className="min-h-screen w-full bg-zinc-800 px-6 py-10 font-serif text-stone-300">
			<IntroRoll onRoll={() => setCharacter(createCharacter())} />

			{character && (
				<main className="mx-auto max-w-2xl">
					<header className="flex mb-8 pb-4 items-center justify-between gap-4 border-b">
						<div>
							<h1 className="text-2xl font-semibold">{character.name}</h1>
							<p className="mt-1 text-sm">
								Level {character.level} | {character.background.title}
							</p>
						</div>

						<button
							type="button"
							onClick={() => setCharacter(createCharacter())}
							className="cursor-pointer border border-stone-300 px-3.5 py-1.5 text-sm transition-colors hover:bg-stone-300/15"
						>
							Reroll
						</button>
					</header>
					<div className="space-y-7">
						<Section title="Background">
							<p className="">{character.background.description}</p>
						</Section>

						<Section>
							<ul className="space-y-1">
								<li>
									<span className="font-semibold">HP:</span> {character.hp}
								</li>
								<li>
									<span className="font-semibold">Gold:</span> {character.gold}
								</li>
								<li>
									<span className="font-semibold">Luck:</span> {character.luck}
								</li>
								<li>
									<span className="font-semibold">Armour Dice:</span>{" "}
									{character.armourDice}
								</li>
								<li>
									<span className="font-semibold">Power Dice:</span>{" "}
									{character.powerDice}
								</li>
							</ul>
						</Section>

						<Section title="Skills">
							<ul className="grid grid-cols-2 gap-x-8 gap-y-1 sm:grid-cols-3">
								{character.skills.map((skill) => (
									<li key={skill.id}>
										<span className="font-semibold">{skill.name}:</span>{" "}
										{skill.value ?? 2}
									</li>
								))}
							</ul>
						</Section>

						<Section title="Talents">
							<BulletList
								items={character.talents.map((talent) => talent.name)}
							/>
						</Section>

						<Section title="Inventory">
							<BulletList items={character.inventory} />
						</Section>
					</div>
				</main>
			)}
		</div>
	);
}
