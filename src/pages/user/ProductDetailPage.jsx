import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getProductById } from "../../services/Products/productService";
import Layout from "../../components/Layouts/UserLayout";
import LoadingSpinner from "../../components/UI/LoadingSpinner";
import { FaArrowLeft, FaWhatsapp, FaEnvelope, FaTag, FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import formatToIDR from "../../utils/formatCurrency";

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (error) {
        console.error("Gagal mengambil detail produk:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (isLoading) {
    return (
      <Layout>
        <div className="flex justify-center items-center min-h-[60vh] pt-20">
          <LoadingSpinner />
        </div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] pt-20 px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            Produk Tidak Ditemukan
          </h2>
          <p className="text-gray-500 mt-2 mb-6">
            Maaf, produk yang Anda cari mungkin sudah dihapus atau tidak tersedia.
          </p>
          <button
            onClick={() => navigate("/products")}
            className="px-6 py-2 bg-blue-600 text-white font-medium rounded-full hover:bg-blue-700 transition"
          >
            Kembali ke Katalog
          </button>
        </div>
      </Layout>
    );
  }

  const whatsappMessage = `Halo KOPEGTEL, saya tertarik dengan produk ${product.productName} (Kode: ${product.productCode}). Apakah stok masih tersedia?`;
  const whatsappLink = `https://wa.me/6281234567890?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 pt-24 pb-16 font-Poppins">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb / Back */}
          <button
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-6 transition-colors"
          >
            <FaArrowLeft className="text-sm transition-transform group-hover:-translate-x-1" />
            <span className="text-sm font-medium">Kembali ke Katalog</span>
          </button>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-8">
              {/* Product Image */}
              <div className="relative bg-gray-100 aspect-square md:aspect-auto h-full min-h-[300px] md:min-h-[500px]">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.productName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center w-full h-full text-gray-400">
                    <span className="text-6xl">📦</span>
                  </div>
                )}
                
                {/* Category Badge over Image */}
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur text-gray-800 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1">
                    <FaTag className="text-blue-500" />
                    {product.category}
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6 md:p-10 flex flex-col justify-center">
                <div className="mb-2">
                  <span className="text-xs font-bold tracking-wider text-blue-600 uppercase">
                    {product.productCode}
                  </span>
                </div>

                <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                  {product.productName}
                </h1>

                <div className="flex items-center gap-4 mb-6">
                  <span className="text-3xl font-bold text-gray-900">
                    {formatToIDR(product.price)}
                  </span>
                  <span
                    className={`flex items-center gap-1.5 text-sm font-medium px-3 py-1 rounded-full border ${
                      product.stockStatus === "available"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-rose-50 text-rose-700 border-rose-200"
                    }`}
                  >
                    {product.stockStatus === "available" ? (
                      <>
                        <FaCheckCircle /> Tersedia
                      </>
                    ) : (
                      <>
                        <FaTimesCircle /> Habis
                      </>
                    )}
                  </span>
                </div>

                <div className="prose prose-sm text-gray-600 mb-8 leading-relaxed">
                  <h3 className="text-gray-900 font-semibold mb-2">Deskripsi Produk</h3>
                  <p className="whitespace-pre-line">{product.description}</p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mt-auto pt-6 border-t border-gray-100">
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex justify-center items-center gap-2 px-6 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition shadow-sm hover:shadow-md"
                  >
                    <FaWhatsapp className="text-xl" />
                    Beli via WhatsApp
                  </a>
                  <Link
                    to="/contact"
                    className="flex-1 inline-flex justify-center items-center gap-2 px-6 py-3 bg-white border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition"
                  >
                    <FaEnvelope className="text-xl" />
                    Hubungi Kami
                  </Link>
                </div>
                
                <p className="text-xs text-center text-gray-400 mt-4">
                  *Harga dan ketersediaan dapat berubah sewaktu-waktu.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProductDetailPage;
