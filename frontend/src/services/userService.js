import API from "../api";

export const getSellerProfile = async (sellerId) => {
  const { data } = await API.get(`/users/${sellerId}/profile`);
  return data;
};
