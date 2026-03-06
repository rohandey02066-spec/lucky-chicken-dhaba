import { useQuery } from "@tanstack/react-query";
import type { MenuItem, ShopInfo } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllMenuItems() {
  const { actor, isFetching } = useActor();
  return useQuery<MenuItem[]>({
    queryKey: ["menuItems"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllMenuItems();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetShopInfo() {
  const { actor, isFetching } = useActor();
  return useQuery<ShopInfo>({
    queryKey: ["shopInfo"],
    queryFn: async () => {
      if (!actor)
        return {
          name: "Lucky Chicken Dhaba",
          address: "Front of Fork and Spoon, Italva Road, Navsari",
        };
      return actor.getShopInfo();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetItemsByCategory(category: string) {
  const { actor, isFetching } = useActor();
  return useQuery<MenuItem[]>({
    queryKey: ["menuItems", category],
    queryFn: async () => {
      if (!actor) return [];
      if (category === "All") return actor.getAllMenuItems();
      return actor.getItemsByCategory(category);
    },
    enabled: !!actor && !isFetching,
  });
}
