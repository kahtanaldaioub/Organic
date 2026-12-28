import API from "../api";

export const getOrders = async () => {
  const { data: orders } = await API.get("/orders");
  return Promise.all(
    orders.map(async (order) => {
      if (order.productId && typeof order.productId === "string") {
        try {
          const { data: product } = await API.get(`/products/${order.productId}`);
          return { ...order, productDetails: product };
        } catch (error) {
          console.error(`Failed to fetch product ${order.productId}:`, error);
          return order;
        }
      }

      return order.productId && typeof order.productId === "object"
        ? { ...order, productDetails: order.productId }
        : order;
    })
  );
};

export const createOrder = async (order) => {
  const { data } = await API.post("/orders", order);
  return data;
};

export const updateOrderStatus = async (orderId, status) => {
  const { data } = await API.patch(`/orders/${orderId}/status`, { status });
  return data;
};
