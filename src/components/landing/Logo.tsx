import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 64 64" className="size-8 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="16" className="fill-primary" />
        <circle cx="44" cy="20" r="7" className="fill-sun" />
        <path
          d="M16 50c6-2 10-8 14-16s8-12 14-14M16 24c4 3 8 7 12 13"
          fill="none"
          strokeWidth="5"
          strokeLinecap="round"
          className="stroke-primary-foreground"
        />
      </svg>
      <span className="font-display text-xl font-semibold tracking-tight">Yolvera</span>
    </span>
  );
}
