import axios from "axios";

const API_URL = "http://13.236.80.166:5000/api/cart";

// Get Cart
export const getCart = async (token) => {
  const response = await axios.get(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Add To Cart
export const addToCart = async (cartData, token) => {
  const response = await axios.post(`${API_URL}/add`, cartData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Update Quantity
export const updateQuantity = async (cartData, token) => {
  const response = await axios.put(`${API_URL}/update`, cartData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Remove Item
export const removeItem = async (menuItemId, token) => {
  const response = await axios.delete(`${API_URL}/remove`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data: {
      menuItemId,
    },
  });

  return response.data;
};

// Clear Cart
export const clearCart = async (token) => {
  const response = await axios.delete(`${API_URL}/clear`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};
