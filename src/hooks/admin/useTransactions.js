import { useQuery } from "@tanstack/react-query";

import { get } from "../../api/axios";
import Endpoints from "../../api/Endpoints";

const ADMIN_TRANSACTIONS_KEY = ["admin-transactions"];

export const useAdminTransactions = (params = {}, options = {}) =>
    useQuery({
        queryKey: [...ADMIN_TRANSACTIONS_KEY, params],
        queryFn: () => get(Endpoints.ADMIN_TRANSACTIONS, params),
        staleTime: 5 * 60 * 1000,
        retry: false,
        ...options,
    });