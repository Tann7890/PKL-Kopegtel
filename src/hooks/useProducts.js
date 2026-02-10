import { useCallback, useEffect, useState } from "react";
import {
  getProducts,
  getProductCategories,
} from "../services/Products/productService";

const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async (filters = {}) => {
    try {
      setLoading(true);
      const data = await getProducts(filters);
      setProducts(data || []);
      setError(null);
    } catch (err) {
      setError(err.message || "Failed to load products.");
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchCategories = useCallback(async () => {
    try {
      const data = await getProductCategories();
      setCategories(data || []);
    } catch (err) {
      console.error("Failed to fetch product categories:", err);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [fetchProducts, fetchCategories]);

  return {
    products,
    categories,
    loading,
    error,
    fetchProducts,
    setProducts,
  };
};

export default useProducts;

