"use client";
import DashboardCard from "@/components/functional/dashboard-card";
import PageTitle from "@/components/ui/page-title";
import Spinner from "@/components/ui/spinner";
import { recipientDashboardInitialData } from "@/constants";
import { getRecipientDashboardData } from "@/server-actions/dashboard";
import React from "react";

function RecipientDashboardPage() {
  const [data, setData] = React.useState(recipientDashboardInitialData);
  const [loading, setLoading] = React.useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response: any = await getRecipientDashboardData();
      if (response.success) {
        setData(response.data);
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      setData(recipientDashboardInitialData);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <PageTitle title="Recipient Dashboard" />
      {loading ? (
        <Spinner />
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">
          <DashboardCard
            title="Total Blood Requests"
            value={data.totalBloodRequests}
            description="Number of blood requests made"
          />

          <DashboardCard
            title="Pending Blood Requests"
            value={data.pendingBloodRequests}
            description="Number of blood requests waiting for approval"
          />

          <DashboardCard
            title="Approved Blood Requests"
            value={data.approvedBloodRequests}
            description="Number of blood requests approved"
          />

          <DashboardCard
            title="Total Amount Requested (ml)"
            value={data.totalAmountOfBloodRequested}
            description="Total blood requested in milliliters"
          />

          <DashboardCard
            title="Total Donations Received"
            value={data.totalDonationsReceived}
            description="Number of blood donations received"
          />

          <DashboardCard
            title="Total Amount Received (ml)"
            value={data.totalAmountOfBloodReceived}
            description="Total blood received in milliliters"
          />
        </div>
      )}
    </div>
  );
}

export default RecipientDashboardPage;