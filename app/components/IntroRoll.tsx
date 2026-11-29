"use client";

import { useState } from "react";

export default function IntroRoll({ onRoll }: { onRoll: () => void }) {
	const [isFading, setIsFading] = useState(false);

	function handleClick() {
		if (isFading) return;
		onRoll();
		setIsFading(true);
	}

	return (
		<div
			className={`fixed inset-0 z-10 flex items-center justify-center transition-[opacity,visibility] duration-700 ${
				isFading
					? "pointer-events-none invisible opacity-0"
					: "visible opacity-100"
			}`}
		>
			<button
				type="button"
				onClick={handleClick}
				className="cursor-pointer border border-stone-300 px-10 py-4 text-2xl transition-all hover:bg-stone-300/15 active:scale-[0.99]"
			>
				Roll
			</button>
		</div>
	);
}
