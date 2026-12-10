
import { useEffect, useState } from "react";
import axios from "axios";
import "./ManageMenu.css";

const API_URL = "http://13.236.80.166:5000/api/menu";

function ManageMenu() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    category: "",
    isAvailable: true,
  });

  const [editingId, setEditingId] = useState(null);

  const token = localStorage.getItem("token");

  // GET ALL MENU ITEMS
  const fetchMenuItems = async () => {
    try {
      const response = await axios.get(API_URL);
      console.log("ADMIN MENU:", response.data);
      setMenuItems(response.data.menuItems);
    } catch (error) {
      console.error("Error loading menu:", error);
    } finally {
      setLoading(false);
    }
  };

  // LOAD MENU ITEMS
  useEffect(() => {
    let active = true;

    const loadMenuItems = async () => {
      try {
        const response = await axios.get(API_URL);

        if (active) {
          setMenuItems(response.data.menuItems);
        }
      } catch (error) {
        console.error("Error loading menu:", error);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadMenuItems();

    return () => {
      active = false;
    };
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // RESET FORM
  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      price: "",
      image: "",
      category: "",
      isAvailable: true,
    });

    setEditingId(null);
  };

  // EDIT
  const handleEdit = (item) => {
    setEditingId(item._id);

    setFormData({
      name: item.name || "",
      description: item.description || "",
      price: item.price || "",
      image: item.image || "",
      category: item.category?._id || item.category || "",
      isAvailable: item.isAvailable ?? true,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ADD / UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      alert("Please login as admin first.");
      return;
    }

    try {
      if (editingId) {
        await axios.put(
          `${API_URL}/${editingId}`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        alert("Menu item updated successfully!");
      } else {
        await axios.post(
          API_URL,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        alert("Menu item added successfully!");
      }

      resetForm();
      fetchMenuItems();

    } catch (error) {
      console.error("Save menu item error:", error);

      alert(
        error.response?.data?.message ||
        "Failed to save menu item"
      );
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this item?"
      )
    ) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Menu item deleted successfully");

      fetchMenuItems();

    } catch (error) {
      console.error("Delete error:", error);

      alert(
        error.response?.data?.message ||
        "Failed to delete item"
      );
    }
  };

  if (loading) {
    return (
      <div className="menu-loading">
        <div className="loading-spinner"></div>
        <p>Loading menu...</p>
      </div>
    );
  }

  return (
    <div className="manage-menu">

      {/* PAGE HEADER */}
      <div className="menu-page-header">
        <div>
          <span>RESTAURANT ADMIN</span>

          <h1>Manage Menu 🍔</h1>

          <p>
            Add, update and manage your restaurant menu items.
          </p>
        </div>

        <div className="menu-count">
          <strong>{menuItems.length}</strong>
          <span>Menu Items</span>
        </div>
      </div>

      {/* ADD / EDIT FORM */}
      <div className="menu-form-card">

        <div className="form-header">
          <div>
            <h2>
              {editingId
                ? "✏️ Edit Menu Item"
                : "➕ Add New Menu Item"}
            </h2>

            <p>
              {editingId
                ? "Update the details of this menu item."
                : "Add a new delicious item to your restaurant."}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-grid">

            {/* NAME */}
            <div className="form-group">
              <label>Item Name</label>

              <input
                type="text"
                name="name"
                placeholder="e.g. Chicken Burger"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            {/* PRICE */}
            <div className="form-group">
              <label>Price</label>

              <div className="price-input">
                <span>Rs.</span>

                <input
                  type="number"
                  name="price"
                  placeholder="500"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* DESCRIPTION */}
            <div className="form-group full-width">
              <label>Description</label>

              <textarea
                name="description"
                placeholder="Describe your menu item..."
                value={formData.description}
                onChange={handleChange}
                rows="3"
              />
            </div>

            {/* IMAGE */}
            <div className="form-group">
              <label>Image URL</label>

              <input
                type="text"
                name="image"
                placeholder="e.g. burger.jpg or image URL"
                value={formData.image}
                onChange={handleChange}
              />
            </div>

            {/* CATEGORY */}
            <div className="form-group">
              <label>Category ID</label>

              <input
                type="text"
                name="category"
                placeholder="Enter category ID"
                value={formData.category}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          {/* IMAGE PREVIEW */}
          {formData.image && (
            <div className="image-preview">
              <p>Image Preview</p>

              <img
                src={formData.image}
                alt="Preview"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
          )}

          {/* AVAILABLE */}
          <label className="availability">
            <input
              type="checkbox"
              name="isAvailable"
              checked={formData.isAvailable}
              onChange={handleChange}
            />

            <span className="custom-checkbox"></span>

            <div>
              <strong>Available for customers</strong>
              <small>
                Customers can order this item
              </small>
            </div>
          </label>

          {/* BUTTONS */}
          <div className="form-buttons">

            <button
              type="submit"
              className="save-button"
            >
              {editingId
                ? "Update Menu Item"
                : "Add Menu Item"}
            </button>

            {editingId && (
              <button
                type="button"
                className="cancel-button"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}

          </div>

        </form>

      </div>

      {/* MENU ITEMS */}
      <div className="menu-list-section">

        <div className="menu-list-header">
          <div>
            <h2>All Menu Items</h2>
            <p>
              Manage the food items available in your restaurant.
            </p>
          </div>
        </div>

        {menuItems.length === 0 ? (

          <div className="empty-menu">
            <div>🍽️</div>

            <h3>No menu items yet</h3>

            <p>
              Add your first menu item using the form above.
            </p>
          </div>

        ) : (

          <div className="menu-items-grid">

            {menuItems.map((item) => (

              <div
                className="menu-item-card"
                key={item._id}
              >

                {/* FOOD IMAGE */}
                <div className="menu-image-container">

                  <img
                    src={`http://13.236.80.166:5000/${item.image}`}
                    alt={item.name}
                    onError={() => {
                      console.log("Image failed:", item.image);
                    }}
                  />

                  <span
                    className={
                      item.isAvailable
                        ? "availability-badge available"
                        : "availability-badge unavailable"
                    }
                  >
                    {item.isAvailable
                      ? "Available"
                      : "Unavailable"}
                  </span>

                </div>

                {/* DETAILS */}
                <div className="menu-item-details">

                  <div className="menu-item-title">

                    <h3>{item.name}</h3>

                    <strong>
                      Rs. {item.price}
                    </strong>

                  </div>

                  <p className="menu-description">
                    {item.description ||
                      "Delicious restaurant special."}
                  </p>

                  <div className="menu-category">
                    🍽️{" "}
                    {item.category?.name ||
                      "No category"}
                  </div>

                  {/* ACTIONS */}
                  <div className="menu-actions">

                    <button
                      className="edit-button"
                      onClick={() => handleEdit(item)}
                    >
                      ✏️ Edit
                    </button>

                    <button
                      className="delete-button"
                      onClick={() => handleDelete(item._id)}
                    >
                      🗑️ Delete
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default ManageMenu;
