import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App", () => {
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
