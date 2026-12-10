
import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://13.236.80.166:5000/api/orders";

function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const token = localStorage.getItem("token");

  // ==============================
  // Get All Orders
  // ==============================
  const fetchOrders = async () => {
    try {
      const response = await axios.get(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("ALL ORDERS:", response.data);

      setOrders(response.data.orders);
    } catch (error) {
      console.log("Error fetching orders:", error);
    }
  };

  // ==============================
  // Load Orders
  // ==============================
  useEffect(() => {
    let active = true;

    const loadOrders = async () => {
      try {
        const response = await axios.get(API_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log("ALL ORDERS:", response.data);

        if (active) {
          setOrders(response.data.orders);
        }
      } catch (error) {
        console.log("Error fetching orders:", error);
      }
    };

    loadOrders();

    return () => {
      active = false;
    };
  }, [token]);

  // ==============================
  // Update Order Status
  // ==============================
  const updateStatus = async (orderId, status) => {
    try {
      await axios.put(
        `${API_URL}/${orderId}/status`,
        {
          status: status,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Order status updated!");

      fetchOrders();
    } catch (error) {
      console.log("Update status error:", error);

      alert(
        error.response?.data?.message ||
          "Failed to update order status"
      );
    }
  };

  return (
    <div>
      <h1>Manage Orders</h1>

      <p>View and update customer orders.</p>

      <hr />

      {orders.length === 0 ? (
        <h3>No Orders Found</h3>
      ) : (
        orders.map((order) => (
          <div key={order._id}>
            <h3>Order ID: {order._id}</h3>

            {/* Customer */}
            <p>
              <strong>Customer:</strong>{" "}
              {order.user?.name || "Unknown"}
            </p>

            <p>
              <strong>Email:</strong>{" "}
              {order.user?.email || "N/A"}
            </p>

            {/* Address */}
            <p>
              <strong>Delivery Address:</strong>{" "}
              {order.deliveryAddress}
            </p>

            {/* Items */}
            <h4>Items:</h4>

            {order.items.map((item) => (
              <div key={item._id}>
                <p>
                  {item.menuItem?.name} × {item.quantity}
                  {" — "}
                  Rs. {item.price * item.quantity}
                </p>
              </div>
            ))}

            {/* Total */}
            <p>
              <strong>Total:</strong> Rs.{" "}
              {order.totalPrice}
            </p>

            {/* Payment */}
            <p>
              <strong>Payment:</strong>{" "}
              {order.paymentMethod || "Cash on Delivery"}
            </p>

            <p>
              <strong>Payment Status:</strong>{" "}
              {order.paymentStatus || "Pending"}
            </p>

            {/* Order Status */}
            <p>
              <strong>Order Status:</strong>{" "}
              {order.status}
            </p>

            {/* Change Status */}
            <label>
              Update Status:{" "}
            </label>

            <select
              value={order.status}
              onChange={(e) =>
                updateStatus(
                  order._id,
                  e.target.value
                )
              }
            >
              <option value="Pending">
                Pending
              </option>

              <option value="Preparing">
                Preparing
              </option>

              <option value="Out for Delivery">
                Out for Delivery
              </option>

              <option value="Delivered">
                Delivered
              </option>

              <option value="Cancelled">
                Cancelled
              </option>
            </select>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default ManageOrders;
