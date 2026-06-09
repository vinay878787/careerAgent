import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Home", () => {
  it("renders the career update assistant", () => {
    render(<Home />);

    expect(screen.getByRole("heading", { name: /career update assistant/i })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /career update/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /generate/i })).toBeDisabled();
    expect(screen.getByRole("checkbox", { name: /resume/i })).toBeChecked();
    expect(screen.getByRole("checkbox", { name: /linkedin/i })).toBeChecked();
  });
});
