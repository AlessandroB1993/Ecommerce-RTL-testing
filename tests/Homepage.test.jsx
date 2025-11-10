import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Homepage } from "../src/pages/Homepage";
import { MemoryRouter } from "react-router-dom";

describe("Homepage snapshot", () => {
  it("matches the previous snapshot", () => {
    const { asFragment } = render(
      <MemoryRouter>
        <Homepage />
      </MemoryRouter>
    );
    expect(asFragment()).toMatchSnapshot();
  });
});

describe("Homepage is rendered as expected", () => {
  it("renders the expected content", () => {
    render(
      <MemoryRouter>
        <Homepage />
      </MemoryRouter>
    );

    const heading = screen.getByRole("heading", { level: 1 });
    const para = screen.getByText("Make your shopping on the fly!");
    const bgImage = screen.getByAltText("background image");

    expect(heading).toBeInTheDocument();
    expect(para).toBeInTheDocument();
    expect(bgImage).toBeInTheDocument();
  });
});
