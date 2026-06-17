"use server";

import supabaseConfig from "@/config/supabase-config";

export const uploadMedia = async (file: File) => {
  try {
    const fileNameWithTimestamp = `${Date.now()}_${file.name}`;

    const { data, error } = await supabaseConfig.storage
      .from("media")
      .upload(fileNameWithTimestamp, file);

    if (error) {
      throw error;
    }

    const {
      data: { publicUrl },
    } = supabaseConfig.storage.from("media").getPublicUrl(data.path);

    return {
      success: true,
      data: publicUrl,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message,
    };
  }
};