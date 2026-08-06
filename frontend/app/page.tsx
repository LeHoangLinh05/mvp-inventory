"use client";
import { useEffect, useState } from "react";
import { itemService } from "@/services/itemService";
import { Item } from "@/types";

export default function HomePage() {
  const [items, setItems] = useState<Item[]>([]);
  const [delta, setDelta] = useState<Record<number, number>>({});

  useEffect(() => { itemService.getItems().then(setItems).catch(console.error); }, []);

  const adjust = async (id: number) => {
    await itemService.adjustStock(id, delta[id] ?? 0);
    itemService.getItems().then(setItems);
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Quản lý tồn kho</h1>
      <a href="/auth"><button className="bg-blue-600 px-4 py-2 rounded text-sm">Đăng nhập</button></a>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead><tr className="bg-gray-800">
            {["SKU","Tên","SL","Giá bán","Giá vốn (!)","Điều chỉnh"].map(h => (
              <th key={h} className="border border-gray-700 px-4 py-2 text-left text-sm">{h}</th>
            ))}
          </tr></thead>
          <tbody>
            {items.map(item => (
              <tr key={item.id} className="border-b border-gray-700 hover:bg-gray-800">
                <td className="px-4 py-2 text-sm text-gray-400">{item.sku}</td>
                <td className="px-4 py-2">{item.name}</td>
                <td className="px-4 py-2">{item.quantity}</td>
                <td className="px-4 py-2 text-green-400">{item.price.toLocaleString()}đ</td>
                <td className="px-4 py-2 text-red-400">{item.cost_price.toLocaleString()}đ</td>
                <td className="px-4 py-2 flex gap-2">
                  <input type="number" defaultValue={0}
                    onChange={(e) => setDelta(d => ({ ...d, [item.id]: Number(e.target.value) }))}
                    className="w-20 bg-gray-700 border border-gray-600 rounded px-2 py-1 text-sm" />
                  <button onClick={() => adjust(item.id)}
                    className="bg-yellow-600 hover:bg-yellow-700 px-3 py-1 rounded text-sm">Sửa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
