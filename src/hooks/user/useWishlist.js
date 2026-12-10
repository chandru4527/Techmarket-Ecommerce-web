import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

// api
import { get, post, del } from "../../api/axios";
import Endpoints from "../../api/Endpoints";

// get wishlist
export const useWishlist = () => {
    return useQuery({
        queryKey: ["wishlist"],
        queryFn: () => get(Endpoints.WISHLIST),
        staleTime: 5 * 60 * 1000,
        retry: false
    });
};

// toggle wishlist
export const useToggleWishlist = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id) => post(`${Endpoints.WISHLIST}/${id}`),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["wishlist"]
            });
        },
        retry: false
    });
};

// clear wishlist
export const useClearWishlist = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: () => del(Endpoints.WISHLIST),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["wishlist"]
            });
        },
        retry: false
    });
};