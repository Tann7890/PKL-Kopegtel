import { FaEdit, FaTrash } from "react-icons/fa";
import formatToIDR from "../../utils/formatCurrency";
import ExpandedMessage from "../UI/ExpandedMessage";
import Button from "../UI/Button";

const stockBadgeClasses = {
  available: "bg-emerald-100 text-emerald-700",
  "out of stock": "bg-rose-100 text-rose-700",
};

const ProductTable = ({ products, onEdit, onDelete }) => {
  if (!products.length) {
    return (
      <div className="text-center py-10 text-gray-500 border border-dashed rounded-xl">
        Belum ada produk yang ditambahkan.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-gray-800 bg-white shadow-lg rounded-lg text-xs">
        <thead className="border-b border-gray-200 bg-gray-50">
          <tr className="text-center">
            <th className="px-3 py-1.5">Gambar</th>
            <th className="px-3 py-1.5">Nama Produk</th>
            <th className="px-3 py-1.5">SKU</th>
            <th className="px-3 py-1.5">Kategori</th>
            <th className="px-3 py-1.5">Harga</th>
            <th className="px-3 py-1.5">Stok</th>
            <th className="px-3 py-1.5">Deskripsi</th>
            <th className="px-3 py-1.5">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr
              key={product.id}
              className="border-b border-gray-100 text-center hover:bg-gray-50"
            >
              <td className="px-3 py-1.5">
                {product.image ? (
                  <a
                    href={product.image}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src={product.image}
                      alt={product.productName}
                      className="w-8 h-8 md:w-10 md:h-10 object-cover rounded-lg shadow cursor-pointer mx-auto"
                    />
                  </a>
                ) : (
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest">
                    No Image
                  </span>
                )}
              </td>
              <td className="px-3 py-1.5 text-left font-medium">
                {product.productName}
              </td>
              <td className="px-3 py-1.5">{product.productCode}</td>
              <td className="px-3 py-1.5">{product.category}</td>
              <td className="px-3 py-1.5 font-semibold">
                {formatToIDR(product.price)}
              </td>
              <td className="px-3 py-1.5">
                <span
                  className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                    stockBadgeClasses[product.stockStatus]
                  }`}
                >
                  {product.stockStatus === "available"
                    ? "Available"
                    : "Out of Stock"}
                </span>
              </td>
              <td className="px-3 py-1.5 text-left max-w-xs">
                <ExpandedMessage message={product.description} maxLength={window.innerWidth < 768 ? 60 : 100} />
              </td>
              <td className="px-3 py-1.5">
                <div className="flex items-center justify-center gap-1.5">
                  <Button
                    onClick={() => onEdit(product)}
                    className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-500 transition duration-200"
                  >
                    <FaEdit />
                  </Button>
                  <Button
                    onClick={() => onDelete(product.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-500 transition duration-200"
                  >
                    <FaTrash />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;

