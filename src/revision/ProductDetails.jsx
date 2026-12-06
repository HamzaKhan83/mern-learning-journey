import { useParams } from "react-router";
function ProductDetails() {
  const products = [
    { id: 1, name: "Mouse", price: 1500 },
    { id: 2, name: "Keyboard", price: 4500 },
    { id: 3, name: "Monitor", price: 25000 },
  ];

  const { id } = useParams();

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return <h2>No product found.</h2>;
  }
  return (
    <div>
      <h1>Product Details</h1>
      <p>
        {product.name} {product.price}
      </p>
    </div>
  );
}

export default ProductDetails;
