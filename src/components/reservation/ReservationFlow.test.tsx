import { createElement, type ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "vitest-axe";
import { ReservationFlow } from "./ReservationFlow";

vi.mock("../../lib/reservations", () => ({
  submitReservation: vi
    .fn()
    .mockResolvedValue({ confirmationId: "DEMO-TEST01" }),
}));

// happy-dom doesn't drive real animation frames, which leaves Motion's
// AnimatePresence exit transitions unresolved; swap in plain elements so
// step content mounts and unmounts synchronously in tests.
vi.mock("motion/react", () => {
  const cache = new Map<
    string,
    (props: Record<string, unknown>) => ReactNode
  >();
  // Props Motion adds for animation aren't valid DOM attributes; strip them before spreading.
  const motionOnlyProps = [
    "initial",
    "animate",
    "exit",
    "transition",
    "custom",
  ];
  const passthrough = (tag: string) => {
    const existing = cache.get(tag);
    if (existing) return existing;
    const Component = ({ children, ...rest }: Record<string, unknown>) => {
      const domProps = { ...rest };
      for (const prop of motionOnlyProps) delete domProps[prop];
      return createElement(tag, domProps, children as ReactNode);
    };
    cache.set(tag, Component);
    return Component;
  };
  return {
    AnimatePresence: ({ children }: { children: ReactNode }) => children,
    motion: new Proxy({}, { get: (_target, tag: string) => passthrough(tag) }),
  };
});

// Picks the next open Tuesday so the test doesn't depend on which day it runs.
function nextOpenDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  while (date.getDay() !== 2) {
    date.setDate(date.getDate() + 1);
  }
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;
}

describe("ReservationFlow", () => {
  it("blocks progress until the current step is valid", async () => {
    const user = userEvent.setup();
    const { container } = render(<ReservationFlow />);

    await user.click(screen.getByRole("button", { name: /continue/i }));
    await user.click(screen.getByRole("button", { name: /continue/i }));

    expect(screen.getAllByRole("alert")[0]).toHaveTextContent(/choose a date/i);
    expect(await axe(container)).toHaveNoViolations();
  });

  // Each step mounts different form controls, so axe runs on every one.
  it("walks through the full happy path and shows a confirmation", async () => {
    const user = userEvent.setup();
    const { container } = render(<ReservationFlow />);
    const expectAccessible = async () =>
      expect(await axe(container)).toHaveNoViolations();

    await expectAccessible();

    await user.click(screen.getByRole("button", { name: /continue/i }));

    fireEvent.change(screen.getByLabelText("Date"), {
      target: { value: nextOpenDate() },
    });
    fireEvent.change(screen.getByLabelText("Time"), {
      target: { value: "18:30" },
    });
    await expectAccessible();
    await user.click(screen.getByRole("button", { name: /continue/i }));

    await user.type(screen.getByLabelText("Name"), "Priya Nair");
    await user.type(screen.getByLabelText("Email"), "priya@example.com");
    await user.type(screen.getByLabelText("Phone"), "2035550142");
    await expectAccessible();
    await user.click(screen.getByRole("button", { name: /continue/i }));

    await expectAccessible();
    await user.click(
      screen.getByRole("button", { name: /confirm reservation/i }),
    );

    expect(
      await screen.findByTestId("reservation-confirmed"),
    ).toBeInTheDocument();
    expect(screen.getByText(/DEMO-TEST01/)).toBeInTheDocument();
    await expectAccessible();
  });
});
