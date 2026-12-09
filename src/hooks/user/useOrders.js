import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { post,get } from "../../api/axios";
import Endpoints from "../../api/Endpoints";

// Get user all orders
export const useOrders = () => {
    return useQuery({
        queryKey: ["order"],
        queryFn: async () => {
            const response = await get(Endpoints.ORDERS);
            console.log("Orders API Response:", response);
            return response;
        },
        staleTime: 5 * 60 * 1000,
        retry: false
    });
};

// create razorpay order
export const useCreateOrder = () => {
    return useMutation({
        mutationFn: async () => {
            return await post(Endpoints.CREATE_ORDER);
        },
        retry: false
    });
};

// verify razorpay payment
export const useVerifyPayment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (paymentData) => {
            return await post(Endpoints.VERIFY_PAYMENT, paymentData);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["cart"] });
            queryClient.invalidateQueries({ queryKey: ["orders"] });
            queryClient.invalidateQueries({ queryKey: ["products"] });
        },
        retry: false
    });
};