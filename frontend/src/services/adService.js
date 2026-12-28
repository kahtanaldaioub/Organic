import API from "../api";

export const getActiveAds = async () => {
  const { data } = await API.get("/ads/active");
  return data;
};

export const getMyAds = async () => {
  const { data } = await API.get("/ads/my-ads");
  return data;
};

export const getPendingAds = async () => {
  const { data } = await API.get("/ads/admin/pending");
  return data;
};

export const createAd = async (ad) => {
  const { data } = await API.post("/ads/create", ad);
  return data;
};

export const payForAd = async (adId) => {
  const { data } = await API.put(`/ads/${adId}/pay`);
  return data;
};

export const deleteAd = async (adId) => {
  const { data } = await API.delete(`/ads/${adId}`);
  return data;
};

export const approveAd = async (adId) => {
  const { data } = await API.patch(`/ads/admin/${adId}/approve`);
  return data;
};

export const rejectAd = async (adId) => {
  const { data } = await API.patch(`/ads/admin/${adId}/reject`);
  return data;
};
