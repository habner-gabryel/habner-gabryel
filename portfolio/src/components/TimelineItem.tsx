import { StarIcon } from "./StarIcon";

interface TimelineItemProps {
  period: string;
  title: string;
  subtitle: string;
  accentColor?: "yellow" | "crimson" | "neon";
}

export function TimelineItem({ period, title, subtitle, accentColor = "yellow" }: TimelineItemProps) {
  const starColors = {
    yellow: "text-brand-yellow",
    crimson: "text-brand-crimson",
    neon: "text-brand-neon",
  };

  return (
    <div className="relative pl-8 pb-8 border-l border-neutral-cream/20 last:pb-0">
      <span className={`absolute -left-3 top-0 ${starColors[accentColor]}`}>
        <StarIcon className="w-6 h-6" />
      </span>
      <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6">
        <span className="font-display text-xl text-brand-yellow tracking-wide min-w-[100px]">
          {period}
        </span>
        <div>
          <h4 className="font-sans font-bold text-neutral-cream text-base">{title}</h4>
          <p className="font-mono text-xs text-neutral-cream/70 mt-1">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}