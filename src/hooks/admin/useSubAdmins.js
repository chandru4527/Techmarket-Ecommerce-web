import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { get, post, patch, del } from "../../api/axios";
import Endpoints from "../../api/Endpoints";

const SUB_ADMIN_KEY = ["sub-admins-admin"];

// Get sub-admins
export const useAllSubAdmins = (params = {}) => useQuery({
    queryKey: [...SUB_ADMIN_KEY, params],
    queryFn: () => get(Endpoints.SUB_ADMINS, params),
    staleTime: 5 * 60 * 1000,
    retry: false,
});

// Create sub-admin
export const useCreateSubAdmin = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data) => post(Endpoints.SUB_ADMINS, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: SUB_ADMIN_KEY });
        },
    });
};

// Edit sub-admin
export const useEditSubAdmin = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }) => patch(`${Endpoints.SUB_ADMINS}/${id}`, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: SUB_ADMIN_KEY });
        },
    });
};

// Delete sub-admin
export const useDeleteSubAdmin = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id) => del(`${Endpoints.SUB_ADMINS}/${id}`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: SUB_ADMIN_KEY });
        },
    });
};