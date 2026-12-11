import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import App from "./App";

describe("App", () => {
  it("has no detectable accessibility violations", async () => {
    const { container } = render(<App />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("renders the restaurant name and the reservation flow entry point", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", { name: "Tomlin's", level: 1 }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /reserve a table/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /how many of you/i }),
    ).toBeInTheDocument();
  });
});
