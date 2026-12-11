import { describe, expect, it } from "vitest";
import rules from "../firestore.rules?raw";
import { FIELD_MAX_LENGTH } from "./data/reservationLimits";
import { restaurant } from "./data/restaurant";
import { emptyReservation } from "./types";

// firestore.rules is the only server-side guard on browser writes, so it must
// accept everything the form can send; this catches the two drifting apart.
describe("firestore.rules", () => {
  it("requires exactly the reservation fields plus createdAt", () => {
    const keyList = (fn: string) =>
      rules
        .match(new RegExp(`keys\\(\\)\\.${fn}\\(\\[([^\\]]*)\\]\\)`))?.[1]
        .match(/'([^']+)'/g)
        ?.map((key) => key.slice(1, -1))
        .sort();
    const expected = [...Object.keys(emptyReservation), "createdAt"].sort();

    expect(keyList("hasOnly")).toEqual(expected);
    expect(keyList("hasAll")).toEqual(expected);
  });

  it("caps party size at the restaurant's maximum", () => {
    expect(rules).toContain(`r.partySize <= ${restaurant.maxPartySize}`);
  });

  it.each(Object.entries(FIELD_MAX_LENGTH))(
    "caps %s at the form's maxLength (%i)",
    (field, max) => {
      expect(rules).toMatch(
        new RegExp(`r\\.${field}\\.size\\(\\) <= ${max}\\b`),
      );
    },
  );
});
