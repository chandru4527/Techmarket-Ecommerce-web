import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { get, post, patch, del } from "../../api/axios";
import Endpoints from "../../api/Endpoints";

const CART_KEY = ["cart"];

// Get Cart
export const useCart = () => {
    return useQuery({
        queryKey: CART_KEY,
        queryFn: async () => {
            const response = await get(Endpoints.CART);
            return response?.result;
        },
        staleTime: 5 * 60 * 1000,
        retry: false
    });
};

// Add to Cart
export const useAddToCart = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data) => post(Endpoints.CART, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: CART_KEY });
        }
    });
};

// Update Cart Quantity
export const useUpdateCartQuantity = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, quantity }) =>
            patch(`${Endpoints.CART}/${id}`, { quantity }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: CART_KEY });
        }
    });
};

// Remove from Cart
export const useRemoveFromCart = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id) => del(`${Endpoints.CART}/${id}`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: CART_KEY });
        }
    });
};

// Clear Cart
export const useClearCart = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: () => del(Endpoints.CART),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: CART_KEY });
        }
    });
};