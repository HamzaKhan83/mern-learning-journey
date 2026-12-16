// import Navbar from "./components/NavBar";
// import Sidebar from "./components/SideBar";
// import DashboardCard from "./components/DashboardCard";
import "./App.css";
import NotFound from "./revision/NotFound";
import AppDemo from "./revision/PropDrilling";
import RefDemo from "./revision/RefDemo";
// import Inventory from "./components/Inventory";
// import ProductForm from "./components/ProductForm";
// import EffectDemo from "./components/EffectDemo";
// import Timer from "./components/Timer";
// import TitleTracker from "./components/TitleTracker";

// import InventoryRevision from "./revision/InventoryRevision";

// function App() {
//   return (
//     <div>
//       <Navbar />

//       <div className="mainBody">
//         <Sidebar />

//         <main>
//           <h1>Dashboard</h1>
//           <div className="cardDiv">
//             <DashboardCard
//               title="Total Products"
//               number={200}
//               description="Products in Inventory"
//               productName="Mouse"
//             />

//             <DashboardCard
//               title="Total Orders"
//               number={45}
//               description="Orders Received"
//               productName="Keyboard"
//             />

//             <DashboardCard
//               title="Low Stock Items"
//               number={7}
//               description="Items requiring restocking"
//               productName="LCD"
//             />

//             <DashboardCard
//               title="Total Revenue"
//               number={2500000}
//               description="Revenue Generated"
//               productName="kkk"
//             />
//           </div>
//           <Inventory />
//           <ProductForm />
//           <EffectDemo />
//           <Timer />
//           <TitleTracker />
//           <InventoryRevision />
//         </main>
//       </div>
//     </div>
//   );
// }

// export default App;
// import { Link } from "react-router";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./revision/Home";
import Products from "./revision/Products";
import Orders from "./revision/Orders";
import ProductDetails from "./revision/ProductDetails";
import DashboardLayout from "./revision/DashboardLayout";

function App() {
  return (
    <BrowserRouter>
      {/* <nav>
        <Link to="/" className="link">
          Home
        </Link>
        <Link to="/products" className="link">
          Products
        </Link>
        <Link to="/orders" className="link">
          Orders
        </Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/products/:id" element={<ProductDetails />}></Route>
      </Routes> */}

      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route path="products" element={<Products />} />
          <Route path="orders" element={<Orders />}></Route>
          <Route index element={<Home />}></Route>
          <Route path="products/:id" element={<ProductDetails />}></Route>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <AppDemo />

      <RefDemo />
    </BrowserRouter>
  );
}

export default App;
