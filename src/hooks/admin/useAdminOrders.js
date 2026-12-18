import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { get, post, patch, del } from "../../api/axios";
import Endpoints from "../../api/Endpoints";

const ADMIN_ORDERS_KEY = ["admin-orders"];

// Get all orders
export const useAdminOrders = (params = {}) => useQuery({
    queryKey: [...ADMIN_ORDERS_KEY, params],
    queryFn: () => get(Endpoints.ORDERS_ADMIN, params),
});
