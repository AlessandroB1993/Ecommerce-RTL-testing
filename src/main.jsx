import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Root } from "./pages/Root.jsx";
import { Homepage } from "./pages/Homepage.jsx";
import { Shop, productsLoader } from "./pages/Shop.jsx";
import { Cart } from "./pages/Cart.jsx";
import { ProductDetail, productDetailsLoader } from "./pages/ProductDetail.jsx";
import ErrorPage from "./pages/ErrorPage.jsx";
import "./styles/index.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage rootError={true} />,
    children: [
      {
        errorElement: <ErrorPage />,
        children: [
          { path: "/", element: <Homepage /> },
          { path: "/shop", element: <Shop />, loader: productsLoader },
          { path: "/cart", element: <Cart /> },
          {
            path: "/shop/details/:productId",
            element: <ProductDetail />,
            loader: productDetailsLoader,
          },
        ],
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
