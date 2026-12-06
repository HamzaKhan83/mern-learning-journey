// import { Link } from "react-router";

// function Products() {
//   const products = [
//     { id: 1, name: "Mouse", price: 1500 },
//     { id: 2, name: "Keyboard", price: 4500 },
//     { id: 3, name: "Monitor", price: 25000 },
//   ];
//   return (
//     <div>
//       <h1>Products Page</h1>

//       {products.map((product) => (
//         <div key={product.id}>
//           <p>
//             {product.name} {product.price}
//           </p>

//           <Link to={`/products/${product.id}`}>Product Details</Link>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default Products;

import { useSearchParams } from "react-router";

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  function electronicsSelected() {
    setSearchParams((previous) => {
      const updated = new URLSearchParams(previous);
      updated.set("category", "Electronics");
      return updated;
    });
  }

  function clothingSelected() {
    setSearchParams((previous) => {
      const updated = new URLSearchParams(previous);
      updated.set("category", "clothing");
      return updated;
    });
  }

  function lessPrice() {
    setSearchParams((previous) => {
      const updated = new URLSearchParams(previous);
      updated.set("sort", "less");
      return updated;
    });
  }

  function abovePrice() {
    setSearchParams((previous) => {
      const updated = new URLSearchParams(previous);
      updated.set("sort", "above");
      return updated;
    });
  }

  function cheapElectronics() {
    setSearchParams((previous) => {
      const updated = new URLSearchParams(previous);
      updated.set("sort", "less");
      updated.set("category", "Electronics");
      return updated;
    });
  }

  const sort = searchParams.get("sort");
  const category = searchParams.get("category");

  return (
    <div>
      <h1>Products</h1>
      <h3>Category = {category || "All Categories"}</h3>
      <h3>Sort = {sort || "Unsorted"}</h3>
      <button onClick={electronicsSelected}>Electronics</button>
      <button onClick={clothingSelected}>Clothing</button>
      <button onClick={lessPrice}>Price less than 1000</button>
      <button onClick={abovePrice}>Price above than 1000</button>
      <button onClick={cheapElectronics}>Electronics less than 1000</button>
    </div>
  );
}

export default Products;
