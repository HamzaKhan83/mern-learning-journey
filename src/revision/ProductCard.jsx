function ProductCard({
  productName = "undefined",
  description = "No description added!",
  price = 0,
  quantity = 0,
  status = "out of stock",
  children,
}) {
  if (quantity <= 0) {
    status = "out of stock";
  } else if (quantity < 5) {
    status = "Low Stock";
  } else {
    status = "In Stock";
  }

  return (
    <div>
      <h2>{productName}</h2>
      <h3>{description}</h3>
      <h4>{price}</h4>
      <h5>{status}</h5>
      {children}
    </div>
  );
}

export default ProductCard;
