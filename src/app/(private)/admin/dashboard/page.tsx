"use client";
import DashboardCard from "@/components/functional/dashboard-card";
import PageTitle from "@/components/ui/page-title";
import Spinner from "@/components/ui/spinner";
import { adminDashboardInitialData } from "@/constants";
import { getAdminDashboardData } from "@/server-actions/dashboard";
import React from "react";

function AdminDashboardPage() {
  const [data, setData] = React.useState(adminDashboardInitialData);
  const [loading, setLoading] = React.useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response: any = await getAdminDashboardData();
      if (response.success) {
        setData(response.data);
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      setData(adminDashboardInitialData);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <PageTitle title="Admin Dashboard" />
      {loading ? (
        <Spinner />
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mt-5">
          <DashboardCard
            title="Total Users"
            value={data.totalUsers}
            description="Number of registered users"
          />

          <DashboardCard
            title="Total Recipients"
            value={data.totalRecipients}
            description="Number of blood recipients"
          />

          <DashboardCard
            title="Total Donors"
            value={data.totalDonors}
            description="Number of blood donors"
          />

          <DashboardCard
            title="Total Admins"
            value={data.totalAdmins}
            description="Number of admin users"
          />

          <DashboardCard
            title="Total Blood Requests"
            value={data.totalBloodRequests}
            description="Number of blood requests made"
          />

          <DashboardCard
            title="Total Amount of Blood Requested (ml)"
            value={data.totalAmountOfBloodRequested}
            description="Total blood requested in milliliters"
          />

          <DashboardCard
            title="Total Donations"
            value={data.totalDonations}
            description="Number of blood donations made"
          />

          <DashboardCard
            title="Total Amount of Blood Donated (ml)"
            value={data.totalAmountOfBloodDonated}
            description="Total blood donated in milliliters"
          />
        </div>
      )}
    </div>
  );
}

export default AdminDashboardPage;