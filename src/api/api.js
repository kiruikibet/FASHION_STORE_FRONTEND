import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/products", // backend products route
});

export const getAllProducts = async () => {
  try {
    const res = await API.get("/");
    return res.data;
  } catch (err) {
    console.error(err);
  }
};

export const getProductById = async (id) => {
  try {
    const res = await API.get(`/${id}`);
    return res.data;
  } catch (err) {
    console.error(err);
  }
};

export const addProduct = async (product) => {
  try {
    const res = await API.post("/", product);
    return res.data;
  } catch (err) {
    console.error(err);
  }
};
