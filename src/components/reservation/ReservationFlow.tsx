import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { emptyReservation, type ReservationDetails } from "../../types";
import {
  validateDate,
  validateEmail,
  validateName,
  validatePartySize,
  validatePhone,
  validateTime,
} from "../../lib/validation";
import { submitReservation } from "../../lib/reservations";
import { STEPS } from "./types";
import { StepProgress } from "./StepProgress";
import { PartySizeStep } from "./PartySizeStep";
import { DateTimeStep } from "./DateTimeStep";
import { ContactStep } from "./ContactStep";
import { ReviewStep } from "./ReviewStep";
import { ConfirmationSuccess } from "./ConfirmationSuccess";

type FieldErrors = Partial<Record<keyof ReservationDetails, string>>;
type SubmitStatus = "idle" | "submitting" | "success" | "error";

function validateStep(
  stepId: string,
  details: ReservationDetails,
): FieldErrors {
  const errors: FieldErrors = {};
  if (stepId === "party") {
    const err = validatePartySize(details.partySize);
    if (err) errors.partySize = err;
  }
  if (stepId === "datetime") {
    const dateErr = validateDate(details.date);
    if (dateErr) errors.date = dateErr;
    const timeErr = validateTime(details.time, details.date);
    if (timeErr) errors.time = timeErr;
  }
  if (stepId === "contact") {
    const nameErr = validateName(details.name);
    if (nameErr) errors.name = nameErr;
    const emailErr = validateEmail(details.email);
    if (emailErr) errors.email = emailErr;
    const phoneErr = validatePhone(details.phone);
    if (phoneErr) errors.phone = phoneErr;
  }
  return errors;
}

export function ReservationFlow() {
  const [stepIndex, setStepIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [details, setDetails] = useState<ReservationDetails>(emptyReservation);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmationId, setConfirmationId] = useState<string | null>(null);

  const currentStep = STEPS[stepIndex];

  function patch(fields: Partial<ReservationDetails>) {
    setDetails((prev) => ({ ...prev, ...fields }));
  }

  function goNext() {
    const stepErrors = validateStep(currentStep.id, details);
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length > 0) return;

    if (currentStep.id === "review") {
      void handleSubmit();
      return;
    }

    setDirection(1);
    setStepIndex((i) => Math.min(i + 1, STEPS.length - 1));
  }

  function goBack() {
    setErrors({});
    setDirection(-1);
    setStepIndex((i) => Math.max(i - 1, 0));
  }

  async function handleSubmit() {
    setStatus("submitting");
    setSubmitError(null);
    try {
      const result = await submitReservation(details);
      setConfirmationId(result.confirmationId);
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong sending your reservation. Please try again.",
      );
    }
  }

  function startOver() {
    setDetails(emptyReservation);
    setErrors({});
    setStatus("idle");
    setSubmitError(null);
    setConfirmationId(null);
    setStepIndex(0);
  }

  if (status === "success" && confirmationId) {
    return (
      <div className="rounded-2xl border border-ink-soft/10 bg-cream p-6 shadow-sm sm:p-10">
        <ConfirmationSuccess
          details={details}
          confirmationId={confirmationId}
          onStartOver={startOver}
        />
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-ink-soft/10 bg-cream p-6 shadow-sm sm:p-10">
      <StepProgress currentIndex={stepIndex} />

      <div className="relative min-h-[280px] overflow-hidden">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={currentStep.id}
            custom={direction}
            initial={{ opacity: 0, x: direction * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -24 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {currentStep.id === "party" && (
              <PartySizeStep
                value={details.partySize}
                onChange={(partySize) => patch({ partySize })}
                error={errors.partySize}
              />
            )}
            {currentStep.id === "datetime" && (
              <DateTimeStep
                date={details.date}
                time={details.time}
                onDateChange={(date) => patch({ date })}
                onTimeChange={(time) => patch({ time })}
                dateError={errors.date}
                timeError={errors.time}
              />
            )}
            {currentStep.id === "contact" && (
              <ContactStep details={details} onChange={patch} errors={errors} />
            )}
            {currentStep.id === "review" && (
              <ReviewStep
                details={details}
                submitting={status === "submitting"}
                submitError={submitError}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <button
          type="button"
          onClick={goBack}
          disabled={stepIndex === 0 || status === "submitting"}
          className="rounded-md px-4 py-2 text-sm font-medium text-ink-soft transition hover:text-ink disabled:opacity-0"
        >
          ← Back
        </button>
        <button
          type="button"
          onClick={goNext}
          disabled={status === "submitting"}
          className="rounded-md bg-rust px-6 py-2.5 text-sm font-semibold text-cream transition hover:bg-rust-dark disabled:opacity-60"
        >
          {currentStep.id === "review"
            ? status === "submitting"
              ? "Confirming…"
              : "Confirm reservation"
            : "Continue →"}
        </button>
      </div>
    </div>
  );
}
