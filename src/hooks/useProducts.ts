"use client";
import { useQuery } from "@tanstack/react-query";
import { Product } from "@/src/app/_components/types/product.type";
import { serverFetch } from "../lib/http-service/http-service";

export function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: () => serverFetch<Product[]>("products", { method: "GET" }),
    staleTime: 60000,
    refetchOnWindowFocus: false,
  });
}


