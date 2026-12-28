import API from "../api";

export const getProducts = async (filters = {}) => {
  const params = new URLSearchParams(
    Object.entries(filters).filter(([, value]) => value !== "" && value != null)
  );
  const { data } = await API.get(`/products?${params.toString()}`);
  return data;
};

export const getProduct = async (productId) => {
  const { data } = await API.get(`/products/${productId}`);
  return data;
};

export const createProduct = async (product) => {
  const { data } = await API.post("/products", product);
  return data;
};

export const deleteProduct = async (productId) => {
  const { data } = await API.delete(`/products/${productId}`);
  return data;
};
