import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MenuItem {
    id: bigint;
    name: string;
    description: string;
    category: string;
    price: bigint;
}
export interface ShopInfo {
    name: string;
    address: string;
}
export interface backendInterface {
    addMenuItem(name: string, description: string, price: bigint, category: string): Promise<bigint>;
    getAllMenuItems(): Promise<Array<MenuItem>>;
    getItemsByCategory(category: string): Promise<Array<MenuItem>>;
    getShopInfo(): Promise<ShopInfo>;
    removeMenuItem(id: bigint): Promise<void>;
    updateMenuItem(id: bigint, name: string, description: string, price: bigint, category: string): Promise<void>;
}
