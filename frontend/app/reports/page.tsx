"use client";
import { useEffect, useState } from "react";
import { itemService } from "@/services/itemService";
import { ProfitRow } from "@/types";

export default function ReportsPage() {
  const [rows, setRows] = useState<ProfitRow[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    itemService.getProfitReport().then(setRows).catch((e) => setError(e.message));
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">📊 Báo cáo lợi nhuận</h1>
      {error && <p className="text-red-400">{error} — Hãy đăng nhập trước</p>}
      <table className="w-full border-collapse">
        <thead><tr className="bg-gray-800">
          {["Tên","SL","Giá bán","Giá vốn","Lợi nhuận ước tính"].map(h => (
            <th key={h} className="border border-gray-700 px-4 py-2 text-left text-sm">{h}</th>
          ))}
        </tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-gray-700">
              <td className="px-4 py-2">{r.name}</td>
              <td className="px-4 py-2">{r.quantity}</td>
              <td className="px-4 py-2 text-green-400">{r.price.toLocaleString()}đ</td>
              <td className="px-4 py-2 text-red-400">{r.cost_price.toLocaleString()}đ</td>
              <td className="px-4 py-2 text-yellow-400 font-bold">{r.profit.toLocaleString()}đ</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
