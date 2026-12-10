import axios from "axios";

const API_URL = "http://13.236.80.166:5000/api/orders";

// Place Order
export const placeOrder = async (orderData, token) => {
  const response = await axios.post(`${API_URL}/place-order`, orderData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Customer - Get My Orders
export const getMyOrders = async (token) => {
  const response = await axios.get(`${API_URL}/my-orders`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Admin - Get All Orders
export const getAllOrders = async (token) => {
  const response = await axios.get(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Admin - Get Order By ID
export const getOrderById = async (id, token) => {
  const response = await axios.get(`${API_URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Admin - Update Order Status
export const updateOrderStatus = async (id, status, token) => {
  const response = await axios.put(
    `${API_URL}/${id}/status`,
    { status },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return response.data;
};
