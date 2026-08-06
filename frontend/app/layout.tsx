import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "MVP Inventory", description: "Inventory management" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi"><body className="bg-gray-900 text-gray-100 min-h-screen">
      <header className="border-b border-gray-800 p-4 bg-gray-950">
        <div className="container mx-auto flex justify-between items-center">
          <a href="/" className="text-xl font-bold text-blue-500">📦 Inventory</a>
          <nav className="space-x-4">
            <a href="/" className="hover:text-blue-400">Tồn kho</a>
            <a href="/reports" className="hover:text-blue-400">Báo cáo</a>
            <a href="/auth" className="hover:text-blue-400">Đăng nhập</a>
          </nav>
        </div>
      </header>
      <main className="container mx-auto p-6">{children}</main>
    </body></html>
  );
}
