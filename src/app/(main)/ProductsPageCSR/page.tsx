"use client";

import { useProducts } from "@/src/hooks/useProducts";
import ProductList from "@/src/app/_components/product/product-list";
import PageHeader from "@/src/app/_components/page-header/page-header";
import { LinesBox } from "@/src/app/_components/lines-box/lines-box";
import PageLoadTimer from "../../_components/page-load-timer/page-load-timer";
import { randomizeValue } from "@/src/lib/utils/randomize-value";
import ResourceList from "../../_components/resource-list/resourse-list";


export default function ProductsPage() {
  const { data: products, isLoading, isError } = useProducts();
  if (isLoading) return <p className="text-center text-lg">در حال بارگذاری…</p>;
  if (isError) return <p className="text-center text-red-500">خطا در دریافت اطلاعات!</p>;
  return (
    <div>
      <PageHeader type="CSR" />
      <PageLoadTimer />
      <ProductList productList={randomizeValue(products ?? [])} />


      <ResourceList />

      <div>
        <LinesBox lines={[
          "CSR",
          "use client",
          "useProducts() → axios in browser",
          "HTML first, then data via XHR/Fetch (check Network → XHR)"
        ]} />
      </div>
      <div dir="rtl">
        <LinesBox lines={[
          "در این روش، ابتدا HTML خالی (یا اسکلت‌بندی صفحه) به مرورگر ارسال می‌شود",
          "و سپس داده‌ها با درخواست AJAX/Fetch در مرورگر دریافت و در صفحه رندر می‌شوند.",
          "این یعنی تا وقتی درخواست داده کامل نشود، بخش محتوای اصلی دیده نمی‌شود.",
        ]} />
      </div>
    </div>
  );
}
