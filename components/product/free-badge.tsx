import { cn } from "cn";

export function FreeBadge({ className }: { className?: string }) {
  return (
    <span
      data-slot="free-badge"
      className={cn(
        "inline-flex items-center rounded-full border border-[#FF5A26]/70 bg-[#0b0d12] px-2 py-0.5 text-xs font-semibold tracking-wide text-[#FF5A26]",
        className,
      )}
    >
      Free
    </span>
  );
}
