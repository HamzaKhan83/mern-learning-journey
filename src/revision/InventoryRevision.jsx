import { useState } from "react";

function InventoryRevision() {
  const initialProducts = [
    { id: 1, name: "Mouse", quantity: 0, price: 1500 },
    { id: 2, name: "Keyboard", quantity: 3, price: 4500 },
    { id: 3, name: "Monitor", quantity: 15, price: 25000 },
    { id: 4, name: "Headphones", quantity: 5, price: 3500 },
    { id: 5, name: "USB Cable", quantity: 20, price: 500 },
  ];

  const [products, setProducts] = useState(initialProducts);

  const total = products.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0,
  );

  function handleFilter(event) {
    const selectedFilter = event.currentTarget.value.trim().toLowerCase();

    const filteredProducts = initialProducts.filter((product) => {
      if (selectedFilter === "all") {
        return true;
      } else if (selectedFilter === "lowstock") {
        return product.quantity > 0 && product.quantity <= 5;
      } else if (selectedFilter === "outofstock") {
        return product.quantity == 0;
      }
    });
    setProducts(filteredProducts);
  }

  return (
    <div>
      <h2>Inventory</h2>
      <h3>Total products: {initialProducts.length}</h3>
      <h4>{total}</h4>

      <h6>Filters</h6>

      <button onClick={handleFilter} value={"all"}>
        All
      </button>

      <button onClick={handleFilter} value={"lowstock"}>
        Low Stock
      </button>

      <button onClick={handleFilter} value={"outofstock"}>
        Out of Stock
      </button>

      {products.length != 0 ? (
        products.map((product) => (
          <p key={product.id}>
            {product.name} {product.quantity} {product.price}
          </p>
        ))
      ) : (
        <p>No products found</p>
      )}
    </div>
  );
}

export default InventoryRevision;
