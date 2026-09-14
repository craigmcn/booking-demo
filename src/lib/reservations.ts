import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { getDb } from "./firebase";
import type { ReservationDetails } from "../types";

export interface ReservationResult {
  confirmationId: string;
}

/**
 * Writes a reservation to the `reservations` Firestore collection.
 *
 * VITE_USE_RESERVATION_STUB skips the real network call so the app (and its
 * Playwright e2e test) can demo the full happy path without a live Firebase
 * project — see README.md for how to wire up real credentials.
 */
export async function submitReservation(
  details: ReservationDetails,
): Promise<ReservationResult> {
  if (import.meta.env.VITE_USE_RESERVATION_STUB === "true") {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return {
      confirmationId:
        "DEMO-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
    };
  }

  const db = getDb();
  const docRef = await addDoc(collection(db, "reservations"), {
    ...details,
    createdAt: serverTimestamp(),
  });
  return { confirmationId: docRef.id };
}
