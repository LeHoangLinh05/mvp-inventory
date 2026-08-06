export interface User { id: number; username: string; email: string; role: string; }
export interface Item {
  id: number; sku: string; name: string; quantity: number;
  price: number; cost_price: number; is_active: boolean;
}
export interface Token { access_token: string; token_type: string; role: string; }
export interface ProfitRow { name: string; quantity: number; price: number; cost_price: number; profit: number; }
