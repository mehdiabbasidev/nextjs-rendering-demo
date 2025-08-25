import { Product } from "@/src/app/_components/types/product.type";
import ProductCard from "./product-card";

export default function ProductList({ productList }: { productList: Product[] }) {
  if (!productList || productList.length === 0) {
    return <p className="text-gray-500">No products found.</p>;
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {productList.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
