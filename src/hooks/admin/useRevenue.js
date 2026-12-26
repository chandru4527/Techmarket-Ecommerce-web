import { useQuery } from "@tanstack/react-query";

import { get } from "../../api/axios";
import Endpoints from "../../api/Endpoints";

const REVENUE_KEY = ["admin-revenue"];

export const useRevenue = () => useQuery({
    queryKey: REVENUE_KEY,
    queryFn: () => get(Endpoints.ADMIN_REVENUE),
    staleTime: 5 * 60 * 1000,
    retry: false,
});