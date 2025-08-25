
import type { Product } from "@/src/app/_components/types/product.type";


export default function ProductCard({ product }: { product: Product }) {
    const { id, name, price, image } = product;

    return (
        <div className="border rounded-lg p-4 shadow-sm">
            <div className="mb-3">
                <img
                    className="w-32 h-24 border-2 border-solid object-cover rounded"
                    src={image}
                    alt={name}
                    loading="lazy"
                />
            </div>
            <div className="text-lg font-semibold">
                Id : <span className="text-sky-600">{id}</span>
            </div>
            <div className="text-lg font-semibold">
                Name : <span className="text-sky-600">{name}</span>
            </div>
            <div className="text-lg font-semibold">
                Price : <span className="text-sky-600">{price}€</span>
            </div>
        </div>
    );
}
