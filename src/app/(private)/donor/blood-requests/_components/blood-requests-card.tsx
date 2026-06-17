"use client";

import { urgencyClassesMap } from "@/constants";
import { IBloodRequest } from "@/interfaces";
import React from "react";
import { Droplets, MapPin, Phone, Mail, Clock } from "lucide-react";
import { useRouter } from "next/navigation";

function BloodRequestCard({ request }: { request: IBloodRequest }) {
  const router = useRouter();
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
    <div
      className="flex flex-col gap-5 p-5 border rounded-xl border-gray-400 cursor-pointer"
      onClick={() => router.push(`/donor/blood-requests/${request.id}`)}
    >
      <div className="flex justify-between items-center">
        <h1 className="text-sm font-semibold">{request.title}</h1>
        <h1
          className={`${
            urgencyClassesMap[request.urgency]
          } text-sm p-2 rounded-xl border-2`}
        >
          {request.urgency}
        </h1>
      </div>

      <p className="text-sm line-clamp-3 text-gray-500">
        {request.description}
      </p>

      <div className="flex flex-col gap-1">
        {renderBloodRequestProperty(
          <Droplets className="w-4 h-4 text-red-700" />,
          "Blood Group",
          request.blood_group
        )}

        {renderBloodRequestProperty(
          <Clock className="w-4 h-4 text-yellow-700" />,
          "Units",
          request.units_required
        )}

        {renderBloodRequestProperty(
          <MapPin className="w-4 h-4 text-blue-700" />,
          "Location",
          request.address
        )}

        {renderBloodRequestProperty(
          <Phone className="w-4 h-4 text-green-700" />,
          "",
          request.contact_phone
        )}

        {renderBloodRequestProperty(
          <Mail className="w-4 h-4 text-purple-700" />,
          "",
          request.contact_email
        )}
      </div>
    </div>
  );
}

export default BloodRequestCard;