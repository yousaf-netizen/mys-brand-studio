import { StudioLink as Link } from "@/components/layout/studio-link";
import { cn } from "@/lib/utils";

function LogoMark({ className }: { className?: string }) {
  return (
    <span className={cn("grid size-6 place-items-center rounded-md bg-foreground text-[10px] font-bold tracking-tight text-background", className)} aria-hidden="true">
      M
    </span>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "flex items-center gap-2 rounded-md font-display text-[15px] font-semibold tracking-tight",
        className,
      )}
    >
      <LogoMark />
      <span>MYS Studio</span>
    </Link>
  );
}
