import React from "react";

// icons
import {
  MdDashboard, MdPeople, MdPerson, MdPersonOff, MdInventory2, MdShoppingCart, MdPayments,
  MdCurrencyRupee, MdPendingActions
} from "react-icons/md";

// Components
import PageHeader from "../../components/PageHeader";
import EmptyState from "../../components/EmptyState";
import Button from "../../components/Button";
import StatCard from "../../components/StatCard";

// hooks
import { useDashboard } from "../../hooks/admin/useDashboard";

const Dashboard = () => {


  const { data, isLoading, isError, isFetching, error, refetch } = useDashboard();

  const stats = data?.stats;
  const comparison = data?.comparison;

  const getGrowthType = (value) => {
    if (value === null || value === undefined || value === 0) return "neutral";
    return value > 0 ? "up" : "down";
  };

  const formatGrowth = (value) => {
    if (value === null || value === undefined) return undefined;
    return Math.abs(value);
  };

  const statCards = [
    {
      title: "Total Users",
      value: stats?.totalUsers || "...",
      icon: MdPeople,
      color: "text-blue-600",
      bg: "bg-blue-50",
      growth: formatGrowth(comparison?.users),
      growthType: getGrowthType(comparison?.users),
    },
    {
      title: "Active Users",
      value: stats?.activeUsers || "...",
      icon: MdPerson,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Inactive Users",
      value: stats?.inactiveUsers || "...",
      icon: MdPersonOff,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      title: "Total Products",
      value: stats?.totalProducts || "...",
      icon: MdInventory2,
      color: "text-purple-600",
      bg: "bg-purple-50",
      growth: formatGrowth(comparison?.products),
      growthType: getGrowthType(comparison?.products),
    },
    {
      title: "Total Revenue",
      value: `₹${(stats?.totalRevenue || "...").toLocaleString("en-IN")}`,
      icon: MdCurrencyRupee,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      growth: formatGrowth(comparison?.revenue),
      growthType: getGrowthType(comparison?.revenue),
    },
    {
      title: "Total Orders",
      value: stats?.totalOrders || "...",
      icon: MdShoppingCart,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      growth: formatGrowth(comparison?.orders),
      growthType: getGrowthType(comparison?.orders),
    },
    {
      title: "Total Transactions",
      value: stats?.totalTransactions || 0,
      icon: MdPayments,
      color: "text-cyan-600",
      bg: "bg-cyan-50",
      growth: formatGrowth(comparison?.transactions),
      growthType: getGrowthType(comparison?.transactions),
    },

    {
      title: "Pending Orders",
      value: stats?.pendingOrders || "...",
      icon: MdPendingActions,
      color: "text-red-600",
      bg: "bg-red-50",
      growth: formatGrowth(comparison?.pendingOrders),
      growthType: getGrowthType(comparison?.pendingOrders),
    },
  ];

  // Error state
  if (isError) {
    return (
      <EmptyState
        icon={MdDashboard}
        title="Failed to Load Dashbord"
        variant="minimal"
        description={error?.message || "Something went wrong while fetching dashboard records. Please try again."}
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
        titleIcon={MdDashboard}
        title="Welcome back, Admin! 👋"
        description="Get an overview of your products, users, orders, and store performance."
        onRefresh={refetch}
        refreshLoading={isLoading || isFetching}
      />

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>




    </div>
  )
}

export default Dashboard;