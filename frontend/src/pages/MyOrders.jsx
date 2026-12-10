
import { useEffect, useState } from "react";
import { getMyOrders } from "../services/orderAPI";

function MyOrders() {
  const [orders, setOrders] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    let active = true;

    const loadOrders = async () => {
      try {
        const data = await getMyOrders(token);

        if (active) {
          setOrders(data.orders);
        }
      } catch (error) {
        console.log(error);
      }
    };

    loadOrders();

    return () => {
      active = false;
    };
  }, [token]);

  return (
    <div>
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <h3>No Orders Found</h3>
      ) : (
        orders.map((order) => (
          <div key={order._id}>
            <h3>Order ID: {order._id}</h3>

            <p>
              Delivery Address: {order.deliveryAddress}
            </p>

            <p>
              Status: {order.status}
            </p>

            <p>
              Total Price: Rs. {order.totalPrice}
            </p>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default MyOrders;
