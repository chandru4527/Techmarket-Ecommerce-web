import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { get, post, patch, del } from "../../api/axios";
import Endpoints from "../../api/Endpoints";

const ADMIN_PRODUCTS_KEY = ["admin-products"];

// Get all products
export const useGetAllProducts = (params = {}) => useQuery({
    queryKey: [...ADMIN_PRODUCTS_KEY, params],
    queryFn: () => get(Endpoints.PRODUCTS_ADMIN, params),
    staleTime: 5 * 60 * 1000,
    retry: false,
});

// Create product
export const useCreateProduct = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data) => post(Endpoints.PRODUCTS_ADMIN, data),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ADMIN_PRODUCTS_KEY,
            });
        },
    });
};

// Update product
export const useUpdateProduct = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }) =>
            patch(`${Endpoints.PRODUCTS_ADMIN}/${id}`, data),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: ADMIN_PRODUCTS_KEY,
            });

            queryClient.invalidateQueries({
                queryKey: [...ADMIN_PRODUCTS_KEY, variables.id],
            });
        },
    });
};

// Delete product
export const useDeleteProduct = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id) =>
            del(`${Endpoints.PRODUCTS_ADMIN}/${id}`),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ADMIN_PRODUCTS_KEY,
            });
        },
    });
};