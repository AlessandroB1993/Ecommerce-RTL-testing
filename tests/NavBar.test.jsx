import { describe, expect, it } from "vitest";
import NavBar from "../src/components/NavBar";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

const mockedCart = [{ product: 1 }, { product: 2 }];

describe("Navbar tests", () => {
  it("Nav element is rendered", () => {
    render(
      <MemoryRouter>
        <NavBar cart={mockedCart} />
      </MemoryRouter>
    );

    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });

  it("if cart is empty, span is not displayed", () => {
    render(
      <MemoryRouter>
        <NavBar />
      </MemoryRouter>
    );

    expect(screen.getByText("Cart")).toBeInTheDocument();
    expect(screen.queryByTestId("cart-quantity")).not.toBeInTheDocument();
  });

  it("Cart link displays exact number of products in the cart", () => {
    render(
      <MemoryRouter>
        <NavBar cart={mockedCart} />
      </MemoryRouter>
    );

    const span = screen.getByTestId("cart-quantity");
    expect(span).toHaveTextContent("2");
  });

  it("links have correct href values", () => {
    render(
      <MemoryRouter>
        <NavBar />
      </MemoryRouter>
    );

    const links = screen.getAllByRole("link");
    const hrefs = links.map((link) => link.getAttribute("href"));

    expect(hrefs).toEqual(["/", "/shop", "/cart"]);
  });

  it("applies active class to the link that matches the current route", () => {
    render(
      <MemoryRouter initialEntries={["/cart"]}>
        <NavBar />
      </MemoryRouter>
    );

    const cartLink = screen.getByText("Cart");
    expect(cartLink.className).toMatch(/active/);
  });
});
