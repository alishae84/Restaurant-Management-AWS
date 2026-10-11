import { Link, Outlet } from "react-router-dom";

function Navigation() {
  return (
    <>
      <nav
        style={{
          backgroundColor: "#333",
          padding: "15px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "25px",
        }}
      >
        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Home
        </Link>

        <Link
          to="/categories"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Categories
        </Link>

        <Link
          to="/menu"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Menu
        </Link>

        <Link
          to="/cart"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Cart
        </Link>

        <Link
          to="/place-order"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Place Order
        </Link>

        <Link
          to="/my-orders"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          My Orders
        </Link>

        <Link
          to="/login"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Login
        </Link>

        <Link
          to="/register"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Register
        </Link>
      </nav>

      {/* Customer pages appear here */}
      <Outlet />
    </>
  );
}

export default Navigation;