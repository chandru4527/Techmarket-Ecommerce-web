import { useSearchParams } from "react-router-dom";
import { useDebounce } from "use-debounce";
import { MdReceiptLong, MdVisibility } from "react-icons/md";

// Components
import PageHeader from "../../components/PageHeader";
import TableToolbar from "../../components/table/TableToolbar";
import Table from "../../components/table/Table";
import TableActionsButtons from "../../components/table/TableActionButtons";
import EmptyState from "../../components/EmptyState";
import Button from "../../components/Button";
import Badge from "../../components/Badge";

// Hooks
import { useAdminTransactions } from "../../hooks/admin/useTransactions";

// Store
import useModalStore from "../../store/useModalStore";

// Utils
import { formatCurrency, formatDateTime } from "../../utils/formatters";

const Transactions = () => {
    
    const { openModal } = useModalStore();

    const [searchParams, setSearchParams] = useSearchParams();

    const searchValues = {
        search: searchParams.get("search") || "",
    };

    const filterValues = {
        paymentStatus: searchParams.get("paymentStatus") || "",
        paymentMethod: searchParams.get("paymentMethod") || "",
    };

    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    const pageSize = Math.max(1, Number(searchParams.get("limit")) || 10);

    const [debouncedSearch] = useDebounce(searchValues.search, 500);

    const params = {
        ...(debouncedSearch.trim() && {
            search: debouncedSearch.trim(),
        }),
        ...(filterValues.paymentStatus && {
            paymentStatus: filterValues.paymentStatus,
        }),
        ...(filterValues.paymentMethod && {
            paymentMethod: filterValues.paymentMethod,
        }),
        page,
        limit: pageSize,
    };

    const {
        data,
        isLoading,
        isError,
        error,
        refetch,
        isFetching,
    } = useAdminTransactions(params);

    const transactions = data?.result?.transactions || [];
    const totalTransactions = data?.result?.totalTransactions || 0;
    const totalPages = Math.max(1, data?.result?.totalPages || 1);

    // Update URL params
    const updateParams = (updates) => {
        setSearchParams((previous) => {
            const next = new URLSearchParams(previous);

            Object.entries(updates).forEach(([key, value]) => {
                if (value === "" || value === null || value === undefined) {
                    next.delete(key);
                } else {
                    next.set(key, String(value));
                }
            });

            return next;
        });
    };

    // Search
    const handleSearchChange = (key, value) => {
        updateParams({
            search: value,
            page: 1,
        });
    };

    // Filters
    const handleFilterChange = (key, value) => {
        updateParams({
            [key]: value,
            page: 1,
        });
    };

    // Reset
    const handleReset = () => {
        setSearchParams({});
    };

    // Pagination
    const handlePageChange = (nextPage) => {
        updateParams({ page: nextPage });
    };

    const handlePageSizeChange = (size) => {
        updateParams({
            limit: size,
            page: 1,
        });
    };

    const isResetDisabled =
        !searchValues.search &&
        !filterValues.paymentStatus &&
        !filterValues.paymentMethod &&
        !searchParams.has("page") &&
        !searchParams.has("limit");

    // View Transaction
    const handleView = (transaction) => {
        openModal({
            icon: MdReceiptLong,
            title: "Transaction Details",
            size: "lg",
            content: (
                <div className="space-y-5">
                    <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                        <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                            Transaction ID
                        </p>
                        <p className="mt-1 break-all text-sm font-bold text-gray-800">
                            {transaction.transactionId || "-"}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                Order ID
                            </p>
                            <p className="mt-1 text-sm font-semibold text-gray-800">
                                {transaction.orderId || "-"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                Transaction Date
                            </p>
                            <p className="mt-1 text-sm font-semibold text-gray-800">
                                {formatDateTime(transaction.transactionDate)}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                Customer Name
                            </p>
                            <p className="mt-1 text-sm font-semibold text-gray-800">
                                {transaction.customerName || "-"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                Customer Email
                            </p>
                            <p className="mt-1 break-all text-sm font-semibold text-gray-800">
                                {transaction.customerEmail || "-"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                Payment Method
                            </p>
                            <p className="mt-1 text-sm font-semibold text-gray-800">
                                {transaction.paymentMethod === "razorpay"
                                    ? "Razorpay"
                                    : "Cash on Delivery"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                Payment Provider
                            </p>
                            <p className="mt-1 text-sm font-semibold text-gray-800">
                                {transaction.paymentProvider || "-"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                Payment Status
                            </p>
                            <div className="mt-2">
                                <Badge
                                    variant={
                                        statusVariants[transaction.paymentStatus] || "default"
                                    }
                                >
                                    {statusLabels[transaction.paymentStatus] || "Unknown"}
                                </Badge>
                            </div>
                        </div>

                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                Refund Status
                            </p>
                            <p className="mt-1 text-sm font-semibold capitalize text-gray-800">
                                {transaction.refundStatus || "none"}
                            </p>
                        </div>
                    </div>

                    <div className="rounded-lg border border-gray-200 p-4">
                        <h3 className="mb-4 font-semibold text-gray-800">
                            Payment Summary
                        </h3>

                        <div className="space-y-3">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-500">Transaction Amount</span>
                                <span className="font-semibold text-gray-800">
                                    {formatCurrency(transaction.amount || 0)}
                                </span>
                            </div>

                            <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-500">Refunded Amount</span>
                                <span className="font-semibold text-red-600">
                                    {formatCurrency(transaction.refundAmount || 0)}
                                </span>
                            </div>

                            <div className="border-t border-gray-200 pt-3">
                                <div className="flex items-center justify-between">
                                    <span className="font-semibold text-gray-700">
                                        Net Amount
                                    </span>
                                    <span className="text-lg font-bold text-blue-600">
                                        {formatCurrency(transaction.netAmount || 0)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ),
            action: {
                variant: "theme",
            },
        });
    };

    const statusLabels = {
        paid: "Success",
        pending: "Pending",
        failed: "Failed",
        refunded: "Refunded",
    };

    const statusVariants = {
        paid: "success",
        pending: "warning",
        failed: "danger",
        refunded: "info",
    };

    // Table columns
    const columns = [
        {
            key: "transactionId",
            label: "Transaction ID",
            minWidth: "160px",
            render: (row) => (
                <p className="max-w-40 truncate text-xs font-semibold text-gray-800">
                    {row.transactionId || "-"}
                </p>
            ),
        },
        {
            key: "orderId",
            label: "Order ID",
            minWidth: "130px",
            render: (row) => (
                <p className="text-xs font-semibold text-gray-800">
                    {row.orderId || "-"}
                </p>
            ),
        },
        {
            key: "customer",
            label: "Customer",
            minWidth: "180px",
            render: (row) => (
                <div>
                    <p className="font-medium text-gray-800">
                        {row.customerName || "-"}
                    </p>
                    <p className="text-xs text-gray-500">
                        {row.customerEmail || "-"}
                    </p>
                </div>
            ),
        },
        {
            key: "paymentMethod",
            label: "Payment Method",
            minWidth: "140px",
            render: (row) => (
                <span className="text-sm font-medium text-gray-700">
                    {row.paymentMethod === "razorpay"
                        ? "Razorpay"
                        : "Cash on Delivery"}
                </span>
            ),
        },
        {
            key: "amount",
            label: "Amount",
            render: (row) => (
                <span className="font-semibold text-gray-800">
                    {formatCurrency(row.amount || 0)}
                </span>
            ),
        },
        {
            key: "netAmount",
            label: "Net Amount",
            render: (row) => (
                <span className="font-semibold text-gray-700">
                    {formatCurrency(row.netAmount || 0)}
                </span>
            ),
        },
        {
            key: "paymentStatus",
            label: "Status",
            render: (row) => (
                <Badge
                    variant={statusVariants[row.paymentStatus] || "default"}
                >
                    {statusLabels[row.paymentStatus] || "Unknown"}
                </Badge>
            ),
        },
        {
            key: "transactionDate",
            label: "Date",
            minWidth: "160px",
            render: (row) => (
                <span className="whitespace-nowrap text-sm text-gray-600">
                    {formatDateTime(row.transactionDate)}
                </span>
            ),
        },
        {
            key: "actions",
            label: "Actions",
            render: (row) => (
                <TableActionsButtons
                    row={row}
                    onView={handleView}
                />
            ),
        },
    ];

    // Error state
    if (isError) {
        return (
            <EmptyState
                icon={MdReceiptLong}
                title="Failed to Load Transactions"
                variant="minimal"
                description={
                    error?.message ||
                    "Something went wrong while fetching transaction records. Please try again."
                }
                size="md"
                action={
                    <Button
                        type="button"
                        variant="themeDark"
                        onClick={refetch}
                        disabled={isFetching}
                        text={isFetching ? "Retrying..." : "Try Again"}
                    />
                }
            />
        );
    }

    return (
        <div className="space-y-5">
            <PageHeader
                titleIcon={MdReceiptLong}
                title="Transactions"
                description="Monitor and track all customer payment transactions."
                onRefresh={refetch}
                refreshLoading={isFetching}
            />

            <TableToolbar
                searchFields={[
                    {
                        key: "search",
                        type: "search",
                        label: "Search Transactions",
                        placeholder: "Search transaction ID, order ID or customer...",
                    },
                ]}
                searchValues={searchValues}
                onSearchChange={handleSearchChange}
                filters={[
                    {
                        key: "paymentStatus",
                        label: "Payment Status",
                        placeholder: "All Status",
                        options: [
                            { label: "Success", value: "paid" },
                            { label: "Pending", value: "pending" },
                            { label: "Failed", value: "failed" },
                            { label: "Refunded", value: "refunded" },
                        ],
                    },
                    {
                        key: "paymentMethod",
                        label: "Payment Method",
                        placeholder: "All Methods",
                        options: [
                            { label: "Razorpay", value: "razorpay" },
                            { label: "Cash on Delivery", value: "cod" },
                        ],
                    },
                ]}
                filterValues={filterValues}
                onFilterChange={handleFilterChange}
                onReset={handleReset}
                isResetDisabled={isResetDisabled}
            />

            <Table
                columns={columns}
                data={transactions}
                loading={isLoading}
                page={page}
                pageSize={pageSize}
                totalItems={totalTransactions}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
                emptyMessage={
                    <EmptyState
                        icon={MdReceiptLong}
                        size="sm"
                        title="No Transactions Found"
                        description="No transactions match your search or filters. Try adjusting your filters."
                        variant="minimal"
                    />
                }
            />
        </div>
    );
};

export default Transactions;