import API from "../api";

export const getSellers = async () => {
  const { data } = await API.get("/admin/sellers");
  return data;
};

export const verifySeller = async (sellerId) => {
  const { data } = await API.patch(`/admin/verify-seller/${sellerId}`);
  return data;
};

export const getSellerStats = async (month, year) => {
  const { data } = await API.get("/admin/seller-stats", { params: { month, year } });
  return data;
};

export const getTopBuyers = async (month, year) => {
  const { data } = await API.get("/admin/top-buyers", { params: { month, year } });
  return data;
};
