import { restaurant } from "../../data/restaurant";
import { Field, inputClasses } from "./Field";

export function DateTimeStep({
  date,
  time,
  onDateChange,
  onTimeChange,
  dateError,
  timeError,
}: {
  date: string;
  time: string;
  onDateChange: (date: string) => void;
  onTimeChange: (time: string) => void;
  dateError?: string | null;
  timeError?: string | null;
}) {
  const today = new Date();
  const min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(
    today.getDate(),
  ).padStart(2, "0")}`;

  return (
    <div>
      <h2 className="font-display text-2xl text-ink sm:text-3xl">When?</h2>
      <p className="mt-2 text-ink-soft">
        {restaurant.hours.map((h) => `${h.days}: ${h.time}`).join(" · ")}
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:max-w-md">
        <Field label="Date" htmlFor="res-date" error={dateError}>
          <input
            id="res-date"
            type="date"
            min={min}
            value={date}
            onChange={(e) => onDateChange(e.target.value)}
            className={inputClasses}
          />
        </Field>
        <Field label="Time" htmlFor="res-time" error={timeError}>
          <input
            id="res-time"
            type="time"
            value={time}
            onChange={(e) => onTimeChange(e.target.value)}
            className={inputClasses}
          />
        </Field>
      </div>
    </div>
  );
}
