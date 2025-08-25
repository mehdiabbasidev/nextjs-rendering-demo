import { LinkItem } from "./_components/link-item/link-item";

export default function Home() {
  return (
    <main>
      <h1 className="text-2xl font-bold mb-4">Types of Component Rendering Methods in Next.js</h1>
      <ul className="list-disc pl-5">
        <LinkItem href="/ProductsPageCSR" text="CSR Rendering" />
        <LinkItem href="/ProductsPageSSR" text="SSR Rendering" />
        <LinkItem href="/ProductsPageSSG" text="SSG Rendering" />
        <LinkItem href="/ProductsPageISR" text="ISR Rendering" />
        <LinkItem href="/ProductsPageRSC" text="RSC Rendering" />
      </ul>
    </main>
  );
}
