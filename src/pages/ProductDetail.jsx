import {
  useLoaderData,
  useNavigation,
  useOutletContext,
} from "react-router-dom";
import styles from "../styles/ProductDetail.module.css";

export async function productDetailsLoader({ params }) {
  const res = await fetch(
    `https://fakestoreapi.com/products/${params.productId}`
  );

  if (!res.ok) {
    throw new Response("Something went wrong in getting product's details");
  }

  return res.json();
}

export function ProductDetail() {
  const { cart, setCart } = useOutletContext();
  const product = useLoaderData();
  const navigation = useNavigation();

  const isLoading = navigation.state === "loading";
  const isInCart =
    product && cart.some((p) => Number(product.id) === p.id) ? true : false;

  function handleAddToCart() {
    if (isInCart) return;

    product.quantity = 1;
    setCart((prev) => [...prev, product]);
  }

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className={styles.container}>
      <h2>{product.title}</h2>
      <div className={styles["img-container"]}>
        <img src={product.image} alt="product image" />
      </div>
      <p className={styles.description}>{product.description}</p>
      <div className={styles.stats}>
        <span className={styles.price}>{product.price}€</span>
        <p>
          {product.rating.rate}/5{" "}
          <span className={styles.reviews}>
            ({product.rating.count} reviews)
          </span>
        </p>
      </div>
      {isInCart && (
        <p className={styles["is-in-cart"]}>
          This item is already in the cart.
        </p>
      )}

      {isInCart ? (
        <button
          onClick={() =>
            setCart((prev) => prev.filter((p) => p.id !== Number(product.id)))
          }
        >
          Remove from cart
        </button>
      ) : (
        <button onClick={handleAddToCart}>Add to Cart</button>
      )}
    </div>
  );
}
