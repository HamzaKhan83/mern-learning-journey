import { Outlet, NavLink } from "react-router";
//import { Link } from "react-router";

function DashboardLayout() {
  return (
    <div>
      <h3>StockPilot Dashboard</h3>

      {/* <nav>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/orders">Orders</Link>
      </nav> */}

      <nav>
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/orders" end>
          Orders
        </NavLink>
      </nav>

      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;
