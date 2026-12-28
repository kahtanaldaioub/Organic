import { useCallback, useRef, useState } from "react";
import { getProducts } from "../services/productService";

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const latestRequest = useRef(0);

  const loadProducts = useCallback(async (filters) => {
    const requestId = latestRequest.current + 1;
    latestRequest.current = requestId;
    setLoading(true);
    setError(null);
    try {
      const result = await getProducts(filters);
      if (requestId === latestRequest.current) {
        setProducts(result.products);
        setPagination(result.pagination);
      }
      return result;
    } catch (requestError) {
      if (requestId === latestRequest.current) setError(requestError);
      throw requestError;
    } finally {
      if (requestId === latestRequest.current) setLoading(false);
    }
  }, []);

  return {
    products,
    setProducts,
    pagination,
    setPagination,
    loading,
    error,
    loadProducts,
  };
}
