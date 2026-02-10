const ProductFilters = ({
  filters,
  categories,
  onChange,
  onReset,
  onPrint,
  isLoading,
}) => {
  return (
    <section className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
      <div className="flex flex-wrap items-end gap-3 mb-3">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Search
          </label>
          <input
            type="text"
            value={filters.search || ""}
            onChange={(e) => onChange({ search: e.target.value })}
            placeholder="Cari produk atau SKU..."
            className="w-full px-3 py-2 text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div className="min-w-[140px]">
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Category
          </label>
          <select
            value={filters.category || ""}
            onChange={(e) => onChange({ category: e.target.value })}
            className="w-full px-3 py-2 text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        <div className="min-w-[140px]">
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Stock
          </label>
          <select
            value={filters.stockStatus || ""}
            onChange={(e) => onChange({ stockStatus: e.target.value })}
            className="w-full px-3 py-2 text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          >
            <option value="">All Status</option>
            <option value="available">Available</option>
            <option value="out of stock">Out of Stock</option>
          </select>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 justify-between pt-2 border-t border-gray-100">
        <div className="text-xs text-gray-500">
          {isLoading ? "Loading..." : `${filters.search || filters.category || filters.stockStatus ? "Filtered" : "All products"}`}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onReset}
            className="px-3 py-1.5 text-xs rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Reset
          </button>
          {/* <button
            type="button"
            onClick={onPrint}
            className="px-3 py-1.5 text-xs rounded-md bg-gray-900 text-white hover:bg-gray-800 transition-colors"
          >
            Print
          </button> */}
        </div>
      </div>
    </section>
  );
};

export default ProductFilters;

