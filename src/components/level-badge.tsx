import { areaInfo, levelInfo, type Area, type Level } from "@/content/topics";

const styles: Record<Level, string> = {
	required: "border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300",
	important: "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-300",
	advanced: "border-sky-300 bg-sky-50 text-sky-800 dark:border-sky-900 dark:bg-sky-950/50 dark:text-sky-300",
};

export function LevelBadge({ level, small = false }: { level: Level; small?: boolean }) {
	return (
		<span
			title={levelInfo[level].description}
			className={`inline-flex shrink-0 items-center rounded-full border font-medium ${small ? "px-1.5 text-[10px] leading-4" : "px-2 py-0.5 text-xs"} ${styles[level]}`}
		>
			{levelInfo[level].label}
		</span>
	);
}

export function AreaBadge({ areas, small = false }: { areas: Area[]; small?: boolean }) {
	return (
		<span
			title={areas.map((a) => areaInfo[a].description).join(" ")}
			className={`inline-flex shrink-0 items-center rounded-full border border-line bg-surface font-medium text-muted ${small ? "px-1.5 text-[10px] leading-4" : "px-2 py-0.5 text-xs"}`}
		>
			{areas.map((a) => areaInfo[a].label).join(" + ")}
		</span>
	);
}

export function SoonBadge({ small = false }: { small?: boolean }) {
	return (
		<span className={`inline-flex shrink-0 items-center rounded-full border border-line text-muted ${small ? "px-1.5 text-[10px] leading-4" : "px-2 py-0.5 text-xs"}`}>
			segera
		</span>
	);
}
