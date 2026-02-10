import { useCallback, useEffect, useState } from "react";
import {
  getAds,
  getActiveAds,
} from "../services/Ads/adsService";

const useAds = (activeOnly = false) => {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAds = useCallback(async (filters = {}) => {
    try {
      setLoading(true);
      const data = activeOnly
        ? await getActiveAds(filters)
        : await getAds(filters);
      setAds(data || []);
      setError(null);
    } catch (err) {
      setError(err.message || "Failed to load ads.");
    } finally {
      setLoading(false);
    }
  }, [activeOnly]);

  useEffect(() => {
    fetchAds();
  }, [fetchAds]);

  return {
    ads,
    loading,
    error,
    fetchAds,
    setAds,
  };
};

export default useAds;

