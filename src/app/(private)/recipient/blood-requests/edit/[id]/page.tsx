import BloodRequestForm from "@/components/functional/bloodrequestform";
import InfoMessage from "@/components/ui/info-message";
import PageTitle from "@/components/ui/page-title";
import { getBloodRequestById } from "@/server-actions/blood-requests";
import React from "react";

interface EditBloodRequestPageProps {
  params: Promise<{ id: number }>;
}

async function EditBloodRequestPage({ params }: EditBloodRequestPageProps) {
  const { id } = await params;
  const response = await getBloodRequestById(id as number);
  if (!response.success) {
    return <InfoMessage message="Invalid blood request" />;
  }
  return (
    <div className="flex flex-col gap-5">
      <PageTitle title="Edit Blood Request" />
      <BloodRequestForm formType="edit" initialData={response.data} />
    </div>
  );
}

export default EditBloodRequestPage;