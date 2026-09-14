import { STEPS } from "./types";

export function StepProgress({ currentIndex }: { currentIndex: number }) {
  return (
    <ol
      className="mb-8 flex items-center gap-2 sm:gap-3"
      aria-label="Reservation steps"
    >
      {STEPS.map((step, index) => {
        const state =
          index < currentIndex
            ? "done"
            : index === currentIndex
              ? "current"
              : "upcoming";
        return (
          <li key={step.id} className="flex flex-1 items-center gap-2 sm:gap-3">
            <span
              aria-current={state === "current" ? "step" : undefined}
              className={
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold sm:h-8 sm:w-8 " +
                (state === "upcoming"
                  ? "bg-cream-dim text-ink-soft/60"
                  : "bg-rust text-cream")
              }
            >
              {state === "done" ? "✓" : index + 1}
            </span>
            <span
              className={
                "hidden text-sm font-medium sm:inline " +
                (state === "upcoming" ? "text-ink-soft/50" : "text-ink-soft")
              }
            >
              {step.label}
            </span>
            {index < STEPS.length - 1 && (
              <span
                aria-hidden="true"
                className={
                  "h-px flex-1 " +
                  (state === "done" ? "bg-rust" : "bg-cream-dim")
                }
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
