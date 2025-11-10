import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SelectCategory({ selectedCategory, isLoading }) {
  const [categories, setCategories] = useState(["All products"]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products/categories");

        if (!res.ok) throw new Error(`Something went wrong: ${res.status}`);

        const data = await res.json();
        setCategories(() => ["All products", ...data]);
      } catch (err) {
        console.error(err.message);
      }
    };

    fetchCategories();
  }, []);

  return (
    <select
      disabled={isLoading}
      value={selectedCategory}
      onChange={(e) => {
        navigate(`?category=${e.target.value}`);
      }}
    >
      {categories.map((c) => (
        <option key={c} value={c}>
          {c}
        </option>
      ))}
    </select>
  );
}
