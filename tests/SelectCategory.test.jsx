import { describe, expect, it, vi } from "vitest";
import SelectCategory from "../src/components/SelectCategory";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";

const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

const categories = ["electronics", "men"];

fetch = vi.fn(() =>
  Promise.resolve({ ok: true, json: () => Promise.resolve(categories) })
);

describe("Select category", () => {
  it("should correctly set All products as default option", () => {
    render(
      <MemoryRouter>
        <SelectCategory selectedCategory={"All products"} isLoading={false} />
      </MemoryRouter>
    );

    expect(screen.getByRole("option", { name: "All products" }).selected).toBe(
      true
    );
  });

  it("should display the correct number of options after the fetch", async () => {
    render(
      <MemoryRouter>
        <SelectCategory selectedCategory={"All products"} isLoading={false} />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.getAllByRole("option").length).toBeGreaterThan(1)
    );

    expect(screen.getAllByRole("option").length).toBe(3);
  });

  it("should allow user to change category", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <SelectCategory selectedCategory={"All products"} isLoading={false} />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.getAllByRole("option").length).toBeGreaterThan(1)
    );

    await user.selectOptions(
      screen.getByRole("combobox"),
      screen.getByRole("option", { name: "men" })
    );

    expect(mockNavigate).toHaveBeenCalledWith("?category=men");
  });

  it("select is disabled when isLoading is true", () => {
    render(
      <MemoryRouter>
        <SelectCategory selectedCategory={"All products"} isLoading={true} />
      </MemoryRouter>
    );

    expect(screen.getByRole("combobox")).toBeDisabled();
  });
});
