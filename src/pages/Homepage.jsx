import { Link } from "react-router-dom";
import NavBar from "../components/NavBar";
import styles from "../styles/Homepage.module.css";

export function Homepage() {
  return (
    <div className={styles.homepage}>
      <div className={styles["container"]}>
        <h1>Shop and go!</h1>
        <p>Make your shopping on the fly!</p>
      </div>

      <Link className={styles["shop-btn"]} to="/shop">
        Shop!
      </Link>

      <img
        className={styles["bg-image"]}
        src="homepage-bg.jpg"
        alt="background image"
      />
    </div>
  );
}
