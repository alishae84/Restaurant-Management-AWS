
import { useEffect, useState } from "react";
import { getMenuItems } from "../services/menuAPI";
import { addToCart } from "../services/cartAPI";
import "./Menu.css";

function Menu() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadMenu = async () => {
      try {
        const data = await getMenuItems();

        if (active && data.success && Array.isArray(data.menuItems)) {
          setMenu(data.menuItems);
        }
      } catch (error) {
        console.log("Error fetching menu:", error);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadMenu();

    return () => {
      active = false;
    };
  }, []);

  // ADD TO CART
  const handleAddToCart = async (menuItemId) => {
    try {
      const token = localStorage.getItem("token");

      console.log("TOKEN BEFORE ADD:", token);

      const data = await addToCart(
        {
          menuItemId: menuItemId,
          quantity: 1,
        },
        token
      );

      console.log("ADD TO CART RESPONSE:", data);

      alert("Item added to cart!");
    } catch (error) {
      console.log("ADD TO CART ERROR:", error);
      console.log("BACKEND ERROR:", error.response?.data);

      alert(error.response?.data?.message || "Failed to add to cart");
    }
  };

  if (loading) {
    return (
      <div className="menu-loading">
        <h2>Loading menu...</h2>
      </div>
    );
  }

  return (
    <div className="menu-page">

      {/* Page Header */}
      <div className="menu-header">
        <h1>Our Menu</h1>

        <p>
          Explore our delicious selection of freshly prepared dishes.
        </p>

        <p className="menu-count">
          {menu.length} items available
        </p>
      </div>

      {/* Menu */}
      {menu.length === 0 ? (
        <p className="no-menu">No menu items found.</p>
      ) : (
        <div className="menu-container">

          {menu.map((item) => (
            <div className="menu-card" key={item._id}>

              {/* Food Image */}
              <div className="menu-image-container">
                <img
                  src={`/images/${item.image}`}
                  alt={item.name}
                  className="menu-image"
                />
              </div>

              {/* Card Content */}
              <div className="menu-content">

                <div className="menu-title-row">
                  <h3>{item.name}</h3>

                  <span className="menu-price">
                    Rs. {item.price}
                  </span>
                </div>

                <p className="menu-description">
                  {item.description}
                </p>

                <p className="menu-category">
                  Category: {item.category?.name || "N/A"}
                </p>

                <p
                  className={
                    item.isAvailable
                      ? "available"
                      : "not-available"
                  }
                >
                  {item.isAvailable
                    ? "Available"
                    : "Currently Unavailable"}
                </p>

                {/* ADD TO CART */}
                <button
                  className="add-cart-button"
                  onClick={() => handleAddToCart(item._id)}
                  disabled={!item.isAvailable}
                >
                  {item.isAvailable
                    ? "Add to Cart"
                    : "Unavailable"}
                </button>

              </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default Menu;
