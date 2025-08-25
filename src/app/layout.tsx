import "./globals.css";
import Providers from "@/src/lib/providers/providers";

export const metadata = {
  title: "Next.js Rendering Demo",
  description: "CSR, SSR, SSG, ISR, RSC & Hybrid showcase",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container mx-auto p-6">
          <Providers>
            {children}
          </Providers>
        </div>
      </body>
    </html>
  );
}
