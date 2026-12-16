interface PillProps {
  children: React.ReactNode;
  color?: "yellow" | "lemon" | "neon" | "crimson";
  className?: string;
}

export function FloatingPill({ children, color = "yellow", className = "" }: PillProps) {
  const colorMap = {
    yellow: "bg-brand-yellow text-neutral-ink",
    lemon: "bg-brand-lemon text-neutral-ink",
    neon: "bg-brand-neon text-neutral-ink",
    crimson: "bg-brand-crimson text-neutral-cream",
  };
  return (
    <span className={`inline-flex items-center px-5 py-2 rounded-full font-mono text-xs md:text-sm font-medium shadow-brutal ${colorMap[color]} ${className}`}>
      {children}
    </span>
  );
}