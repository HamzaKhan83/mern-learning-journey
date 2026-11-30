import { useState } from "react";

function ProductFormRevision() {
  const [productName, setProductName] = useState("");
  const [quantity, setQuantity] = useState(0);
  const [price, setPrice] = useState(0);
  const [products, setProducts] = useState([]);

  function handleSubmit(event) {
    event.preventDefault();

    let addedProduct = {
      id: Date.now(),
      name: productName,
      quantity: quantity,
      price: price,
    };

    setProducts((previous) => [...previous, addedProduct]);

    setProductName("");
    setPrice(0);
    setQuantity(0);
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Product Name: </label>
        <input
          type="text"
          value={productName}
          onChange={(event) => setProductName(event.target.value)}
          required
        />

        <label>Quantity: </label>
        <input
          type="number"
          value={quantity}
          onChange={(event) => setQuantity(Number(event.target.value))}
        />

        <label>Price: </label>
        <input
          type="number"
          value={price}
          onChange={(event) => setPrice(Number(event.target.value))}
        />

        <button type="submit">Add</button>
      </form>

      {products.map((product) => (
        <p key={product.id}>
          {" "}
          {product.name} {product.price} {product.quantity}
        </p>
      ))}
    </div>
  );
}

export default ProductFormRevision;
