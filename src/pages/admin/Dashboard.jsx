import React from "react";

// Components
import PageHeader from "../../components/PageHeader";
import EmptyState from "../../components/EmptyState";
import Button from "../../components/Button";
import { MdDashboard } from "react-icons/md";

const Dashboard = () => {
  return (
    <div className="space-y-5">

      <PageHeader
        titleIcon={MdDashboard}
        title="Welcome back, Admin! 👋"
        description="Get an overview of your products, customers, orders, and store performance."
      // onRefresh={refetch}
      // refreshLoading={isLoading || isFetching}
      />


    </div>
  )
}

export default Dashboard