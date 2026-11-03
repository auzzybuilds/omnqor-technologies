import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
  tone = "default",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "default" | "accent" | "success" | "warning" | "danger";
}) {
  const tones = {
    default: "border-white/15 text-omnqor-muted",
    accent: "border-omnqor-accent/40 text-omnqor-accent bg-omnqor-accent-soft",
    success:
      "border-omnqor-success/30 text-omnqor-success bg-omnqor-success/10",
    warning:
      "border-omnqor-warning/30 text-omnqor-warning bg-omnqor-warning/10",
    danger: "border-omnqor-danger/30 text-omnqor-danger bg-omnqor-danger/10",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border px-2 py-0.5 text-[0.65rem] font-medium uppercase tracking-[0.12em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
