import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";
import { useState } from "react";

export function Root() {
  const [cart, setCart] = useState([]);

  return (
    <>
      <NavBar cart={cart} />
      <div className="app">
        <Outlet context={{ cart, setCart }} />
      </div>
    </>
  );
}
