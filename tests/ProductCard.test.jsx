import { render, screen } from "@testing-library/react";
import ProductCard from "../src/components/ProductCard";
import { expect, it, vi } from "vitest";
import { MemoryRouter, Outlet } from "react-router-dom";
import userEvent from "@testing-library/user-event";

const mockProduct = {
  id: 9,
  title: "Test Product Name",
  price: 64,
  description: "Lorem ipsum",
  category: "electronics",
  image: "https://fakeimage.url/test.png",
  rating: { rate: 4, count: 200 },
};

const mockSetCart = vi.fn();
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useOutletContext: () => ({
      setCart: mockSetCart,
      cart: [],
    }),
  };
});

function Wrapper({ children }) {
  return <MemoryRouter>{children}</MemoryRouter>;
}

it("change button text when clicked", async () => {
  const user = userEvent.setup();

  render(<ProductCard product={mockProduct} />, { wrapper: Wrapper });

  const button = screen.getByRole("button", { name: /add to cart/i });
  await user.click(button);

  expect(mockSetCart).toHaveBeenCalled();
  expect(button.textContent).toBe("Remove from cart");

  await user.click(button);
  expect(button.textContent).toBe("Add to cart");
});
