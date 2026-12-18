import React from "react";
import { useDebounce } from "use-debounce";
import { useSearchParams } from "react-router-dom";

// icons
import { MdShoppingBag, MdVisibility } from "react-icons/md";

// Components
import Avatar from "../../components/Avatar";
import Badge from "../../components/Badge";
import Button from "../../components/Button";
import PageHeader from "../../components/PageHeader";
import TableToolbar from "../../components/table/TableToolbar";
import TableActionsButtons from "../../components/table/TableActionButtons";
import Table from "../../components/table/Table";
import EmptyState from "../../components/EmptyState";

// hooks
import { useAdminOrders } from "../../hooks/admin/useAdminOrders";

// store
import useModalStore from "../../store/useModalStore";

// utils
import exportToExcel from "../../utils/exportToExcel";
import toastify from "../../utils/toastify";
import { formatDate, formatCurrency } from "../../utils/formatters";

const AdminOrders = () => {

    const [searchParams, setSearchParams] = useSearchParams();

    const { openModal, closeModal } = useModalStore();

    const searchValues = {
        search: searchParams.get("search") || "",
    };

    const filterValues = {
        status: searchParams.get("status") || "",
        paymentStatus: searchParams.get("paymentStatus") || "",
    };

    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    const limit = Math.max(1, Number(searchParams.get("limit")) || 10);

    const [debouncedSearch] = useDebounce(searchValues.search, 500);

    const params = {
        search: debouncedSearch.trim(),
        status: filterValues.status,
        paymentStatus: filterValues.paymentStatus,
        page,
        limit,
    };

    const { data, isLoading, isError, refetch, isFetching, error, } = useAdminOrders(params);

    const orders = data?.result?.orders || [];
    const totalOrders = data?.result?.totalOrders || 0;
    const currentPage = data?.result?.currentPage || 1;
    const pageSize = data?.result?.limit || limit;

    const updateParams = (updates, options = {}) => {
        setSearchParams((prev) => {
            const next = new URLSearchParams(prev);

            Object.entries(updates).forEach(([key, value]) => {
                if (value === "" || value === null || value === undefined) {
                    next.delete(key);
                } else {
                    next.set(key, String(value));
                }
            });

            return next;
        }, options);
    };

    const handleSearchChange = (key, value) => {
        updateParams({ [key]: value, page: null }, { replace: true });
    };

    const handleFilterChange = (key, value) => {
        updateParams({ [key]: value, page: null });
    };

    const handleReset = () => {
        setSearchParams({});
    };

    const handlePageChange = (nextPage) => {
        updateParams({ page: nextPage });
    };

    const handlePageSizeChange = (newLimit) => {
        updateParams({ limit: newLimit, page: 1 });
    };

    // Export orders
    const handleExport = () => {
        if (!orders.length) {
            toastify.error("No orders available to export");
            return;
        }

        const exportData = orders.map((order) => ({
            "Order ID": order._id,
            Customer: order.user?.name || "",
            Email: order.user?.email || "",
            Mobile: order.user?.mobile || "",
            "Total Items": order.items?.reduce(
                (total, item) => total + (item.quantity || 0),
                0
            ) || 0,
            "Total Amount": order.totalAmount || 0,
            "Payment Status": order.paymentStatus || "",
            "Order Status": order.orderStatus || "",
            "Order Date": order.createdAt ? formatDate(order.createdAt) : "",
            "Paid Date": order.paidAt ? formatDate(order.paidAt) : "",
        }));

        exportToExcel(exportData, "orders.xlsx", "Orders");
    };

    const isResetDisabled =
        !searchValues.search &&
        !filterValues.status &&
        !filterValues.paymentStatus &&
        !searchParams.has("page") &&
        !searchParams.has("limit");

    // View order
    const handleView = (order) => {
        openModal({
            icon: MdShoppingBag,
            title: "Order Details",
            size: "lg",
            content: (
                <div className="space-y-6">

                    {/* Order Information */}
                    <div className="rounded-xl border border-gray-200 p-4 space-y-3">
                        <div className="flex items-center justify-between gap-3">
                            <h3 className="font-bold text-gray-800">
                                Order Information
                            </h3>

                            <Badge
                                text={order.orderStatus}
                                variant="primary"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <p className="text-gray-400">Order ID</p>
                                <p className="mt-1 font-semibold text-gray-700 break-all">
                                    {order._id}
                                </p>
                            </div>

                            <div>
                                <p className="text-gray-400">Order Date</p>
                                <p className="mt-1 font-semibold text-gray-700">
                                    {formatDate(order.createdAt)}
                                </p>
                            </div>

                            <div>
                                <p className="text-gray-400">Payment Status</p>
                                <div className="mt-1">
                                    <Badge
                                        text={order.paymentStatus}
                                        variant={
                                            order.paymentStatus === "paid"
                                                ? "success"
                                                : order.paymentStatus === "failed"
                                                    ? "danger"
                                                    : "warning"
                                        }
                                    />
                                </div>
                            </div>

                            <div>
                                <p className="text-gray-400">Total Amount</p>
                                <p className="mt-1 font-bold text-[#015BFA]">
                                    {formatCurrency(order.totalAmount)}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Customer Information */}
                    <div className="rounded-xl border border-gray-200 p-4 space-y-3">
                        <h3 className="font-bold text-gray-800">
                            Customer Information
                        </h3>

                        <div className="flex items-center gap-3">
                            <Avatar
                                src={order.user?.profileImage}
                                size="md"
                            />

                            <div>
                                <p className="font-semibold text-gray-800">
                                    {order.user?.name || "Unknown Customer"}
                                </p>

                                <p className="text-sm text-gray-500">
                                    {order.user?.email || "-"}
                                </p>

                                <p className="text-sm text-gray-500">
                                    {order.user?.mobile || "-"}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Order Items */}
                    <div className="rounded-xl border border-gray-200 p-4 space-y-3">
                        <h3 className="font-bold text-gray-800">
                            Ordered Products ({order.items?.length || 0})
                        </h3>

                        <div className="space-y-3">
                            {order.items?.map((item, index) => (
                                <div
                                    key={item._id || index}
                                    className="flex items-center justify-between gap-3 border-b border-gray-100 pb-3 last:border-0 last:pb-0"
                                >
                                    <div className="min-w-0">
                                        <p className="font-semibold text-sm text-gray-800">
                                            {item.name || item.product?.name || "Product"}
                                        </p>

                                        <p className="text-xs text-gray-500 mt-1">
                                            Quantity: {item.quantity}
                                        </p>
                                    </div>

                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Payment Information */}
                    <div className="rounded-xl border border-gray-200 p-4 space-y-3">
                        <h3 className="font-bold text-gray-800">
                            Payment Information
                        </h3>

                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between gap-3">
                                <span className="text-gray-500">
                                    Payment Status
                                </span>

                                <Badge
                                    text={order.paymentStatus}
                                    variant={
                                        order.paymentStatus === "paid"
                                            ? "success"
                                            : "warning"
                                    }
                                />
                            </div>

                            <div className="flex justify-between gap-3">
                                <span className="text-gray-500">
                                    Razorpay Order ID
                                </span>

                                <span className="font-medium text-gray-700 break-all text-right">
                                    {order.paymentDetails?.razorpayOrderId || "-"}
                                </span>
                            </div>

                            <div className="flex justify-between gap-3">
                                <span className="text-gray-500">
                                    Payment ID
                                </span>

                                <span className="font-medium text-gray-700 break-all text-right">
                                    {order.paymentDetails?.razorpayPaymentId || "-"}
                                </span>
                            </div>

                            <div className="flex justify-between gap-3">
                                <span className="text-gray-500">
                                    Paid At
                                </span>

                                <span className="font-medium text-gray-700">
                                    {order.paidAt
                                        ? formatDate(order.paidAt)
                                        : "-"}
                                </span>
                            </div>
                        </div>
                    </div>

                </div>
            ),
        });
    };

    // Table columns
    const columns = [
        {
            key: "_id",
            header: "Order ID",
            nowrap: true,
            render: (row) => (
                <p className="font-semibold text-[#015BFA]">
                    #{row._id?.slice(-8).toUpperCase() || "-"}
                </p>
            ),
        },
        {
            key: "user",
            header: "Customer",
            render: (row) => (
                <div className="flex items-center gap-3 min-w-40">
                    <Avatar
                        src={row.user?.profileImage}
                        size="sm"
                    />

                    <div>
                        <p className="font-semibold text-gray-800">
                            {row.user?.name || "Unknown"}
                        </p>

                        <p className="text-xs text-gray-400">
                            {row.user?.email || "-"}
                        </p>
                    </div>
                </div>
            ),
        },
        {
            key: "items",
            header: "Items",
            render: (row) => (
                <span className="font-medium text-gray-700">
                    {row.items?.reduce(
                        (total, item) => total + (item.quantity || 0),
                        0
                    ) || 0} Items
                </span>
            ),
        },
        {
            key: "totalAmount",
            header: "Total Amount",
            nowrap: true,
            render: (row) => (
                <span className="font-bold text-gray-800">
                    {formatCurrency(row.totalAmount)}
                </span>
            ),
        },
        {
            key: "paymentStatus",
            header: "Payment",
            render: (row) => (
                <Badge
                    text={row.paymentStatus || "Pending"}
                    variant={
                        row.paymentStatus === "paid"
                            ? "success"
                            : row.paymentStatus === "failed"
                                ? "danger"
                                : "warning"
                    }
                    size="md"
                />
            ),
        },
        {
            key: "orderStatus",
            header: "Order Status",
            render: (row) => (
                <Badge
                    text={row.orderStatus || "Pending"}
                    variant={
                        row.orderStatus === "delivered"
                            ? "success"
                            : row.orderStatus === "cancelled"
                                ? "danger"
                                : row.orderStatus === "confirmed"
                                    ? "primary"
                                    : "warning"
                    }
                    size="md"
                />
            ),
        },
        {
            key: "createdAt",
            header: "Order Date",
            nowrap: true,
            render: (row) => formatDate(row.createdAt),
        },
        {
            key: "actions",
            header: "Actions",
            render: (row) => (
                <TableActionsButtons
                    row={row}
                    onView={handleView}
                    onEdit={null}
                    onDelete={null}
                />
            ),
        },
    ];

    // Error state
    if (isError) {
        return (
            <EmptyState
                icon={MdShoppingBag}
                title="Failed to Load Orders"
                variant="minimal"
                description={
                    error?.message ||
                    "Something went wrong while fetching order records. Please try again."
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
                title="Orders"
                titleIcon={MdShoppingBag}
                description="View, search, and monitor all customer orders in your store."
                onRefresh={refetch}
                refreshLoading={isFetching}
            />

            <TableToolbar
                searchFields={[
                    {
                        key: "search",
                        label: "Order Search",
                        type: "search",
                        placeholder: "Search by order ID",
                    },
                ]}
                searchValues={searchValues}
                onSearchChange={handleSearchChange}
                filters={[
                    {
                        key: "status",
                        label: "Order Status",
                        placeholder: "All Orders",
                        options: [
                            { label: "Pending", value: "pending" },
                            { label: "Confirmed", value: "confirmed" },
                            { label: "Processing", value: "processing" },
                            { label: "Shipped", value: "shipped" },
                            { label: "Delivered", value: "delivered" },
                            { label: "Cancelled", value: "cancelled" },
                        ],
                    },
                    {
                        key: "paymentStatus",
                        label: "Payment",
                        placeholder: "All Payments",
                        options: [
                            { label: "Pending", value: "pending" },
                            { label: "Paid", value: "paid" },
                            { label: "Failed", value: "failed" },
                            { label: "Refunded", value: "refunded" },
                        ],
                    },
                ]}
                filterValues={filterValues}
                onFilterChange={handleFilterChange}
                onReset={handleReset}
                isResetDisabled={isResetDisabled}
                onExport={handleExport}
            />

            <Table
                columns={columns}
                data={orders}
                loading={isLoading}
                pagination
                page={currentPage}
                pageSize={pageSize}
                total={totalOrders}
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
                rowKey="_id"
                emptyMessage={
                    <EmptyState
                        icon={MdShoppingBag}
                        size="sm"
                        title="No Orders Found"
                        variant="minimal"
                        description="No orders found. Try adjusting your search or filters."
                    />
                }
            />

        </div>
    );
};

export default AdminOrders;