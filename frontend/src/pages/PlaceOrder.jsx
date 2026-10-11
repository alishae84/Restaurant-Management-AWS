import { useState } from "react";
import { placeOrder } from "../services/orderAPI";

function PlaceOrder() {
  const [deliveryAddress, setDeliveryAddress] = useState("");

  const token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await placeOrder(
        {
          deliveryAddress,
        },
        token
      );

      alert("Order Placed Successfully!");
      console.log(data);
    } catch (error) {
  console.log("FULL ERROR:", error);
  console.log("ERROR RESPONSE:", error.response);
  console.log("ERROR DATA:", error.response?.data);
  console.log("ERROR STATUS:", error.response?.status);

  alert(error.response?.data?.message || "Failed to Place Order");
}
  };

  return (
    <div>
      <h1>Place Order</h1>

      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="Enter Delivery Address"
          value={deliveryAddress}
          onChange={(e) => setDeliveryAddress(e.target.value)}
        />

        <br />
        <br />

        <button type="submit">
          Place Order
        </button>
      </form>
    </div>
  );
}

export default PlaceOrder;