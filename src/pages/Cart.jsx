import { Link, useOutletContext } from "react-router-dom";
import styles from "../styles/Cart.module.css";

export function Cart() {
  const { cart, setCart } = useOutletContext();

  const totalPrice =
    cart?.reduce((acc, cur) => {
      return (acc += cur.price * cur.quantity);
    }, 0) || 0;

  function removeFromCart(productId) {
    setCart((prev) => prev.filter((p) => p.id !== productId));
  }

  function handleIncrease(productId) {
    const product = cart.find((product) => product.id === productId);

    if (!product) return;

    setCart((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, quantity: p.quantity + 1 } : p
      )
    );
  }

  function handleDecrease(productId) {
    const product = cart.find((product) => product.id === productId);

    if (!product) return;

    if (product.quantity < 2) {
      removeFromCart(productId);
    }

    setCart((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, quantity: p.quantity - 1 } : p
      )
    );
  }

  if (!cart || cart.length === 0)
    return (
      <p data-testid="empty-cart">
        Your cart is empty 😟. Start by selecting some products from the{" "}
        <Link to="/shop">Shop page</Link>
      </p>
    );

  return (
    <div aria-label="cart-container" className={styles["cart-container"]}>
      <h2>Your cart 🛒</h2>
      <ul>
        {cart &&
          cart.map((product) => (
            <li key={product.id} className={styles.item}>
              <div className={styles["item-detail"]}>
                <Link to={`/shop/details/${product.id}`}>{product.title}</Link>
                <p className={styles.description}>
                  <i>{product.description}</i>
                </p>
                <span data-testid="quantity" className={styles.quantity}>
                  x{product.quantity}
                </span>
                <p className={styles.price}>
                  Price:{" "}
                  <span>
                    {product.price * product.quantity || product.price}€
                  </span>
                </p>
              </div>

              <div className={styles["btn-container"]}>
                <div className={styles.decrease}>
                  <button onClick={() => handleDecrease(product.id)}>
                    {product.quantity === 1 ? "Remove" : "-"}
                  </button>
                </div>
                <button
                  className={styles.increase}
                  onClick={() => handleIncrease(product.id)}
                >
                  +
                </button>
              </div>
            </li>
          ))}
      </ul>

      <div className={styles.total}>
        <p>
          Pay <span>{Number(totalPrice).toFixed(2)}€</span>
        </p>
      </div>
    </div>
  );
}
