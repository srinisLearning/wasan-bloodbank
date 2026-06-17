"use server";
import supabaseConfig from "@/config/supabase-config";
import { IDonation } from "@/interfaces";

export async function createDonation(donation: Partial<IDonation>) {
  const { data, error } = await supabaseConfig
    .from("donations")
    .insert([donation]);

  if (error) {
    return { success: false, message: error.message };
  }

  return { success: true, message: "Donation created successfully" };
}

export async function getDonationsByDonorId(id: number) {
  const { data, error } = await supabaseConfig
    .from("donations")
    .select(
      `
      *,
      blood_request:blood_requests(*),
      recipient:user_profiles!donations_recipient_id_fkey(id, name)
    `
    )
    .eq("donor_id", id)
    .order("created_at", { ascending: false });

  if (error) {
    return { success: false, message: error.message };
  }

  return {
    success: true,
    data,
    message: "Donations fetched successfully",
  };
}

export const getAllDonations = async () => {
  const { data, error } = await supabaseConfig
    .from("donations")
    .select(
      `
      *,
      blood_request:blood_requests(*),
      recipient:user_profiles!donations_recipient_id_fkey(id, name),
      donor:user_profiles!donations_donor_id_fkey(id, name)
    `
    )
    .order("created_at", { ascending: false });

  if (error) {
    return { success: false, message: error.message };
  }
  return {
    success: true,
    data,
    message: "Donations fetched successfully",
  };
};

export async function updateDonationStatus(donationId: number, status: string) {
  const { data, error } = await supabaseConfig
    .from("donations")
    .update({ status })
    .eq("id", donationId);
  if (error) {
    return { success: false, message: error.message };
  }
  return { success: true, message: "Donation status updated successfully" };
}

export async function getDonationsByRecipientId(id: number) {
  const { data, error } = await supabaseConfig
    .from("donations")
    .select(
      `
      *,
      blood_request:blood_requests(*),
      donor:user_profiles!donations_donor_id_fkey(id, name)
    `
    )
    .eq("recipient_id", id)
    .order("created_at", { ascending: false });

  if (error) {
    return { success: false, message: error.message };
  }
  return {
    success: true,
    data,
    message: "Donations fetched successfully",
  };
}

export async function getDonationsByBloodRequestId(id: number) {
  const { data, error } = await supabaseConfig
    .from("donations")
    .select(
      `
      *,
      donor:user_profiles!donations_donor_id_fkey(id, name)
    `
    )
    .eq("blood_request_id", id)
    .order("created_at", { ascending: false });
  if (error) {
    return { success: false, message: error.message };
  }
  return {
    success: true,
    data,
    message: "Donations fetched successfully",
  };
}
