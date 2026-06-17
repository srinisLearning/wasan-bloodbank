import { IUser } from "@/interfaces";
import { getCurrentUser } from "@/server-actions/users";
import React from "react";

async function DonorDashboardPage() {
  const userResponse = await getCurrentUser();
  if (!userResponse.success) {
    return <div>{userResponse.message}</div>;
  }
  const user: IUser = userResponse.data;
  return (
    <div className="p-5 flex flex-col gap-5">
      <h1>Donor Dashboard Page</h1>

      <div className="border border-gray-400 p-5 rounded flex flex-col w-max gap-2">
        <h1>User Id : {user.id}</h1>
        <h1>Name : {user.name}</h1>
        <h1>Email : {user.email}</h1>
        <h1>Role : {user.role}</h1>
      </div>
    </div>
  );
}

export default DonorDashboardPage;