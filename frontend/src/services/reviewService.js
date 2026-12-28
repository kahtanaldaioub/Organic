import API from "../api";

export const getSellerReviews = async (sellerId) => {
  const { data } = await API.get(`/reviews/${sellerId}`);
  return data;
};

export const createReview = async (review) => {
  const { data } = await API.post("/reviews", review);
  return data;
};
