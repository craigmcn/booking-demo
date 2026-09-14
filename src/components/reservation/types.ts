export type StepId = "party" | "datetime" | "contact" | "review";

export const STEPS: { id: StepId; label: string }[] = [
  { id: "party", label: "Party" },
  { id: "datetime", label: "Date & time" },
  { id: "contact", label: "Contact" },
  { id: "review", label: "Confirm" },
];
