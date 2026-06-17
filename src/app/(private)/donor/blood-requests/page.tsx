import InfoMessage from "@/components/ui/info-message";
import { IBloodRequest } from "@/interfaces";
import { getAllActiveBloodRequests } from "@/server-actions/blood-requests";
import React from "react";
import BloodRequestCard from "./_components/blood-requests-card";
import PageTitle from "@/components/ui/page-title";

async function DonorBloodRequests() {
  const response: any = await getAllActiveBloodRequests();
  if (!response.success) {
    return <InfoMessage message="No active blood requests found" />;
  }

  const data: IBloodRequest[] = response.data;
  return (
    <div className="flex flex-col gap-5">
      <PageTitle title="Active Blood Requests" />
      <div className="grid grid-cols-3 gap-5">
        {data.map((request: IBloodRequest) => (
          <BloodRequestCard key={request.id} request={request} />
        ))}
      </div>
    </div>
  );
}

export default DonorBloodRequests;