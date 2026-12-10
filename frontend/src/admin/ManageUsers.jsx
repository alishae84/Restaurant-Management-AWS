
import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://13.236.80.166:5000/api/users";

function ManageUsers() {
  const [users, setUsers] = useState([]);

  const token = localStorage.getItem("token");

  // ==============================
  // Get All Users
  // ==============================
  const fetchUsers = async () => {
    try {
      const response = await axios.get(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("ALL USERS:", response.data);

      setUsers(response.data.users);
    } catch (error) {
      console.log("Error fetching users:", error);
    }
  };

  // ==============================
  // Load Users
  // ==============================
  useEffect(() => {
    let active = true;

    const loadUsers = async () => {
      try {
        const response = await axios.get(API_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log("ALL USERS:", response.data);

        if (active) {
          setUsers(response.data.users);
        }
      } catch (error) {
        console.log("Error fetching users:", error);
      }
    };

    loadUsers();

    return () => {
      active = false;
    };
  }, [token]);

  // ==============================
  // Change User Role
  // ==============================
  const updateRole = async (userId, role) => {
    try {
      await axios.put(
        `${API_URL}/${userId}`,
        {
          role: role,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("User role updated!");

      fetchUsers();
    } catch (error) {
      console.log("Role update error:", error);

      alert(
        error.response?.data?.message ||
          "Failed to update user"
      );
    }
  };

  // ==============================
  // Delete User
  // ==============================
  const deleteUser = async (userId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("User deleted successfully!");

      fetchUsers();
    } catch (error) {
      console.log("Delete user error:", error);

      alert(
        error.response?.data?.message ||
          "Failed to delete user"
      );
    }
  };

  return (
    <div>
      <h1>Manage Users</h1>

      <p>View and manage registered users.</p>

      <hr />

      {users.length === 0 ? (
        <h3>No Users Found</h3>
      ) : (
        users.map((user) => (
          <div key={user._id}>
            <h3>{user.name}</h3>

            <p>
              <strong>Email:</strong>{" "}
              {user.email}
            </p>

            <p>
              <strong>Phone:</strong>{" "}
              {user.phone}
            </p>

            <p>
              <strong>Role:</strong>{" "}
              {user.role}
            </p>

            <label>
              Change Role:{" "}
            </label>

            <select
              value={user.role}
              onChange={(e) =>
                updateRole(
                  user._id,
                  e.target.value
                )
              }
            >
              <option value="customer">
                Customer
              </option>

              <option value="admin">
                Admin
              </option>
            </select>

            {" "}

            <button
              onClick={() =>
                deleteUser(user._id)
              }
            >
              Delete
            </button>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default ManageUsers;
