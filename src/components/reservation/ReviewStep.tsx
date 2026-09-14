import type { ReservationDetails } from "../../types";
import { formatDate, formatTime } from "../../lib/format";

export function ReviewStep({
  details,
  submitting,
  submitError,
}: {
  details: ReservationDetails;
  submitting: boolean;
  submitError: string | null;
}) {
  return (
    <div>
      <h2 className="font-display text-2xl text-ink sm:text-3xl">
        Just confirm the details
      </h2>
      <dl className="mt-6 grid max-w-md gap-3 rounded-lg border border-ink-soft/15 bg-cream-dim/60 p-5 text-ink">
        <Row
          label="Party size"
          value={`${details.partySize} ${details.partySize === 1 ? "guest" : "guests"}`}
        />
        <Row label="Date" value={formatDate(details.date)} />
        <Row label="Time" value={formatTime(details.time)} />
        <Row label="Name" value={details.name} />
        <Row label="Email" value={details.email} />
        <Row label="Phone" value={details.phone} />
        {details.notes && <Row label="Notes" value={details.notes} />}
      </dl>
      {submitting && (
        <p className="mt-4 text-sm text-ink-soft" role="status">
          Sending your request…
        </p>
      )}
      {submitError && (
        <p className="mt-4 text-sm text-rust-dark" role="alert">
          {submitError}
        </p>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-ink-soft/10 pb-2 last:border-0 last:pb-0">
      <dt className="text-sm text-ink-soft">{label}</dt>
      <dd className="text-right text-sm font-medium">{value}</dd>
    </div>
  );
}
