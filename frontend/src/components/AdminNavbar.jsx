import { Link } from "react-router-dom";
import "./AdminNavbar.css";

function AdminNavbar() {
  return (
    <nav className="admin-navbar">
      <div className="admin-logo">
        <h2>Admin Panel</h2>
      </div>

      <div className="admin-links">
        <Link to="/admin/dashboard">Dashboard</Link>
        <Link to="/admin/menu">Manage Menu</Link>
        <Link to="/admin/categories">Manage Categories</Link>
        <Link to="/admin/orders">Manage Orders</Link>
        <Link to="/admin/users">Manage Users</Link>
      </div>

      <Link to="/" className="customer-link">
        Customer Website
      </Link>
    </nav>
  );
}

export default AdminNavbar;