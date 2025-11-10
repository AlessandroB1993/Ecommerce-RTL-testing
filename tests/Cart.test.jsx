import { render, screen } from "@testing-library/react";
import { createRoutesStub, Outlet } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { Cart } from "../src/pages/Cart";
import userEvent from "@testing-library/user-event";
import React from "react";

// // ALTERNATIVE WITHOUT STUB
// function renderWithOutletContext(UI, { initialState, route = "/cart" } = {}) {
//   function Wrapper() {
//     const [cart, setCart] = useState(initialState);

//     return (
//       <MemoryRouter initialEntries={[route]}>
//         <Routes>
//           <Route path="/" element={<Outlet context={{ cart, setCart }} />}>
//             <Route path={route} element={UI} />
//           </Route>
//         </Routes>
//       </MemoryRouter>
//     );
//   }

//   return render(<Wrapper />);
// }

// it("renders cart items when not empty", () => {
// function TestComponent() {
//   const [cart, setCart] = useState([
//     { id: 1, title: "Test product", price: 10, quantity: 2 },
//   ]);
//   return <Outlet context={{ cart, setCart }} />;
// }

// render(
//   <MemoryRouter initialEntries={["/cart"]}>
//     <Routes>
//       <Route path="/" element={<TestComponent />}>
//         <Route path="/cart" element={<Cart />} />
//       </Route>
//     </Routes>
//   </MemoryRouter>
// );

//   renderWithOutletContext(<Cart />, {
//     initialState: [{ id: 1, title: "Test product", price: 10, quantity: 2 }],
//     route: "/cart",
//   });

//   expect(screen.getByLabelText("cart-container")).toBeInTheDocument();
//   expect(screen.getByText(/Test product/i)).toBeInTheDocument();
//   expect(screen.getByText(/Quantity: 2/i)).toBeInTheDocument();
//   expect(screen.getByText(/Total Price: 20€/i)).toBeInTheDocument();
// });

function renderCartWithContext(initialCart = []) {
  function ContextWrapper() {
    const [cart, setCart] = React.useState(initialCart);
    return (
      <Outlet
        context={{
          cart,
          setCart,
        }}
      />
    );
  }

  const Stub = createRoutesStub([
    {
      path: "/",
      Component: ContextWrapper,
      children: [
        {
          path: "/cart",
          Component: Cart,
        },
      ],
    },
  ]);

  return render(<Stub initialEntries={["/cart"]} />);
}

describe("Cart page", () => {
  it("if cart is empty, displays paragraph and not cart content", () => {
    renderCartWithContext([]);

    expect(screen.getByTestId("empty-cart")).toBeInTheDocument();
    expect(screen.queryByLabelText("cart-container")).not.toBeInTheDocument();
  });

  it("renders cart items when not empty", () => {
    renderCartWithContext([
      { id: 1, title: "Test product", price: 10, quantity: 2 },
    ]);

    expect(screen.getByLabelText("cart-container")).toBeInTheDocument();
    expect(screen.getByText(/Test product/i)).toBeInTheDocument();
    expect(screen.getByText(/x2/i)).toBeInTheDocument();
    expect(screen.getByText(/20€/i)).toBeInTheDocument();
  });

  it("increase button works as expected", async () => {
    const user = userEvent.setup();

    renderCartWithContext([
      { id: 1, title: "Test product", price: 10, quantity: 1 },
    ]);

    const quantity = screen.getByTestId("quantity");
    const increaseBtn = screen.getByRole("button", { name: "+" });

    expect(quantity).toHaveTextContent(1);
    await user.click(increaseBtn);
    expect(quantity).toHaveTextContent(2);
  });

  it("decrease quantity if quantity is greater than 1", async () => {
    const user = userEvent.setup();

    renderCartWithContext([
      { id: 1, title: "Test product", price: 10, quantity: 2 },
    ]);

    const quantity = screen.getByTestId("quantity");
    const decreaseBtn = screen.getByRole("button", { name: "-" });

    expect(quantity).toHaveTextContent(2);
    await user.click(decreaseBtn);
    expect(quantity).toHaveTextContent(1);
    expect(decreaseBtn).toHaveTextContent("Remove");
  });

  it("if quantity is 1, decrease button removes item from cart", async () => {
    const user = userEvent.setup();

    renderCartWithContext([
      { id: 1, title: "Test product", price: 10, quantity: 1 },
    ]);

    const quantity = screen.getByTestId("quantity");
    const decreaseBtn = screen.getByRole("button", { name: "Remove" });

    expect(quantity).toHaveTextContent(1);
    await user.click(decreaseBtn);
    expect(screen.getByTestId("empty-cart")).toBeInTheDocument();
    expect(screen.queryByLabelText("cart-container")).not.toBeInTheDocument();
  });
});
