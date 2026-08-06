"use client";
import { Item } from "@/types";

interface Props {
  items: Item[];
  onAdjust: (id: number, delta: number) => void;
}

export default function ItemTable({ items, onAdjust }: Props) {
  const handleAdjust = (id: number, e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const delta = Number((form.elements.namedItem("delta") as HTMLInputElement).value);
    onAdjust(id, delta);
    form.reset();
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-800">
            {["SKU", "Tên", "SL", "Giá bán", "Giá vốn (!)", "Điều chỉnh"].map((h) => (
              <th key={h} className="border border-gray-700 px-4 py-2 text-left text-sm">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="border-b border-gray-700 hover:bg-gray-800">
              <td className="px-4 py-2 text-sm text-gray-400">{item.sku}</td>
              <td className="px-4 py-2">{item.name}</td>
              <td className="px-4 py-2">{item.quantity}</td>
              <td className="px-4 py-2 text-green-400">{item.price.toLocaleString()}đ</td>
              <td className="px-4 py-2 text-red-400">{item.cost_price.toLocaleString()}đ</td>
              <td className="px-4 py-2">
                <form onSubmit={(e) => handleAdjust(item.id, e)} className="flex gap-2">
                  <input
                    name="delta"
                    type="number"
                    defaultValue={0}
                    className="w-20 bg-gray-700 border border-gray-600 rounded px-2 py-1 text-sm"
                  />
                  <button
                    type="submit"
                    className="bg-yellow-600 hover:bg-yellow-700 px-3 py-1 rounded text-sm"
                  >
                    Sửa
                  </button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
