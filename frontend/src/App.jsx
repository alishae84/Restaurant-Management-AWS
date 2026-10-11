import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navigation from "./components/Navbar";
import AdminLayout from "./admin/AdminLayout";
import AdminRoute from "./admin/AdminRoute";

// Customer Pages
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Categories from "./pages/Categories";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import PlaceOrder from "./pages/PlaceOrder";
import MyOrders from "./pages/MyOrders";

// Admin Pages
import Dashboard from "./admin/Dashboard";
import ManageMenu from "./admin/ManageMenu";
import ManageCategories from "./admin/ManageCategories";
import ManageOrders from "./admin/ManageOrders";
import ManageUsers from "./admin/ManageUsers";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= CUSTOMER ================= */}

        <Route element={<Navigation />}>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/place-order" element={<PlaceOrder />} />
          <Route path="/my-orders" element={<MyOrders />} />
        </Route>


        {/* ================= ADMIN ================= */}

        <Route element={<AdminRoute />}>
          
          <Route path="/admin" element={<AdminLayout />}>
            
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="menu" element={<ManageMenu />} />
            <Route path="categories" element={<ManageCategories />} />
            <Route path="orders" element={<ManageOrders />} />
            <Route path="users" element={<ManageUsers />} />

          </Route>

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;