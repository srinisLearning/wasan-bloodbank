import InfoMessage from "@/components/ui/info-message";
import PageTitle from "@/components/ui/page-title";
import { urgencyClassesMap } from "@/constants";
import { IBloodRequest } from "@/interfaces";
import { getBloodRequestById } from "@/server-actions/blood-requests";
import React from "react";
import { Droplets, MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import SubmitDonationBtn from "../_components/submit-donation-btn";

interface BloodRequestInfoPageProps {
  params: Promise<{ id: number }>;
}

async function BloodRequestInfoPage({ params }: BloodRequestInfoPageProps) {
  const { id } = await params;
  const response = await getBloodRequestById(id as number);
  if (!response.success) {
    return <InfoMessage message={response.message} />;
  }

  const bloodRequest: IBloodRequest = response.data;

  const renderBloodRequestProperty = (
    icon: any,
    label: string,
    value: string | number
  ) => (
    <div className="flex gap-2 items-center">
      {icon}
      {label && (
        <span className="text-sm font-semibold text-gray-600">{label} :</span>
      )}
      <span className="text-sm text-gray-500">{value}</span>
    </div>
  );
  return (
    <div className="lg:px-60 px-5">
      <div className="flex justify-between items-center">
        <PageTitle title={bloodRequest.title} />
        <h1
          className={`${
            urgencyClassesMap[bloodRequest.urgency]
          } text-sm p-2 rounded-xl border-2 capitalize`}
        >
          {bloodRequest.urgency}
        </h1>
      </div>

      <p className="bg-gray-50 border border-gray-400 text-sm p-5 rounded-lg mt-5 text-gray-600">
        {bloodRequest.description}
      </p>

      <div className="bg-gray-50 border border-gray-400 text-sm p-5 rounded-lg mt-5 text-gray-600 flex flex-col gap-2">
        {renderBloodRequestProperty(
          <Droplets className="w-4 h-4 text-red-700" />,
          "Blood Group",
          bloodRequest.blood_group
        )}

        {renderBloodRequestProperty(
          <Clock className="w-4 h-4 text-yellow-700" />,
          "Unite Required",
          bloodRequest.units_required
        )}

        {renderBloodRequestProperty(
          <MapPin className="w-4 h-4 text-blue-700" />,
          "Address",
          bloodRequest.address
        )}

        {renderBloodRequestProperty(
          <Phone className="w-4 h-4 text-green-700" />,
          "Mobile",
          bloodRequest.contact_phone
        )}

        {renderBloodRequestProperty(
          <Mail className="w-4 h-4 text-purple-700" />,
          "Mail",
          bloodRequest.contact_email
        )}

        {renderBloodRequestProperty(
          <Mail className="w-4 h-4 text-purple-700" />,
          "Requested By",
          bloodRequest?.recipient?.name || "N/A"
        )}
      </div>

      {bloodRequest.proofs_urls.length > 0 && (
        <div className="mt-5">
          <h1 className="text-sm font-bold">Proofs submitted</h1>
          <div className="bg-gray-50 border border-gray-400 text-sm p-5 rounded-lg mt-2 text-gray-600 flex gap-2">
            {bloodRequest.proofs_urls.map((url, index) => (
              <img
                key={index}
                src={url}
                alt={`Proof ${index + 1}`}
                className="w-32 h-32 object-contain rounded-lg"
              />
            ))}
          </div>
        </div>
      )}

      <SubmitDonationBtn 
       bloodRequest={bloodRequest}
      />
    </div>
  );
}

export default BloodRequestInfoPage;