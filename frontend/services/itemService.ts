import { apiClient } from "./apiClient";
import { Item, ProfitRow } from "@/types";
export const itemService = {
  async getItems(): Promise<Item[]> {
    const { data } = await apiClient.get<Item[]>("/items/");
    return data;
  },
  async createItem(payload: Partial<Item>) {
    const { data } = await apiClient.post("/items/", payload);
    return data;
  },
  async updateItem(id: number, payload: Partial<Item>) {
    const { data } = await apiClient.put(`/items/${id}`, payload);
    return data;
  },
  async adjustStock(item_id: number, delta: number, reason?: string) {
    const { data } = await apiClient.post("/items/adjust-stock", { item_id, delta, reason });
    return data;
  },
  async getProfitReport(): Promise<ProfitRow[]> {
    const { data } = await apiClient.get<ProfitRow[]>("/reports/profit");
    return data;
  },
};
