import type { Product } from '../types/product';
import ProductCard from './ProductCard';

type Props = {
    products: Product[];
    selectedIds: number[];
    onToggle: (id: number) => void;
};

export default function ProductGrid({ products, selectedIds, onToggle }: Props) {
    return (
<div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-700">All Products</h2>
        <span className="text-sm text-gray-400">{selectedIds.length}/3 selected</span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            isSelected={selectedIds.includes(product.id)}
            onToggle={onToggle}
            isDisabled={selectedIds.length >= 3 && !selectedIds.includes(product.id)}
          />
        ))}
      </div>
    </div>
    );
}