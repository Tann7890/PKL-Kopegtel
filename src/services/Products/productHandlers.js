import {
  createProduct,
  updateProduct,
  deleteProduct,
} from "./productService";

export const handleAddProduct = async (
  event,
  newProduct,
  fetchProducts,
  closeModal
) => {
  event.preventDefault();

  try {
    await createProduct(newProduct);
    await fetchProducts();
    closeModal();
    alert("Produk berhasil ditambahkan!");
  } catch (error) {
    alert(error.message || "Gagal menambahkan produk.");
  }
};

export const handleEditProduct = async (
  event,
  currentProduct,
  updatedProduct,
  fetchProducts,
  closeModal
) => {
  event.preventDefault();
  if (!currentProduct) return;

  try {
    await updateProduct(currentProduct.id, updatedProduct);
    await fetchProducts();
    closeModal();
    alert("Produk berhasil diperbarui!");
  } catch (error) {
    alert(error.message || "Gagal memperbarui produk.");
  }
};

export const handleDeleteProduct = async (id, fetchProducts, setIsLoading) => {
  const confirmed = window.confirm(
    "Apakah Anda yakin ingin menghapus produk ini?"
  );
  if (!confirmed) return;

  setIsLoading(true);
  try {
    await deleteProduct(id);
    await fetchProducts();
    alert("Produk berhasil dihapus!");
  } catch (error) {
    alert(error.message || "Gagal menghapus produk.");
  } finally {
    setIsLoading(false);
  }
};

export const handleSearchProduct = (
  event,
  products,
  setProducts,
  fetchProducts,
  setSearchKeyword
) => {
  const keyword = event.target.value.toLowerCase();
  setSearchKeyword(keyword);

  if (!keyword.trim()) {
    fetchProducts();
    return;
  }

  const filtered = products.filter((product) => {
    const name = product.productName?.toLowerCase() || "";
    const code = product.productCode?.toLowerCase() || "";
    const category = product.category?.toLowerCase() || "";
    return (
      name.includes(keyword) || code.includes(keyword) || category.includes(keyword)
    );
  });

  setProducts(filtered);
};

