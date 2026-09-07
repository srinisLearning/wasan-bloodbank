"use server";

import supabaseConfig from "@/config/supabase-config";
import { adminDashboardInitialData, recipientDashboardInitialData, donorDashboardInitialData } from "@/constants";
import { getCurrentUser } from "./users";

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

export const getRecipientDashboardData = async () => {
  try {
    const userRes = await getCurrentUser();
    if (!userRes.success) throw new Error(userRes.message);
    const userId = userRes.data.id;

    const [bloodRequestsRes, donationsRes] = await Promise.all([
      supabaseConfig
        .from("blood_requests")
        .select("id, units_required, status")
        .eq("recipient_id", userId),
      supabaseConfig
        .from("donations")
        .select("id, units_donated, status")
        .eq("recipient_id", userId)
        .eq("status", "approved"),
    ]);

    if (bloodRequestsRes.error || donationsRes.error) {
      throw new Error(
        bloodRequestsRes.error?.message ||
        donationsRes.error?.message ||
        "Error fetching data"
      );
    }

    const data = { ...recipientDashboardInitialData };

    bloodRequestsRes.data?.forEach((request) => {
      data.totalBloodRequests += 1;
      data.totalAmountOfBloodRequested += request.units_required;
      if (request.status === "approved") {
        data.approvedBloodRequests += 1;
      } else if (request.status === "pendingForApproval" || request.status === "pending") {
        data.pendingBloodRequests += 1;
      }
    });

    donationsRes.data?.forEach((donation) => {
      data.totalDonationsReceived += 1;
      data.totalAmountOfBloodReceived += donation.units_donated;
    });

    return {
      success: true,
      data,
      message: "Recipient dashboard data fetched successfully",
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message,
    };
  }
};

export const getDonorDashboardData = async () => {
  try {
    const userRes = await getCurrentUser();
    if (!userRes.success) throw new Error(userRes.message);
    const userId = userRes.data.id;

    const { data: donationsRes, error } = await supabaseConfig
      .from("donations")
      .select("id, units_donated, status")
      .eq("donor_id", userId);

    if (error) {
      throw new Error(error.message);
    }

    const data = { ...donorDashboardInitialData };

    donationsRes?.forEach((donation) => {
      data.totalDonations += 1;
      
      if (donation.status === "approved") {
        data.approvedDonations += 1;
        data.totalAmountOfBloodDonated += donation.units_donated;
      } else if (donation.status === "rejected") {
        data.rejectedDonations += 1;
      } else if (donation.status === "pendingForApproval" || donation.status === "pending") {
        data.pendingDonations += 1;
      }
    });

    return {
      success: true,
      data,
      message: "Donor dashboard data fetched successfully",
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message,
    };
  }
};

export const getPublicStats = async () => {
  try {
    const [userProfilesRes, donationsRes, bloodRequestsRes] = await Promise.all([
      supabaseConfig.from("user_profiles").select("role"),
      supabaseConfig.from("donations").select("units_donated").eq("status", "approved"),
      supabaseConfig.from("blood_requests").select("units_required").eq("status", "approved"),
    ]);

    let donorsCount = 0;
    let recipientsCount = 0;

    userProfilesRes.data?.forEach(user => {
      if (user.role === "donor") donorsCount++;
      if (user.role === "recipient") recipientsCount++;
    });

    const totalDonated = donationsRes.data?.reduce((sum, item) => sum + item.units_donated, 0) || 0;
    const totalReceived = bloodRequestsRes.data?.reduce((sum, item) => sum + item.units_required, 0) || 0;

    return {
      success: true,
      data: {
        donorsCount,
        recipientsCount,
        totalDonated,
        totalReceived
      }
    };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
};