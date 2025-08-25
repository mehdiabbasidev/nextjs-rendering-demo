import { Product } from "@/src/app/_components/types/product.type";

export function randomizeValue(products: Product[] = []): Product[] {
  return products.map((p) => ({
    ...p,
    price: Math.floor(Math.random() * 1000),
    image: `/images/img${p.id}.jpg`
  }));
}
