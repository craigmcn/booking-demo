import { describe, expect, it } from "vitest";
import {
  validateDate,
  validateEmail,
  validateName,
  validatePartySize,
  validatePhone,
  validateTime,
} from "./validation";

describe("validatePartySize", () => {
  it("rejects zero or negative sizes", () => {
    expect(validatePartySize(0)).toMatch(/at least 1/);
    expect(validatePartySize(-2)).toMatch(/at least 1/);
  });

  it("rejects non-integer sizes", () => {
    expect(validatePartySize(2.5)).toMatch(/at least 1/);
  });

  it("rejects parties larger than the max", () => {
    expect(validatePartySize(11, 10)).toMatch(/call us directly/);
  });

  it("accepts sizes within range", () => {
    expect(validatePartySize(1)).toBeNull();
    expect(validatePartySize(10, 10)).toBeNull();
  });
});

describe("validateDate", () => {
  // A fixed Wednesday, so day-of-week assertions below are stable.
  const wednesday = new Date(2026, 8, 16);

  it("rejects an empty date", () => {
    expect(validateDate("", wednesday)).toMatch(/choose a date/);
  });

  it("rejects a malformed date", () => {
    expect(validateDate("not-a-date", wednesday)).toMatch(/valid date/);
  });

  it("rejects a date in the past", () => {
    expect(validateDate("2026-09-15", wednesday)).toMatch(/already passed/);
  });

  it("accepts today", () => {
    expect(validateDate("2026-09-16", wednesday)).toBeNull();
  });

  it("rejects Mondays, since the restaurant is closed", () => {
    // 2026-09-21 is a Monday.
    expect(validateDate("2026-09-21", wednesday)).toMatch(/closed on Mondays/);
  });

  it("accepts a future Tuesday", () => {
    expect(validateDate("2026-09-22", wednesday)).toBeNull();
  });
});

describe("validateTime", () => {
  it("rejects an empty time", () => {
    expect(validateTime("", "2026-09-22")).toMatch(/choose a time/);
  });

  it("rejects a time before opening", () => {
    expect(validateTime("16:00", "2026-09-22")).toMatch(/between/);
  });

  it("rejects a time after last seating", () => {
    // Tuesday closes at 10pm, so last seating is 9pm.
    expect(validateTime("21:30", "2026-09-22")).toMatch(/between/);
  });

  it("accepts a time within the window", () => {
    expect(validateTime("18:30", "2026-09-22")).toBeNull();
  });

  it("accepts the later Friday window", () => {
    // 2026-09-25 is a Friday, closing at 11pm (last seating 10pm).
    expect(validateTime("22:00", "2026-09-25")).toBeNull();
  });
});

describe("validateName", () => {
  it("rejects blank names", () => {
    expect(validateName("  ")).toMatch(/tell us your name/);
  });

  it("rejects single-character names", () => {
    expect(validateName("A")).toMatch(/too short/);
  });

  it("accepts a real name", () => {
    expect(validateName("Priya Nair")).toBeNull();
  });
});

describe("validateEmail", () => {
  it("rejects blank email", () => {
    expect(validateEmail("")).toMatch(/add an email/);
  });

  it("rejects malformed email", () => {
    expect(validateEmail("not-an-email")).toMatch(/doesn't look right/);
  });

  it("accepts a valid email", () => {
    expect(validateEmail("priya@example.com")).toBeNull();
  });
});

describe("validatePhone", () => {
  it("rejects blank phone", () => {
    expect(validatePhone("")).toMatch(/add a phone/);
  });

  it("rejects too-short input", () => {
    expect(validatePhone("123")).toMatch(/doesn't look right/);
  });

  it("accepts a formatted US number", () => {
    expect(validatePhone("(203) 555-0142")).toBeNull();
  });

  it("accepts a plain digit string", () => {
    expect(validatePhone("2035550142")).toBeNull();
  });
});
