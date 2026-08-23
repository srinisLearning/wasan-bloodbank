"use client";
import DashboardCard from "@/components/functional/dashboard-card";
import PageTitle from "@/components/ui/page-title";
import Spinner from "@/components/ui/spinner";
import { donorDashboardInitialData } from "@/constants";
import { getDonorDashboardData } from "@/server-actions/dashboard";
import React from "react";

function DonorDashboardPage() {
  const [data, setData] = React.useState(donorDashboardInitialData);
  const [loading, setLoading] = React.useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response: any = await getDonorDashboardData();
      if (response.success) {
        setData(response.data);
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      setData(donorDashboardInitialData);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <PageTitle title="Donor Dashboard" />
      {loading ? (
        <Spinner />
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">
          <DashboardCard
            title="Total Donations"
            value={data.totalDonations}
            description="Number of blood donations initiated"
          />

          <DashboardCard
            title="Pending Donations"
            value={data.pendingDonations}
            description="Number of donations waiting for approval"
          />

          <DashboardCard
            title="Approved Donations"
            value={data.approvedDonations}
            description="Number of donations successfully approved"
          />
          
          <DashboardCard
            title="Rejected Donations"
            value={data.rejectedDonations}
            description="Number of donations that were rejected"
          />

          <DashboardCard
            title="Total Amount Donated (ml)"
            value={data.totalAmountOfBloodDonated}
            description="Total blood successfully donated in milliliters"
          />
        </div>
      )}
    </div>
  );
}

export default DonorDashboardPage;