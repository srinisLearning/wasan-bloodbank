import React from "react";

interface DashboardCardProps {
  title: string;
  value: number;
  description: string;
}

function DashboardCard({ title, value, description }: DashboardCardProps) {
  return (
    <div className="border rounded-xl border-gray-400 flex flex-col p-5 gap-3">
      <h1 className="text-sm font-bold text-gray-700">{title}</h1>
      <hr className="border border-gray-300" />
      <h2 className="text-6xl font-bold text-gray-700">{value}</h2>
      <p className="text-xs text-gray-500">{description}</p>
    </div>
  );
}

export default DashboardCard;