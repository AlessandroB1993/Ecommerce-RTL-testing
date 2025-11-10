import { useState } from "react";
import styles from "../styles/ProductCard.module.css";
import { Link, useOutletContext } from "react-router-dom";

export default function ProductCard({ product, isLoading }) {
  const { cart, setCart } = useOutletContext();
  const [isInCart, setIsInCart] = useState(
    cart?.some((p) => p.id === product.id) || false
  );

  function handleClick(id) {
    if (!isInCart) {
      product.quantity = 1;
      setCart((prev) => [...prev, product]);
    } else {
      setCart((prev) => prev.filter((product) => product.id !== id));
    }

    setIsInCart((prev) => !prev);
  }

  return (
    <li className={`${styles.card} ${isLoading ? styles.loading : ""}`}>
      <Link to={`details/${product.id}`}>
        <div>
          <div className={styles["img-container"]}>
            <img src={product.image} />
          </div>

          <p className="bold">
            {product.title.length > 35
              ? product.title.slice(0, 40) + "..."
              : product.title}
          </p>
          <p>Price: {product.price}€</p>
          <p>
            Rating: {product.rating.rate}/5 ({product.rating.count} reviews)
          </p>
        </div>
      </Link>
      <button disabled={isLoading} onClick={() => handleClick(product.id)}>
        {isInCart ? "Remove from cart" : "Add to cart"}
      </button>
    </li>
  );
}
