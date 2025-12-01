import axios from "axios";

const axiosClient = axios.create({
  baseURL: "https://clothing-ecommerce-backend-3ug1.onrender.com",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosClient;
