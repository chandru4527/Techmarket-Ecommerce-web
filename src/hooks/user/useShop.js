import { useMutation, useQuery, useQueryClient, useInfiniteQuery } from "@tanstack/react-query";

import { get, post, put, patch } from "../../api/axios";
import Endpoints from "../../api/Endpoints";

// Get All Products
export const useAllProducts = (params = {}, options = {}) => useInfiniteQuery({
    queryKey: ["products", params],
    queryFn: ({ pageParam }) => get(Endpoints.PRODUCTS, {
        ...params,
        page: pageParam,
        limit: 12,
    }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
        const { currentPage, totalPages } = lastPage?.data?.result || {};
        return currentPage < totalPages ? currentPage + 1 : undefined;
    },
    enabled: options.enabled ?? true,
    staleTime: 5 * 60 * 1000,
    retry: false,
});

// Get Single Product
export const useSingleProduct = (slug) => useQuery({
    queryKey: ["product", slug],
    queryFn: () => get(Endpoints.PRODUCTS_SLUG(slug)),
    enabled: !!slug,
});

// Get All Categories
export const useCategories = () => useQuery({
    queryKey: ["categories"],
    queryFn: () => get(Endpoints.CATEGORIES),
    staleTime: 5 * 60 * 1000,
    retry: false
});