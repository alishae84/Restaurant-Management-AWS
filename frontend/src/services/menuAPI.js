import axios from "axios";

const API_URL = "http://13.236.80.166:5000/api/menu";

export const getMenuItems = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};
