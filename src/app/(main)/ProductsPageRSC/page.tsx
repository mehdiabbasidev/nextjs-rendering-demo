import { Product } from "@/src/app/_components/types/product.type";
import ProductList from "@/src/app/_components/product/product-list";
import { serverFetch } from "@/src/lib/http-service/http-service";
import PageHeader from "@/src/app/_components/page-header/page-header";
import { LinesBox } from "@/src/app/_components/lines-box/lines-box";
import PageLoadTimer from "../../_components/page-load-timer/page-load-timer";
import { randomizeValue } from "@/src/lib/utils/randomize-value";
import ResourceList from "../../_components/resource-list/resourse-list";


// -----------------------------------------------------------------
async function getProducts(): Promise<Product[]> {
  return serverFetch<Product[]>("products", { cache: "force-cache" });
}
// -----------------------------------------------------------------





export default async function ProductsPage() {
  const serverRenderTime = new Date().toLocaleTimeString();
  const products = await getProducts();

  return (
    <div>
      <PageHeader type="RSC" serverRenderTime={serverRenderTime} />
      <PageLoadTimer />
      <ProductList productList={randomizeValue(products ?? [])} />
      <ResourceList />
      <div>
        <LinesBox lines={[
          'RSC',
          'No "use client" → server components by default',
          'Minimal/zero JS sent for server parts (no hydration)',
          'fetch on server (e.g., cache: "no-store" or data cache)',
          'Great SEO; compose with client components for interactivity'
        ]} />
      </div>
      <div dir="rtl">
        <LinesBox lines={[
          'در RSC، بخش‌های سروری بدون هایدریشن و با حداقل جاوااسکریپت ارسال می‌شوند.',
          'سریع‌تر و سبک‌تر؛ مناسب برای سئو و نمایش داده‌های سروری.',
        ]} />
      </div>

    </div>
  );
}
