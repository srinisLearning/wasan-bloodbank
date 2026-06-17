"use server";

import supabaseConfig from "@/config/supabase-config";

import { IBloodRequest } from "@/interfaces";

export const createBloodRequest = async (payload: Partial<IBloodRequest>) => {
  const { data, error } = await supabaseConfig
    .from("blood_requests")
    .insert([payload]);
  if (error) {
    return { success: false, message: error.message };
  }
  return { success: true, message: "Blood request created successfully" };
};

export const getBloodRequestById = async (id: number) => {
  const { data, error } = await supabaseConfig
    .from("blood_requests")
    .select("* , recipient:user_profiles(id , name)")
    .eq("id", id);

  if (error) {
    return { success: false, message: error.message };
  }

  if (data && data.length === 0) {
    return { success: false, message: "Blood request not found" };
  }

  return {
    success: true,
    data: data[0],
    message: "Blood request fetched successfully",
  };
};

export const getAllBloodRequestsOfRecipient = async (id: number) => {
  const { data, error } = await supabaseConfig
    .from("blood_requests")
    .select("*")
    .eq("recipient_id", id)
    .order("created_at", { ascending: false });

  if (error) {
    return { success: false, message: error.message };
  }

  return {
    success: true,
    data,
    message: "Blood requests fetched successfully",
  };
};

export const updateBloodRequestById = async (
  id: number,
  payload: Partial<IBloodRequest>
) => {
  const { data, error } = await supabaseConfig
    .from("blood_requests")
    .update(payload)
    .eq("id", id);

  if (error) {
    return { success: false, message: error.message };
  }

  return { success: true, message: "Blood request updated successfully" };
};

export const deleteBloodRequestById = async (id: number) => {
  const { data, error } = await supabaseConfig
    .from("blood_requests")
    .delete()
    .eq("id", id);
  if (error) {
    return { success: false, message: error.message };
  }
  return { success: true, message: "Blood request deleted successfully" };
};

export const getAllBloodRequests = async () => {
  const { data, error } = await supabaseConfig
    .from("blood_requests")
    .select("* , recipient:user_profiles(id , name)")
    .order("created_at", { ascending: false });
  if (error) {
    return { success: false, message: error.message };
  }
  return {
    success: true,
    data,
    message: "Blood requests fetched successfully",
  };
};

export const getAllActiveBloodRequests = async () => {
  const { data, error } = await supabaseConfig
    .from("blood_requests")
    .select("* , recipient:user_profiles(id , name)")
    .eq("status", "approved")
    .order("created_at", { ascending: false });

  if (error) {
    return { success: false, message: error.message };
  }
  return {
    success: true,
    data,
    message: "Active blood requests fetched successfully",
  };
};
