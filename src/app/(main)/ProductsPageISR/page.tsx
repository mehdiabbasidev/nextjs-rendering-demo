import { Product } from "@/src/app/_components/types/product.type";
import ProductList from "@/src/app/_components/product/product-list";
import { serverFetch } from "@/src/lib/http-service/http-service";
import PageHeader from "@/src/app/_components/page-header/page-header";
import { LinesBox } from "@/src/app/_components/lines-box/lines-box";
import PageLoadTimer from "../../_components/page-load-timer/page-load-timer";
import { randomizeValue } from "@/src/lib/utils/randomize-value";
import ResourceList from "../../_components/resource-list/resourse-list";



// -----------------------------------------------------------------
export const revalidate = 20;
async function getProducts(): Promise<Product[]> {
  return serverFetch("products");
}
// -----------------------------------------------------------------




export default async function ProductsPage() {
  const serverRenderTime = new Date().toLocaleTimeString();
  const products = await getProducts();
  return (
    <div>
      <PageHeader type="ISR" serverRenderTime={serverRenderTime} />
      <PageLoadTimer />
      <ProductList productList={randomizeValue(products ?? [])} />

      <ResourceList />

      <div>
        <LinesBox lines={[
          'ISR',
          'Static HTML + periodic regeneration',
          'export const revalidate = N',
          'Serves cached HTML; regenerates in background after N sec',
          'Balance of speed (SSG) + freshness (SSR)'
        ]} />
      </div>
      <div dir="rtl">
        <LinesBox lines={[
          'در ISR، ابتدا نسخهٔ کش‌شده سریع سرو می‌شود.',
          'پس از گذشت N ثانیه، اولین درخواست بعدی باعث بازسازی در پس‌زمینه می‌شود.',
          'ترکیبی از سرعت SSG و تازگی SSR است (فشار سرور پایین‌تر).',
          'برای دسته‌بندی‌ها/لیست‌های پر بازدید که گه‌گاهی تغییر می‌کنند مناسب است.'
        ]} />
      </div>

    </div>
  );
}
