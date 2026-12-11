import type { ReservationDetails } from "../types";

// Shared by the contact form's maxLengths and firestore.rules' size() caps;
// src/firestoreRules.test.ts fails if the two drift apart.
export const FIELD_MAX_LENGTH = {
  name: 100,
  email: 254,
  phone: 30,
  notes: 500,
} as const satisfies Partial<Record<keyof ReservationDetails, number>>;
