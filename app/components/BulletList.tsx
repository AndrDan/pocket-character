export default function BulletList({
	items,
	emptyText = "None",
}: {
	items: string[];
	emptyText?: string;
}) {
	return (
		<ul className="list-disc space-y-1 pl-5">
			{items.map((item, index) => (
				<li key={index}>{item}</li>
			))}
			{items.length === 0 && emptyText && <li>{emptyText}</li>}
		</ul>
	);
}
