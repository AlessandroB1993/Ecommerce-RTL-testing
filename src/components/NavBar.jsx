import { NavLink } from "react-router-dom";
import styles from "../styles/NavBar.module.css";

export default function NavBar({ cart = [] }) {
  return (
    <nav className={styles.navbar}>
      {/* <h1 className={styles["shop-name"]}>Shop and go!</h1> */}
      <div className={styles.container}>
        <NavLink
          className={({ isActive }) => (isActive ? styles.active : "")}
          to="/"
        >
          Homepage
        </NavLink>
        <NavLink
          className={({ isActive }) => (isActive ? styles.active : "")}
          to="/shop"
        >
          Shop
        </NavLink>
        <NavLink
          className={({ isActive }) => (isActive ? styles.active : "")}
          to="/cart"
        >
          Cart{" "}
          {cart.length > 0 && (
            <span data-testid="cart-quantity">{cart.length}</span>
          )}
        </NavLink>
      </div>
    </nav>
  );
}
