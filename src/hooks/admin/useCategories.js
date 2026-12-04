import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { get, post, patch, del } from "../../api/axios";
import Endpoints from "../../api/Endpoints";

const ADMIN_CATEGORIES_KEY = ["admin-categories"];

export const useAllCategories = (params = {}) => useQuery({
    queryKey: [...ADMIN_CATEGORIES_KEY, params],
    queryFn: () => get(Endpoints.CATEGORIES_ADMIN, params),
    staleTime: 5 * 60 * 1000,
    retry: false,
});

export const useCreateCategory = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data) => post(Endpoints.CATEGORIES_ADMIN, data),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ADMIN_CATEGORIES_KEY }),
    });
};

export const useUpdateCategory = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }) => patch(`${Endpoints.CATEGORIES_ADMIN}/${id}`, data),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ADMIN_CATEGORIES_KEY }),
    });
};

export const useDeleteCategory = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id) => del(`${Endpoints.CATEGORIES_ADMIN}/${id}`),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ADMIN_CATEGORIES_KEY }),
    });
};