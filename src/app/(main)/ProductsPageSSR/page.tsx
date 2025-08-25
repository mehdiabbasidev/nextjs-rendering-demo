import ProductList from "@/src/app/_components/product/product-list";
import { serverFetch } from "@/src/lib/http-service/http-service";
import { Product } from "@/src/app/_components/types/product.type";
import PageHeader from "@/src/app/_components/page-header/page-header";
import { LinesBox } from "@/src/app/_components/lines-box/lines-box";
import PageLoadTimer from "../../_components/page-load-timer/page-load-timer";
import { randomizeValue } from "@/src/lib/utils/randomize-value";
import ResourceList from "../../_components/resource-list/resourse-list";

// -----------------------------------------------------------------
export const dynamic = "force-dynamic";    // export const revalidate = 0;
async function getProducts(): Promise<Product[]> {
  return serverFetch("products", { cache: "no-store" });
}
// -----------------------------------------------------------------



export default async function ProductsPage() {
  const serverRenderTime = new Date().toLocaleTimeString();
  const products = await getProducts();
  return (
    <div>
      <PageHeader type="SSR" serverRenderTime={serverRenderTime} />
      <PageLoadTimer />
      <ProductList productList={randomizeValue(products ?? [])} />
      <ResourceList />
      <div>
        <LinesBox lines={[
          'SSR',
          'serverFetch() → fetch on server',
          'export const dynamic = "force-dynamic"  OR  fetch(...,{ cache: "no-store" })',
          'Full HTML per request (Network → Doc)',
          'Great SEO; fresh data each request'
        ]} />
      </div>
      <div dir="rtl">
        <LinesBox lines={[
          'در SSR، داده روی سرور واکشی و هر بار HTML کامل تولید می‌شود.',
          'برای سئو عالی و داده‌های لحظه‌ای (قیمت/موجودی) مناسب است.',
          'TTFB (Time To First Byte (مدت زمان تا دریافت اولین بایت)) کمی بیشتر از SSG/ISR است، اما محتوای اولیه کامل می‌آید.']} />
      </div>



    </div>
  );
}
