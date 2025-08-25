import ProductList from "@/src/app/_components/product/product-list";
import { serverFetch } from "@/src/lib/http-service/http-service";
import { Product } from "@/src/app/_components/types/product.type";
import PageHeader from "@/src/app/_components/page-header/page-header";
import { LinesBox } from "@/src/app/_components/lines-box/lines-box";
import PageLoadTimer from "../../_components/page-load-timer/page-load-timer";
import { randomizeValue } from "@/src/lib/utils/randomize-value";
import ResourceList from "../../_components/resource-list/resourse-list";

// -----------------------------------------------------------------
export const dynamic = "force-static";
async function getProducts(): Promise<Product[]> {
  return serverFetch("products", { cache: "force-cache" });
}
// -----------------------------------------------------------------



export default async function ProductsPage() {
  const serverRenderTime = new Date().toLocaleTimeString();
  const products = await getProducts();
  return (
    <div>
      <PageHeader type="SSG" serverRenderTime={serverRenderTime} />
      <PageLoadTimer />
      <ProductList productList={randomizeValue(products ?? [])} />
      <ResourceList />
      <div>
        <LinesBox lines={[
          'SSG',
          'Build-time HTML (pre-rendered)',
          'export const dynamic = "force-static"  OR  fetch(...,{ cache: "force-cache" })',
          'Ultra-fast initial load; no per-request compute',
          'Stale until next build'
        ]} />
      </div>
      <div dir="rtl">
        <LinesBox lines={[
          'در HTML، SSG در زمان بیلد ساخته می‌شود و برای همهٔ درخواست‌ها سرو می‌شود.',
          'خیلی سریع است اما تا بیلد بعدی ثابت می‌ماند (به‌روز نمی‌شود).',
          'برای صفحات کم‌تغییر (درباره ما/راهنما/بلاگ ثابت) عالی است.'
        ]} />
      </div>

    </div>
  );
}
