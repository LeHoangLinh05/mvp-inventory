"use client";
import { useAuthStore } from "@/stores/authStore";
import Link from "next/link";

export default function Navbar() {
  const { token, role, logout } = useAuthStore();

  return (
    <header className="border-b border-gray-800 p-4 bg-gray-950">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-blue-500">📦 Inventory</Link>
        <nav className="flex items-center gap-4">
          <Link href="/" className="hover:text-blue-400 text-sm">Tồn kho</Link>
          {role === "admin" && (
            <Link href="/reports" className="hover:text-blue-400 text-sm">Báo cáo</Link>
          )}
          {token ? (
            <button
              onClick={logout}
              className="bg-red-700 hover:bg-red-600 px-3 py-1 rounded text-sm"
            >
              Đăng xuất
            </button>
          ) : (
            <Link href="/auth" className="bg-blue-600 hover:bg-blue-500 px-3 py-1 rounded text-sm">
              Đăng nhập
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
