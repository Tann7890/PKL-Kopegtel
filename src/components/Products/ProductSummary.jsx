import formatToIDR from "../../utils/formatCurrency";

const ProductSummary = ({ products }) => {
  if (!products.length) return null;

  const totalValue = products.reduce(
    (sum, product) => sum + Number(product.price || 0),
    0
  );
  const availableCount = products.filter(
    (product) => product.stockStatus === "available"
  ).length;

  const Card = ({ label, value }) => (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
      <p className="text-xs font-medium text-gray-500 mb-1">
        {label}
      </p>
      <p className="text-xl font-bold text-gray-900">{value}</p>
    </div>
  );

  return (
    <section className="grid gap-3 md:grid-cols-3">
      <Card label="Total Products" value={products.length} />
      <Card label="Ready Stock" value={availableCount} />
      <Card label="Catalog Value" value={formatToIDR(totalValue)} />
    </section>
  );
};

export default ProductSummary;

