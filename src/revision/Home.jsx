import { useNavigate } from "react-router";

function Home() {
  const navigate = useNavigate();

  function goToProducts() {
    navigate("/products");
  }

  return (
    <div>
      <h1>Welcome to StockPilot Dashboard</h1>
      <button onClick={goToProducts}>Go to Products</button>
    </div>
  );
}

export default Home;
