import type { ReservationDetails } from "../../types";
import { FIELD_MAX_LENGTH } from "../../data/reservationLimits";
import { Field, inputClasses } from "./Field";

type ContactErrors = Partial<
  Pick<ReservationDetails, "name" | "email" | "phone">
>;

export function ContactStep({
  details,
  onChange,
  errors,
}: {
  details: ReservationDetails;
  onChange: (patch: Partial<ReservationDetails>) => void;
  errors: ContactErrors;
}) {
  return (
    <div>
      <h2 className="font-display text-2xl text-ink sm:text-3xl">
        Who's the reservation for?
      </h2>
      <p className="mt-2 text-ink-soft">
        We'll text a reminder the morning of.
      </p>
      <div className="mt-6 grid gap-4 sm:max-w-md">
        <Field label="Name" htmlFor="res-name" error={errors.name}>
          <input
            id="res-name"
            maxLength={FIELD_MAX_LENGTH.name}
            type="text"
            autoComplete="name"
            value={details.name}
            onChange={(e) => onChange({ name: e.target.value })}
            className={inputClasses}
          />
        </Field>
        <Field label="Email" htmlFor="res-email" error={errors.email}>
          <input
            id="res-email"
            maxLength={FIELD_MAX_LENGTH.email}
            type="email"
            autoComplete="email"
            value={details.email}
            onChange={(e) => onChange({ email: e.target.value })}
            className={inputClasses}
          />
        </Field>
        <Field label="Phone" htmlFor="res-phone" error={errors.phone}>
          <input
            id="res-phone"
            maxLength={FIELD_MAX_LENGTH.phone}
            type="tel"
            autoComplete="tel"
            value={details.phone}
            onChange={(e) => onChange({ phone: e.target.value })}
            className={inputClasses}
          />
        </Field>
        <Field label="Notes (optional)" htmlFor="res-notes">
          <textarea
            id="res-notes"
            maxLength={FIELD_MAX_LENGTH.notes}
            rows={3}
            placeholder="Allergies, a high chair, celebrating something — let us know."
            value={details.notes}
            onChange={(e) => onChange({ notes: e.target.value })}
            className={inputClasses}
          />
        </Field>
      </div>
    </div>
  );
}
