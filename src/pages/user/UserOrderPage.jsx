import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

// icons
import { ShoppingBag, ArrowRight, CalendarDays, CreditCard, ClipboardList } from "lucide-react";
import { MdErrorOutline } from "react-icons/md";

// components
import Image from "../../components/media/Image";
import Loader from "../../components/Loader";
import EmptyState from "../../components/EmptyState";

// hooks
import { useOrders } from "../../hooks/user/useOrders";

// utils
import { formatCurrency, formatDate } from "../../utils/formatters";

const getStatusStyle = (status) => {
    const styles = {
        pending: "bg-yellow-50 text-yellow-700",
        confirmed: "bg-blue-50 text-blue-700",
        processing: "bg-indigo-50 text-indigo-700",
        shipped: "bg-purple-50 text-purple-700",
        delivered: "bg-green-50 text-green-700",
        cancelled: "bg-red-50 text-red-700",
        paid: "bg-green-50 text-green-700",
        failed: "bg-red-50 text-red-700",
        refunded: "bg-orange-50 text-orange-700"
    };

    return styles[status?.toLowerCase()] || "bg-gray-100 text-gray-600";
};

const UserOrderPage = () => {

    const { data, isLoading, isError } = useOrders();

    const orders = data?.result || [];

    if (isLoading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <Loader
                    variant="dots"
                    size="xl"
                    color="#015BFA"
                    text="Loading your orders..."
                    textClassName="text-sm font-medium text-[#061336]"
                    className="gap-3"
                />
            </div>
        );
    }

    if (isError) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <EmptyState
                    icon={MdErrorOutline}
                    title="Unable to load orders"
                    description="Something went wrong while fetching your orders. Please try again."
                    variant="danger"
                    size="lg"
                    className="max-w-xl"
                />
            </div>
        );
    }

    if (!orders.length) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <EmptyState
                    icon={ShoppingBag}
                    title="No orders yet"
                    description="You haven't placed any orders yet. Explore our products and find something you love."
                    variant="primary"
                    size="lg"
                    className="max-w-xl"
                    action={
                        <Link
                            to="/shop"
                            className="inline-flex items-center gap-2 rounded-md bg-linear-to-r from-[#015BFA] to-[#3b9bfc] px-6 py-3 text-sm font-semibold text-white transition hover:shadow-lg"
                        >
                            Start Shopping
                            <ArrowRight size={17} />
                        </Link>
                    }
                />
            </div>
        );
    }

    return (
        <div className="space-y-5">

            {/* Header */}
            <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-blue-50 text-[#015BFA]">
                    <ClipboardList size={24} />
                </div>

                <div>
                    <h1 className="text-2xl font-bold text-[#061336] sm:text-3xl">
                        My Orders
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Track and manage your purchases.
                    </p>
                </div>
            </div>

            {/* Orders */}
            <div className="space-y-4">
                {orders.map((order, index) => (
                    <motion.div
                        key={order._id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.04 }}
                        className="rounded-md border border-gray-200 bg-white transition hover:border-blue-200"
                    >
                        {/* Top Section */}
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-4 py-3">
                            <div className="space-y-1">
                                <p className="text-xs text-gray-400">
                                    Order ID
                                </p>
                                <p className="text-sm font-semibold text-[#061336]">
                                    {order.orderNumber}
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                <span className={`rounded-md px-2.5 py-1 text-xs font-medium capitalize ${getStatusStyle(order.orderStatus)}`}>
                                    {order.orderStatus}
                                </span>

                                <span className={`rounded-md px-2.5 py-1 text-xs font-medium capitalize ${getStatusStyle(order.paymentStatus)}`}>
                                    {order.paymentStatus}
                                </span>
                            </div>
                        </div>

                        {/* Product Preview */}
                        <div className="space-y-3 p-2">
                            {order.items?.map((item, itemIndex) => (
                                <div
                                    key={item._id || itemIndex}
                                    className="flex items-center gap-3"
                                >
                                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md border border-gray-100">
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            className="h-full w-full object-contain "
                                        />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <h3 className="line-clamp-2 text-sm font-medium text-[#061336]">
                                            {item.name}
                                        </h3>
                                        <p className="mt-1 text-xs text-gray-400">
                                            Qty: {item.quantity}
                                        </p>
                                    </div>

                                    <p className="shrink-0 text-sm font-semibold text-[#061336]">
                                        {formatCurrency(item.subtotal)}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Bottom Section */}
                        <div className="flex flex-col gap-3 border-t border-gray-100 bg-gray-50/50 px-4 py-1 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-500">
                                <span className="flex items-center gap-1.5">
                                    <CalendarDays size={14} />
                                    {formatDate(order.createdAt)}
                                </span>

                                <span className="flex items-center gap-1.5">
                                    <CreditCard size={14} />
                                    <span className="capitalize">
                                        {order.paymentMethod || "Payment"}
                                    </span>
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-4 sm:justify-end">
                                <div>
                                    <p className="text-[11px] text-gray-400">
                                        Total Amount
                                    </p>
                                    <p className="text-base font-bold text-[#015BFA]">
                                        {formatCurrency(order.totalAmount)}
                                    </p>
                                </div>

                                <Link
                                    to="/account/orders"
                                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 transition hover:text-blue-800 sm:text-sm"
                                >
                                    View Order
                                    <ArrowRight size={15} />
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default UserOrderPage;