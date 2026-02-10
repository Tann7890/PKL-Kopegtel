import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaEnvelope, FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import Layout from "../../components/Layouts/UserLayout";
import useProducts from "../../hooks/useProducts";
import ProductFilters from "../../components/Products/ProductFilters";
import ProductCard from "../../components/Products/ProductCard";

const defaultFilters = {
  search: "",
  category: "",
  stockStatus: "",
};

const ProductCatalogPage = () => {
  const { products, categories, loading, error, fetchProducts } = useProducts();
  const [filters, setFilters] = useState(defaultFilters);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const activeFilters = Object.entries(filters).reduce((acc, [key, value]) => {
        if (value) acc[key] = value;
        return acc;
      }, {});
      fetchProducts(activeFilters);
    }, 400);

    return () => clearTimeout(timeout);
  }, [filters, fetchProducts]);

  const handleFilterChange = (updatedFields) => {
    setFilters((prev) => ({ ...prev, ...updatedFields }));
  };

  const handleResetFilters = () => {
    setFilters(defaultFilters);
  };

  const handlePrintCatalog = () => {
    window.print();
  };

  const showEmptyState = !loading && products.length === 0;

  return (
    <Layout>
      <div className="pt-20 pb-12 bg-white">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 mt-4">
          
          {/* Purchase Notice */}
          <div className="mb-5 bg-blue-50 border-l-4 border-blue-500 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <FaPhoneAlt className="text-blue-600 text-lg mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-blue-900">
                  Ingin membeli produk?
                </h3>
                <p className="text-xs text-blue-800 mt-1 mb-3">
                  Hubungi kami melalui email atau WhatsApp untuk pemesanan.
                </p>
                <div className="flex gap-2">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white text-xs rounded-md hover:bg-blue-700"
                  >
                    <FaEnvelope /> Contact
                  </Link>
                  <a
                    href="https://wa.me/6281234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-600 text-white text-xs rounded-md hover:bg-green-700"
                  >
                    <FaWhatsapp /> WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="mb-5">
            <ProductFilters
              filters={filters}
              categories={categories}
              onChange={handleFilterChange}
              onReset={handleResetFilters}
              onPrint={handlePrintCatalog}
              isLoading={loading}
            />
          </div>

          {/* Error */}
          {error && (
            <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700 text-sm">
              {error}
            </div>
          )}

          {/* Content */}
          {loading ? (
            <div className="flex justify-center py-16">
              <div className="w-8 h-8 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
            </div>
          ) : showEmptyState ? (
            <div className="text-center py-16 border border-dashed rounded-lg bg-gray-50">
              <p className="text-sm font-medium text-gray-800">
                Tidak ada produk ditemukan
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Coba ubah filter atau kata kunci
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3 lg:gap-4 print:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default ProductCatalogPage;
