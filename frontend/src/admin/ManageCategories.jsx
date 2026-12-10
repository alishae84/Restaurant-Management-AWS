
import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://13.236.80.166:5000/api/categories";

function ManageCategories() {
  const [categories, setCategories] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image: "",
  });

  const [editingId, setEditingId] = useState(null);

  const token = localStorage.getItem("token");

  const fetchCategories = async () => {
    try {
      const response = await axios.get(API_URL);
      setCategories(response.data.categories);
    } catch (error) {
      console.log("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    let active = true;

    axios.get(API_URL)
      .then((response) => {
        if (active) {
          setCategories(response.data.categories);
        }
      })
      .catch((error) => {
        console.log("Error fetching categories:", error);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, formData, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Category updated successfully!");
      } else {
        await axios.post(API_URL, formData, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Category added successfully!");
      }

      setFormData({
        name: "",
        description: "",
        image: "",
      });

      setEditingId(null);
      fetchCategories();
    } catch (error) {
      console.log("Error:", error);
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  const handleEdit = (category) => {
    setEditingId(category._id);

    setFormData({
      name: category.name,
      description: category.description,
      image: category.image || "",
    });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Category deleted successfully!");
      fetchCategories();
    } catch (error) {
      console.log("Delete error:", error);
      alert(error.response?.data?.message || "Failed to delete category");
    }
  };

  const cancelEdit = () => {
    setEditingId(null);

    setFormData({
      name: "",
      description: "",
      image: "",
    });
  };

  return (
    <div>
      <h1>Manage Categories</h1>

      <h2>{editingId ? "Edit Category" : "Add New Category"}</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <br />

        <div>
          <label>Description:</label>
          <input
            type="text"
            name="description"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <br />

        <div>
          <label>Image:</label>
          <input
            type="text"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="e.g. pizza.jpg"
          />
        </div>

        <br />

        <button type="submit">
          {editingId ? "Update Category" : "Add Category"}
        </button>

        {editingId && (
          <button type="button" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </form>

      <hr />

      <h2>All Categories</h2>

      {categories.length === 0 ? (
        <p>No categories found.</p>
      ) : (
        categories.map((category) => (
          <div key={category._id}>
            <h3>{category.name}</h3>
            <p>{category.description}</p>

            {category.image && (
              <img
                src={`/images/${category.image}`}
                alt={category.name}
                width="150"
              />
            )}

            <br />
            <br />

            <button onClick={() => handleEdit(category)}>
              Edit
            </button>

            <button onClick={() => handleDelete(category._id)}>
              Delete
            </button>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default ManageCategories;
