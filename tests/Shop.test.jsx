import { render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Shop } from "../src/pages/Shop";
import {
  createMemoryRouter,
  MemoryRouter,
  RouterProvider,
} from "react-router-dom";
import userEvent from "@testing-library/user-event";
import ErrorPage from "../src/pages/ErrorPage";

const mockProducts = [
  {
    id: 1,
    title: "Zelda",
    price: 9.99,
    rating: { rate: 4.5, count: 120 },
    image: "http://example.com/img.jpg",
    category: "electronics",
  },
  {
    id: 2,
    title: "Mario",
    price: 9.99,
    rating: { rate: 3.5, count: 100 },
    image: "http://example.com/img.jpg",
    category: "men",
  },
];

function renderShopWithLoader(loader) {
  const routes = [
    { path: "/shop", element: <Shop />, errorElement: <ErrorPage />, loader },
  ];
  const router = createMemoryRouter(routes, { initialEntries: ["/shop"] });
  render(<RouterProvider router={router} />);
}

// Mock the child components
const mockProductCard = vi.fn();
const mockSelectCategory = vi.fn();
vi.mock("../src/components/ProductCard.jsx", () => ({
  default: ({ product }) => {
    mockProductCard(product);
    return <li>{product.title}</li>;
  },
}));
vi.mock("../src/components/SelectCategory.jsx", () => ({
  default: () => {
    mockSelectCategory();
    return <div>MockSelectCategory</div>;
  },
}));

/// TESTS ///
describe("Shop page renders correctly", () => {
  it("shows loading then renders content", async () => {
    renderShopWithLoader(
      () =>
        new Promise((res) =>
          setTimeout(() => res({ products: mockProducts }), 10)
        )
    );

    await waitFor(() => {
      expect(screen.getByRole("list")).toBeInTheDocument();
    });

    expect(mockProductCard).toHaveBeenCalledTimes(2);
    expect(mockSelectCategory).toHaveBeenCalledTimes(1);
  });

  it("filters products based on search input", async () => {
    const user = userEvent.setup();

    renderShopWithLoader(async () =>
      Promise.resolve({ products: mockProducts, category: "All products" })
    );

    await waitFor(() => {
      expect(screen.getByRole("list")).toBeInTheDocument();
    });

    expect(screen.getByText("Zelda")).toBeInTheDocument();
    expect(screen.getByText("Mario")).toBeInTheDocument();

    const input = screen.getByPlaceholderText(/search by name/i);
    await user.type(input, "zel");

    await waitFor(() => {
      expect(screen.getByText("Zelda")).toBeInTheDocument();
      expect(screen.queryByText("Mario")).not.toBeInTheDocument();
    });
  });

  // This test ensures the custom ErrorPage is rendered when the loader fails.
  it("shows error message when products are not found", async () => {
    renderShopWithLoader(async () => {
      throw new Response("Loader failed", { status: 500 });
    });

    await waitFor(() => {
      expect(
        screen.getByText("Sorry, an unexpected error has occurred.")
      ).toBeInTheDocument();
    });
  });
});

/////////////
/// NOTES ///
/////////////

// Partial mock of react-router-dom
// vi.mock("react-router-dom", async () => {
//   const actual = await vi.importActual("react-router-dom");

// we make useOutletContext a fn that returns an object with the property we actually use
// in the component, in this case a fn that we mock. Careful to not overwrite exports
// like (Link, NavLink, useParams) of the library we mock, for this we use partial mock.
//   return {
//     ...actual,
//     useOutletContext: () => ({
//       setCart: vi.fn(),
//     }),
//   };
// });
