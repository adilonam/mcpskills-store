import { cn } from "cn";

export function FreeBadge({ className }: { className?: string }) {
  return (
    <span
      data-slot="free-badge"
      className={cn(
        "inline-flex items-center rounded-full border border-[#FF5A26]/35 bg-[#FF5A26]/10 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-[#c93e12]",
        className,
      )}
    >
      Free
    </span>
  );
}
