import { restaurant } from "../../data/restaurant";
import { Field } from "./Field";

export function PartySizeStep({
  value,
  onChange,
  error,
}: {
  value: number;
  onChange: (size: number) => void;
  error?: string | null;
}) {
  const clamp = (n: number) =>
    Math.min(Math.max(n, 1), restaurant.maxPartySize);

  return (
    <div>
      <h2 className="font-display text-2xl text-ink sm:text-3xl">
        How many of you?
      </h2>
      <p className="mt-2 text-ink-soft">
        Parties larger than {restaurant.maxPartySize} — give us a call and we'll
        sort out the long table.
      </p>
      <div className="mt-6 max-w-xs">
        <Field label="Party size" htmlFor="party-size" error={error}>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onChange(clamp(value - 1))}
              disabled={value <= 1}
              aria-label="Decrease party size"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink-soft/25 text-xl text-ink-soft transition hover:border-rust hover:text-rust disabled:opacity-30"
            >
              −
            </button>
            <input
              id="party-size"
              type="number"
              inputMode="numeric"
              min={1}
              max={restaurant.maxPartySize}
              value={value}
              onChange={(e) => onChange(clamp(Number(e.target.value) || 1))}
              className="w-16 rounded-md border border-ink-soft/20 bg-cream px-2 py-2.5 text-center text-lg font-semibold text-ink outline-none focus:border-rust focus:ring-2 focus:ring-rust/20"
            />
            <button
              type="button"
              onClick={() => onChange(clamp(value + 1))}
              disabled={value >= restaurant.maxPartySize}
              aria-label="Increase party size"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink-soft/25 text-xl text-ink-soft transition hover:border-rust hover:text-rust disabled:opacity-30"
            >
              +
            </button>
            <span className="text-ink-soft">
              {value === 1 ? "guest" : "guests"}
            </span>
          </div>
        </Field>
      </div>
    </div>
  );
}
