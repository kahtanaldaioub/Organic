import { useCallback, useEffect, useState } from "react";
import { getActiveAds } from "../services/adService";

export default function useActiveAds() {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const retry = useCallback(() => setReloadKey((current) => current + 1), []);

  useEffect(() => {
    let active = true;

    const loadAds = async () => {
      setError(null);
      try {
        setLoading(true);
        const result = await getActiveAds();
        if (active) setAds(result);
      } catch (loadError) {
        if (active) {
          console.error("Failed to load ads:", loadError);
          setError(loadError);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadAds();
    return () => {
      active = false;
    };
  }, [reloadKey]);

  return { ads, loading, error, retry };
}
