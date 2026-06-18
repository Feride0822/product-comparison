import type { Product } from "../types/product";

type Props = {
  products: Product[];
  onRemove: (id: number) => void;
};

const fields: { label: string; key: keyof Product }[] = [
  { label: "Brand", key: "brand" },
  { label: "Price", key: "price" },
  { label: "Display", key: "display" },
  { label: "Processor", key: "processor" },
  { label: "RAM", key: "ram" },
  { label: "Storage", key: "storage" },
  { label: "Battery", key: "battery" },
  { label: "Camera", key: "camera" },
  { label: "OS", key: "os" },
];

export default function ComparisonTable({ products, onRemove }: Props) {
  const isDifferent = (key: keyof Product) =>
    new Set(products.map((product) => product[key])).size > 1;

  return (
    <div className="mb-10">
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Comparison</h2>
      <div className="overflow-x-auto rounded-2xl border border-gray-200">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-3 text-gray-400 font-medium w-32">
                Feature
              </th>
              {products.map((product) => (
                <th key={product.id} className="px-4 py-3 text-center">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-xs text-gray-400">
                      {product.brand}
                    </span>
                    <span className="font-semibold text-gray-800">
                      {product.name}
                    </span>
                    <button
                      onClick={() => onRemove(product.id)}
                      className="text-xs text-red-400 hover:text-red-600 transition-colors mt-1 border border-red-400 hover:border-red-600 rounded-xl px-2 py-1 cursor-pointer hover:bg-red-50"
                    >
                      ✕ Remove
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {fields.map(({ label, key }) => (
              <tr
                key={key}
                className={`border-b border-gray-100 last:border-0 transition-colors ${
                  isDifferent(key) ? "bg-amber-50" : "bg-white"
                }`}
              >
                <td className="px-4 py-3 text-gray-400 font-medium">{label}</td>
                {products.map((product) => (
                  <td
                    key={product.id}
                    className="px-4 py-3 text-center text-gray-700"
                  >
                    {key === "price"
                      ? `$${product[key]}`
                      : String(product[key])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-amber-600 mt-2">
        🟡 Highlighted rows have different values
      </p>
    </div>
  );
}
