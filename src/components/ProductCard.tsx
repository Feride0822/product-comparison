import type { Product } from "../types/product";

type Props = {
  product: Product;
  isSelected: boolean;
  onToggle: (id: number) => void;
  isDisabled: boolean;
};

export default function ProductCard({
  product,
  isSelected,
  onToggle,
  isDisabled,
}: Props) {
  return (
    <div
      className={`rounded-2xl border-2 p-4 transition-all duration-200 ${isSelected ? "border-blue-500 bg-blue-50" : "border-gray-200 bg-white hover:border-gray-300"}`}
    >
      <div className="mb-3">
        <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">
          {product.brand}
        </span>
        <h3 className="text-lg font-semibold text-gray-800 mt-0.5">
          {product.name}
        </h3>
        <p className="text-blue-600 font-bold text-xl mt-1">${product.price}</p>
      </div>

      <div className="text-sm text-gray-500 space-y-1 mb-4">
        <p>{product.display}</p>
        <p>{product.processor}</p>
        <p>
          {product.ram} RAM · {product.storage}
        </p>
      </div>

      <button
        onClick={() => onToggle(product.id)}
        disabled={isDisabled}
        className={`w-full py-2 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
          isSelected
            ? "bg-blue-500 text-white hover:bg-blue-600"
            : isDisabled
              ? "bg-gray-100 text-gray-300 cursor-not-allowed"
              : "bg-gray-100 text-gray-600 hover:bg-gray-300 hover:text-blue-800"
        }`}
      >
        {isSelected ? "✓ Added to Compare" : "Compare"}
      </button>
    </div>
  );
}
