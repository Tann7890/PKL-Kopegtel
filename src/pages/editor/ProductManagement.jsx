import { useState } from "react";
import { FaBoxOpen } from "react-icons/fa";
import Layout from "../../components/Layouts/PanelLayout";
import useProducts from "../../hooks/useProducts";
import ProductTable from "../../components/Tables/ProductTable";
import SearchBar from "../../components/UI/SearchBar";
import Modal from "../../components/UI/Modal";
import Button from "../../components/UI/Button";
import Pagination from "../../components/UI/Pagination";
import LoadingSpinner from "../../components/UI/LoadingSpinner";
import usePagination from "../../services/Pagination/paginationHandler";
import {
  handleAddProduct,
  handleEditProduct,
  handleDeleteProduct,
  handleSearchProduct,
} from "../../services/Products/productHandlers";

const initialFormState = {
  productName: "",
  productCode: "",
  price: "",
  description: "",
  category: "",
  stockStatus: "available",
  image: null,
};

const ProductManagement = () => {
  const { products, setProducts, fetchProducts } = useProducts();
  const [searchKeyword, setSearchKeyword] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [currentProduct, setCurrentProduct] = useState(null);
  const [productForm, setProductForm] = useState(initialFormState);
  const [imagePreview, setImagePreview] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { paginatedData, currentPage, nextPage, prevPage } = usePagination(
    products,
    10
  );
  const totalPages = Math.ceil(products.length / 10) || 1;

  const resetForm = () => {
    setProductForm(initialFormState);
    setImagePreview("");
    setCurrentProduct(null);
  };

  const openAddModal = () => {
    resetForm();
    setModalMode("add");
    setIsModalOpen(true);
  };

  const openEditModal = (product) => {
    setModalMode("edit");
    setCurrentProduct(product);
    setProductForm({
      productName: product.productName || "",
      productCode: product.productCode || "",
      price: product.price?.toString() || "",
      description: product.description || "",
      category: product.category || "",
      stockStatus: product.stockStatus || "available",
      image: null,
    });
    setImagePreview(product.image || "");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    setProductForm((prev) => ({ ...prev, image: file || null }));
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (event) => {
    setIsLoading(true);
    try {
      if (modalMode === "add") {
        await handleAddProduct(event, productForm, fetchProducts, () => {
          closeModal();
          resetForm();
        });
      } else {
        await handleEditProduct(
          event,
          currentProduct,
          productForm,
          fetchProducts,
          () => {
            closeModal();
            resetForm();
          }
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      {isLoading && <LoadingSpinner />}
      <div className="p-4 md:p-6 lg:p-8">
        <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
          <FaBoxOpen className="text-xl md:text-2xl lg:text-3xl text-blue-600" />
          <div>
            <h1 className="text-lg md:text-xl font-semibold text-gray-800">
              Product Management
            </h1>
            <p className="text-gray-600 text-xs">
              Kelola produk katalog Anda, unggah foto produk, dan perbarui
              informasi harga serta stok.
            </p>
          </div>
        </div>

        <div className="border-b mb-4 md:mb-6" />

        <div className="flex flex-wrap gap-4 justify-between mb-4">
          <SearchBar
            value={searchKeyword}
            onChange={(event) =>
              handleSearchProduct(
                event,
                products,
                setProducts,
                fetchProducts,
                setSearchKeyword
              )
            }
          />
          <Button
            onClick={openAddModal}
            className="bg-blue-600 text-white font-light text-xs px-5 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-500 transition duration-200 shadow-md"
          >
            + Add Product
          </Button>
        </div>

        <ProductTable
          products={paginatedData}
          onEdit={openEditModal}
          onDelete={(id) => handleDeleteProduct(id, fetchProducts, setIsLoading)}
        />

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onNext={nextPage}
          onPrev={prevPage}
        />
      </div>

      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <h2 className="text-base md:text-lg font-semibold text-gray-700 mb-3 md:mb-4 text-center">
          {modalMode === "add" ? "Add Product" : "Edit Product"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-2.5 md:space-y-3">
          <div className="grid grid-cols-1 gap-2.5 md:gap-3">
            <input
              type="text"
              placeholder="Product Name"
              className="w-full px-3 md:px-4 py-2 text-sm md:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={productForm.productName}
              onChange={(e) =>
                setProductForm({ ...productForm, productName: e.target.value })
              }
              required
            />
            <input
              type="text"
              placeholder="Product Code / SKU"
              className="w-full px-3 md:px-4 py-2 text-sm md:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={productForm.productCode}
              onChange={(e) =>
                setProductForm({ ...productForm, productCode: e.target.value })
              }
              required
            />
            <input
              type="number"
              placeholder="Price (IDR)"
              className="w-full px-3 md:px-4 py-2 text-sm md:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={productForm.price}
              onChange={(e) =>
                setProductForm({ ...productForm, price: e.target.value })
              }
              min="0"
              required
            />
            <input
              type="text"
              placeholder="Category"
              className="w-full px-3 md:px-4 py-2 text-sm md:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={productForm.category}
              onChange={(e) =>
                setProductForm({ ...productForm, category: e.target.value })
              }
              required
            />
            <select
              className="w-full px-3 md:px-4 py-2 text-sm md:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={productForm.stockStatus}
              onChange={(e) =>
                setProductForm({ ...productForm, stockStatus: e.target.value })
              }
            >
              <option value="available">Available</option>
              <option value="out of stock">Out of Stock</option>
            </select>
            <textarea
              placeholder="Description"
              rows="3"
              className="w-full px-3 md:px-4 py-2 text-sm md:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              value={productForm.description}
              onChange={(e) =>
                setProductForm({ ...productForm, description: e.target.value })
              }
              required
            />
            <div>
              <input
                type="file"
                accept="image/*"
                className="w-full px-3 md:px-4 py-2 text-xs md:text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={handleImageChange}
              />
              {(imagePreview || currentProduct?.image) && (
                <img
                  src={imagePreview || currentProduct?.image}
                  alt="Product Preview"
                  className="mt-2 md:mt-3 w-full h-24 sm:h-28 md:h-32 object-cover rounded-lg border"
                />
              )}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row justify-end gap-2 md:gap-3 pt-2">
            <Button
              type="button"
              onClick={() => {
                closeModal();
                resetForm();
              }}
              className="bg-gray-500 text-white px-4 py-2 text-sm md:text-base rounded-lg hover:bg-gray-600 transition"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 text-sm md:text-base rounded-lg hover:bg-blue-700 transition"
              disabled={isLoading}
            >
              {isLoading
                ? "Processing..."
                : modalMode === "add"
                ? "Add Product"
                : "Save Changes"}
            </Button>
          </div>
        </form>
      </Modal>
    </Layout>
  );
};

export default ProductManagement;

