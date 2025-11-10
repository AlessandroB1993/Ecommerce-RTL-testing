import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import SearchByName from "../src/components/SearchByName";
import userEvent from "@testing-library/user-event";

describe("Search by name", () => {
  it("displays input field", () => {
    render(<SearchByName />);

    expect(screen.getByPlaceholderText("Search by name")).toBeInTheDocument();
  });

  it("setName is called on each input", async () => {
    const mockSetName = vi.fn();
    const user = userEvent.setup();

    render(<SearchByName setName={mockSetName} />);

    const input = screen.getByPlaceholderText("Search by name");

    await user.type(input, "Man");
    expect(mockSetName).toHaveBeenCalledTimes(3);
    expect(mockSetName).toHaveBeenCalledWith("man");
  });

  it("disables the input when isLoading is true", () => {
    render(<SearchByName isLoading={true} setName={() => {}} />);

    const input = screen.getByPlaceholderText(/search by name/i);
    expect(input).toBeDisabled();
  });
});
