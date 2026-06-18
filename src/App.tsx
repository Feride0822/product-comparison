import { useState, useEffect } from "react";
import { products } from "./data/products";
import ProductGrid from "./components/ProductGrid";
import ComparisonTable from "./components/ComparisonTable";

function App() {
  const [selectedIds, setSelectedIds] = useState<number[]>(() => {
    const saved = localStorage.getItem("compare");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("compare", JSON.stringify(selectedIds));
  }, [selectedIds]);

  const handleToggle = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length < 3
          ? [...prev, id]
          : prev,
    );
  };

  const handleRemove = (id: number) => {
    setSelectedIds((prev) => prev.filter((x) => x !== id));
  };

  const selectedProducts = products.filter((p) => selectedIds.includes(p.id));

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Product Comparison
          </h1>
          <p className="text-gray-400 mt-1">
            Select up to 3 products to compare
          </p>
        </div>

        {selectedProducts.length >= 2 && (
          <ComparisonTable
            products={selectedProducts}
            onRemove={handleRemove}
          />
        )}

        <ProductGrid
          products={products}
          selectedIds={selectedIds}
          onToggle={handleToggle}
        />
      </div>
    </div>
  );
}

export default App;
