import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { get, post, patch, del } from "../../api/axios";
import Endpoints from "../../api/Endpoints";

const ADMIN_CATEGORIES_KEY = ["admin-categories"];

// get categories
export const useGetallCategories = (params = {}) => useQuery({
    queryKey: [...ADMIN_CATEGORIES_KEY, params],
    queryFn: () => get(Endpoints.CATEGORIES_ADMIN, params ),
    staleTime: 5 * 60 * 1000,
    retry: false,
});

// create category
export const useCreateCategories = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data) => post(Endpoints.CATEGORIES_ADMIN, data),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ADMIN_CATEGORIES_KEY }),
    });
};

// update category
export const useUpdateCategories = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }) => patch(`${Endpoints.CATEGORIES_ADMIN}/${id}`, data),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ADMIN_CATEGORIES_KEY }),
    });
};

// delete category
export const useDeleteCategories = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id) => del(`${Endpoints.CATEGORIES_ADMIN}/${id}`),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ADMIN_CATEGORIES_KEY }),
    });
};