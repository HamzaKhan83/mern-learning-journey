import axios from "axios";
import { useEffect, useState } from "react";

function ProductApiRevision() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // useEffect(() => {
  //   async function fetchProducts() {
  //     try {
  //       const response = await fetch("https://dummyjson.com/products?limit=10");

  //       if (!response.ok) {
  //         throw new Error("Something went wrong.");
  //       }
  //       const data = await response.json();
  //       setProducts(data.products);
  //     } catch (error) {
  //       setError(error.message);
  //     } finally {
  //       setLoading(false);
  //     }
  //   }
  //   fetchProducts();
  // }, []);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await axios.get(
          "https://dummyjson.com/products?limit=10",
        );
        const data = response.data;

        setProducts(data.products);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);
  return (
    <div>
      {loading ? (
        <p>Products are loading</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        products.map((product) => (
          <p key={product.id}>
            {product.title}
            {product.price}
          </p>
        ))
      )}
    </div>
  );
}

export default ProductApiRevision;
