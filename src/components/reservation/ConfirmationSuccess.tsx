import { motion } from "motion/react";
import type { ReservationDetails } from "../../types";
import { formatDate, formatTime } from "../../lib/format";
import { restaurant } from "../../data/restaurant";

export function ConfirmationSuccess({
  details,
  confirmationId,
  onStartOver,
}: {
  details: ReservationDetails;
  confirmationId: string;
  onStartOver: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="text-center"
      data-testid="reservation-confirmed"
    >
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-olive text-2xl text-cream">
        ✓
      </div>
      <h2 className="mt-4 font-display text-2xl text-ink sm:text-3xl">
        You're booked in
      </h2>
      <p className="mt-2 text-ink-soft">
        {formatDate(details.date)} at {formatTime(details.time)}, table for{" "}
        {details.partySize}.
      </p>
      <p className="mt-1 text-sm text-ink-soft">
        Confirmation <span className="font-mono">{confirmationId}</span> — a
        copy went to {details.email}.
      </p>
      <p className="mx-auto mt-6 max-w-sm text-sm text-ink-soft">
        Need to change anything? Call {restaurant.phone} and mention your
        confirmation number.
      </p>
      <button
        type="button"
        onClick={onStartOver}
        className="mt-6 rounded-md border border-ink-soft/25 px-5 py-2 text-sm font-medium text-ink-soft transition hover:border-rust hover:text-rust"
      >
        Book another table
      </button>
    </motion.div>
  );
}
