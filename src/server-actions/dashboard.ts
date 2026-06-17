"use server";

import supabaseConfig from "@/config/supabase-config";
import { adminDashboardInitialData } from "@/constants";

export const getAdminDashboardData = async () => {
  try {
    const [userProfilesRes, bloodRequestsRes, donationsRes] = await Promise.all(
      [
        supabaseConfig.from("user_profiles").select("role , id"),
        supabaseConfig
          .from("blood_requests")
          .select("id , units_required"),
        supabaseConfig
          .from("donations")
          .select("id , units_donated")
          .eq("status", "approved"),
      ]
    );

    if ((userProfilesRes.error || bloodRequestsRes.error, donationsRes.error)) {
      throw new Error(
        userProfilesRes.error?.message ||
          bloodRequestsRes.error?.message ||
          donationsRes.error?.message ||
          "Error fetching data"
      );
    }

    const data = { ...adminDashboardInitialData };

    userProfilesRes.data?.forEach((user) => {
      data.totalUsers += 1;

      if (user.role === "admin") {
        data.totalAdmins += 1;
      }
      if (user.role === "donor") {
        data.totalDonors += 1;
      }
      if (user.role === "recipient") {
        data.totalRecipients += 1;
      }
    });

    bloodRequestsRes.data?.forEach((request) => {
      data.totalBloodRequests += 1;
      data.totalAmountOfBloodRequested += request.units_required;
    });

    donationsRes.data?.forEach((donation) => {
      data.totalDonations += 1;
      data.totalAmountOfBloodDonated += donation.units_donated;
    });

    return {
      success: true,
      data,
      message: "Admin dashboard data fetched successfully",
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message,
    };
  }
};