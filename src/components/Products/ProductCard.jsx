import { motion } from "framer-motion";
import formatToIDR from "../../utils/formatCurrency";
import { Link } from "react-router-dom";

const stockStyles = {
  available: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "out of stock": "bg-rose-50 text-rose-700 border-rose-200",
};

const ProductCard = ({ product }) => {
  return (
    <Link to={`/products/${product.id}`} className="block h-full">
      <motion.article
        layout
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="group bg-white border border-gray-200 rounded-lg overflow-hidden
                   flex flex-col h-full hover:shadow-md transition-shadow cursor-pointer"
      >
      {/* IMAGE */}
      <div className="relative aspect-square bg-gray-100 overflow-hidden">
        {product.image ? (
          <img
            src={product.image}
            alt={product.productName}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[10px] text-gray-400">
            No Image
          </div>
        )}

        {/* CATEGORY BADGE */}
        <span
          className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-white/90
                         text-[9px] font-medium text-gray-700 shadow"
        >
          {product.category}
        </span>
      </div>

      {/* CONTENT */}
      <div className="flex flex-col flex-1 p-2 sm:p-3 gap-1.5">
        {/* CODE */}
        <p className="text-[8px] sm:text-[10px] uppercase tracking-wide text-gray-400">
          {product.productCode}
        </p>

        {/* NAME */}
        <h3 className="text-[10px] sm:text-xs font-semibold text-gray-900 line-clamp-2">
          {product.productName}
        </h3>

        {/* DESCRIPTION (HIDE ON MOBILE) */}
        <p className="hidden sm:block text-[11px] text-gray-600 line-clamp-2">
          {product.description}
        </p>

        {/* FOOTER */}
        <div className="mt-auto pt-2 border-t border-gray-100 flex flex-col gap-1">
          <p className="text-[10px] sm:text-xs font-bold text-gray-900">
            {formatToIDR(product.price)}
          </p>

          <span
            className={`self-start text-[8px] sm:text-[10px] font-medium
                        px-2 py-0.5 rounded-full border
                        ${stockStyles[product.stockStatus]}`}
          >
            {product.stockStatus === "available" ? "Available" : "Out of Stock"}
          </span>
        </div>
      </div>
    </motion.article>
    </Link>
  );
};

export default ProductCard;
