import { useCallback, useEffect, useState } from "react";
import { getProduct } from "../services/productService";

export default function useProduct(productId) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(Boolean(productId));
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const retry = useCallback(() => setReloadKey((current) => current + 1), []);

  useEffect(() => {
    let active = true;

    const loadProduct = async () => {
      if (!productId) {
        setLoading(false);
        setProduct(null);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const result = await getProduct(productId);
        if (active) setProduct(result);
      } catch (loadError) {
        if (active) {
          console.error("Failed to fetch product:", loadError);
          setError(loadError);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadProduct();
    return () => {
      active = false;
    };
  }, [productId, reloadKey]);

  return { product, loading, error, retry };
}
