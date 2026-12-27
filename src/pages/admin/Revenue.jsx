import {
    MdCurrencyRupee,
    MdReceiptLong,
    MdPayments,
    MdPendingActions,
    MdError,
    MdCurrencyExchange,
    MdTrendingUp,
    MdAccountBalance,
} from "react-icons/md";

import Badge from "../../components/Badge";
import EmptyState from "../../components/EmptyState";
import Button from "../../components/Button";
import PageHeader from "../../components/PageHeader";
import Table from "../../components/table/Table";
import StatCard from "../../components/StatCard";
import AreaChartCard from "../../components/charts/AreaChartCard";
import PieChartCard from "../../components/charts/PieChartCard";
import BarChartCard from "../../components/charts/BarChartCard";

import { useRevenue } from "../../hooks/admin/useRevenue";

import { formatCurrency, formatDateTime } from "../../utils/formatters";

const Revenue = () => {
    const { data, isLoading, isError, isFetching, refetch } = useRevenue();

    const summary = data?.summary || {};
    const growth = data?.growth || {};

    const getGrowth = (value) => {
        return value === null || value === undefined
            ? undefined
            : Math.abs(value);
    };

    const getGrowthType = (value) => {
        if (value === null || value === undefined || value === 0) {
            return "neutral";
        }

        return value > 0 ? "up" : "down";
    };

    const stats = [
        {
            title: "Total Revenue",
            value: formatCurrency(summary.totalRevenue || 0),
            icon: MdCurrencyRupee,
            color: "text-emerald-600",
            bg: "bg-emerald-50",
            growth: getGrowth(growth.revenue),
            growthType: getGrowthType(growth.revenue),
        },
        {
            title: "Total Transactions",
            value: summary.totalTransactions ?? 0,
            icon: MdReceiptLong,
            color: "text-blue-600",
            bg: "bg-blue-50",
            growth: getGrowth(growth.transactions),
            growthType: getGrowthType(growth.transactions),
        },
        {
            title: "Successful Payments",
            value: summary.successfulPayments ?? 0,
            icon: MdPayments,
            color: "text-green-600",
            bg: "bg-green-50",
            growth: getGrowth(growth.successful),
            growthType: getGrowthType(growth.successful),
        },
        {
            title: "Pending Payments",
            value: summary.pendingPayments ?? 0,
            icon: MdPendingActions,
            color: "text-amber-600",
            bg: "bg-amber-50",
            growth: getGrowth(growth.pending),
            growthType: getGrowthType(growth.pending),
        },
        {
            title: "Failed Payments",
            value: summary.failedPayments ?? 0,
            icon: MdError,
            color: "text-red-600",
            bg: "bg-red-50",
            growth: getGrowth(growth.failed),
            growthType: getGrowthType(growth.failed),
        },
        {
            title: "Refunded Amount",
            value: formatCurrency(summary.refundedAmount || 0),
            icon: MdCurrencyExchange,
            color: "text-purple-600",
            bg: "bg-purple-50",
            growth: getGrowth(growth.refunded),
            growthType: getGrowthType(growth.refunded),
        },
        {
            title: "Average Transaction",
            value: formatCurrency(summary.averageTransaction || 0),
            icon: MdTrendingUp,
            color: "text-indigo-600",
            bg: "bg-indigo-50",
            growth: getGrowth(growth.average),
            growthType: getGrowthType(growth.average),
        },
        {
            title: "Total Tax",
            value: formatCurrency(summary.totalTax || 0),
            icon: MdAccountBalance,
            color: "text-pink-600",
            bg: "bg-pink-50",
            growth: getGrowth(growth.tax),
            growthType: getGrowthType(growth.tax),
        },
    ];

    const breakdown = [
        {
            title: "Gross Revenue",
            value: formatCurrency(summary.totalRevenue || 0),
            description: "Total revenue from successful payments",
            icon: MdTrendingUp,
            color: "text-emerald-600",
            bg: "bg-emerald-50",
        },
        {
            title: "Total Tax",
            value: formatCurrency(summary.totalTax || 0),
            description: "Total tax collected",
            icon: MdAccountBalance,
            color: "text-blue-600",
            bg: "bg-blue-50",
        },
        {
            title: "Refunded Amount",
            value: formatCurrency(summary.refundedAmount || 0),
            description: "Total successfully refunded amount",
            icon: MdCurrencyExchange,
            color: "text-red-600",
            bg: "bg-red-50",
        },
        {
            title: "Net Revenue",
            value: formatCurrency(summary.netRevenue || 0),
            description: "Revenue after refunds",
            icon: MdPayments,
            color: "text-purple-600",
            bg: "bg-purple-50",
        },
    ];

    const transactions = data?.recentTransactions || [];

    const columns = [
        {
            key: "transactionId",
            header: "Transaction ID",
            render: (row) => (
                <p className="text-xs font-semibold text-gray-700">
                    {row?.transactionId || "-"}
                </p>
            ),
            nowrap: true,
        },
        {
            key: "orderId",
            header: "Order ID",
            render: (row) => (
                <p className="text-xs font-semibold text-gray-700">
                    {row?.orderId || "-"}
                </p>
            ),
            nowrap: true,
        },
        {
            key: "customerName",
            header: "Customer",
            render: (row) => (
                <div>
                    <p className="font-medium text-gray-800">
                        {row?.customerName || "-"}
                    </p>
                    <p className="text-xs text-gray-500">
                        {row?.customerEmail || "-"}
                    </p>
                </div>
            ),
        },
        {
            key: "paymentMethod",
            header: "Payment",
        },
        {
            key: "paymentProvider",
            header: "Provider",
        },
        {
            key: "amount",
            header: "Amount",
            render: (row) => (
                <span className="font-semibold text-gray-800">
                    {formatCurrency(row?.amount || 0)}
                </span>
            ),
        },
        {
            key: "paymentStatus",
            header: "Status",
            render: (row) => {
                const status = row?.paymentStatus;

                const variants = {
                    Success: "success",
                    Pending: "warning",
                    Failed: "danger",
                    Refunded: "info",
                };

                return (
                    <Badge variant={variants[status] || "default"}>
                        {status || "Unknown"}
                    </Badge>
                );
            },
        },
        {
            key: "transactionDate",
            header: "Date & Time",
            render: (row) => formatDateTime(row?.transactionDate),
            nowrap: true,
        },
    ];

    if (isError) {
        return (
            <EmptyState
                icon={MdCurrencyRupee}
                variant="minimal"
                title="Failed to Load Revenue"
                description="Something went wrong while fetching revenue records. Please try again."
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
                titleIcon={MdCurrencyRupee}
                title="Revenue Overview"
                description="Monitor revenue, payments, refunds, and your platform's financial performance."
                onRefresh={refetch}
                refreshLoading={isLoading || isFetching}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {stats.map((stat) => (
                    <StatCard key={stat.title} {...stat} />
                ))}
            </div>

            <AreaChartCard
                title="Monthly Revenue"
                description="Track your monthly revenue performance throughout the year."
                totalValue={summary.totalRevenue || 0}
                data={data?.monthlyRevenue || []}
                dataKey="revenue"
                xAxisKey="month"
                formatter={formatCurrency}
                color="blue"
                height={320}
            />

            <div>
                <div className="mb-4">
                    <h3 className="text-lg font-bold text-gray-800">
                        Revenue Breakdown
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                        Detailed overview of your revenue and financial performance.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {breakdown.map((item) => (
                        <StatCard key={item.title} {...item} />
                    ))}
                </div>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-2">
                <BarChartCard
                    title="Payment Methods"
                    description="Compare transactions across different payment methods."
                    totalValue={summary.totalTransactions || 0}
                    data={data?.paymentMethods || []}
                    dataKey="transactions"
                    xAxisKey="name"
                    color="#015BFA"
                    height={320}
                />

                <PieChartCard
                    title="Payment Status"
                    description="Overview of successful, pending, and failed payments."
                    innerRadius={true}
                    totalValue={summary.totalTransactions || 0}
                    data={data?.paymentStatus || []}
                    nameKey="name"
                    dataKey="value"
                    colors={["#16A34A", "#F59E0B", "#EF4444"]}
                    height={320}
                />
            </div>

            <div className="space-y-3">
                <div>
                    <h3 className="text-lg font-bold text-gray-800">
                        Recent Transactions
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                        View your latest customer payment transactions.
                    </p>
                </div>

                <Table
                    columns={columns}
                    data={transactions}
                    loading={isLoading}
                    rowKey="id"
                    pageSize={10}
                    pagination={false}
                />
            </div>
        </div>
    );
};

export default Revenue;