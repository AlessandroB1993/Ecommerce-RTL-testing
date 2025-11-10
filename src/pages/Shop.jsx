import { useEffect, useState } from "react";
import styles from "../styles/Shop.module.css";
import ProductCard from "../components/ProductCard";
import SelectCategory from "../components/SelectCategory";
import SearchByName from "../components/SearchByName";
import { useLoaderData, useNavigation } from "react-router-dom";

export async function productsLoader({ request }) {
  const url = new URL(request.url);
  const category = url.searchParams.get("category") || "All products";

  const res =
    category === "All products"
      ? await fetch("https://fakestoreapi.com/products")
      : await fetch(`https://fakestoreapi.com/products/category/${category}`);

  if (!res.ok) {
    throw new Response("There was an error in getting the products", {
      status: res.status,
      statusText: res.statusText,
    });
  }

  const products = await res.json();

  return { products, category };
}

export function Shop() {
  const [name, setName] = useState("");
  const { products, category } = useLoaderData();
  const navigation = useNavigation();

  const isLoading = navigation.state === "loading";

  const filteredProducts =
    products && name.length > 0
      ? products.filter((p) => p.title.toLowerCase().includes(name))
      : products;

  return (
    <div className={styles["shop-container"]}>
      <div className={styles.filters}>
        <SelectCategory isLoading={isLoading} selectedCategory={category} />
        <SearchByName isLoading={isLoading} setName={setName} />
      </div>

      <ul aria-labelledby="products-heading" className={styles.products}>
        {filteredProducts.map((p) => (
          <ProductCard isLoading={isLoading} key={p.id} product={p} />
        ))}
      </ul>
    </div>
  );
}
