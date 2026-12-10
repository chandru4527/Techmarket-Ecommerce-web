import { useQuery } from "@tanstack/react-query";

import { get } from "../../api/axios";
import Endpoints from "../../api/Endpoints";

export const useDashboard = () =>  useQuery({
        queryKey: ["admin-dashboard"],
        queryFn: () => get(Endpoints.DASHBOARD),
        staleTime: 5 * 60 * 1000,
        retry: false
    });