import React from "react";
import { getPublicStats } from "@/server-actions/dashboard";
import { Users, Droplets, UserRoundCheck, HandHeart } from "lucide-react";

export default async function SocialCounter() {
  const response = await getPublicStats();
  
  const stats = response.success ? response.data : {
    donorsCount: 0,
    totalDonated: 0,
    recipientsCount: 0,
    totalReceived: 0,
  };

  const counterItems = [
    {
      label: "Registered Donors",
      value: stats?.donorsCount || 0,
      icon: <Users size={28} className="text-primary mb-2" />,
    },
    {
      label: "Blood Donated (ml)",
      value: stats?.totalDonated || 0,
      icon: <Droplets size={28} className="text-primary mb-2" />,
    },
    {
      label: "Registered Recipients",
      value: stats?.recipientsCount || 0,
      icon: <UserRoundCheck size={28} className="text-primary mb-2" />,
    },
    {
      label: "Blood Received (ml)",
      value: stats?.totalReceived || 0,
      icon: <HandHeart size={28} className="text-primary mb-2" />,
    },
  ];

  return (
    <div className="bg-white border-y border-gray-100 py-16 shadow-sm">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Our Impact in Numbers</h2>
          <p className="text-gray-500">Real-time statistics showing the difference our community is making.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {counterItems.map((item, index) => (
            <div key={index} className="flex flex-col items-center justify-center p-6 bg-red-50/50 rounded-2xl hover:bg-red-50 transition-colors border border-red-100">
              {item.icon}
              <h3 className="text-4xl font-extrabold text-gray-900 my-2">
                {item.value.toLocaleString()}
              </h3>
              <p className="text-sm font-medium text-gray-600 text-center">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
