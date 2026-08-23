"use server";

import supabaseConfig from "@/config/supabase-config";

import { IUser } from "@/interfaces";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export const registerUser = async (payload: Partial<IUser>) => {
  try {
    // step1 : check if user already exists , if yes then throw error
    const { data, error } = await supabaseConfig
      .from("user_profiles")
      .select("*")
      .eq("email", payload.email);
    if (error) throw new Error(error.message);

    if (data && data.length > 0) {
      throw new Error("User email already exists");
    }

    // step2 : hash the password
    payload.password = await bcrypt.hash(payload.password!, 10);

    // step3 : insert the user into the database (user_profiles table)
    const { data: insertData, error: insertError } = await supabaseConfig
      .from("user_profiles")
      .insert([payload]);

    if (insertError) throw new Error(insertError.message);

    return {
      success: true,
      message: "User registered successfully",
      data: null,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message,
    };
  }
};

export const loginUser = async (payload: Partial<IUser>) => {
  try {
    // step1 : fetch the user from the database (user_profiles table) , if not found then throw error
    const { data, error } = await supabaseConfig
      .from("user_profiles")
      .select("*")
      .eq("email", payload.email);
    if (error) throw new Error(error.message);
    if (!data || data.length === 0) {
      throw new Error("User not found");
    }

    // step2 : check the password
    const user = data[0];

    if (user.role !== payload.role) {
      throw new Error("Please select the correct role");
    }

    const isPasswordValid = await bcrypt.compare(
      payload.password!,
      user.password!
    );
    if (!isPasswordValid) {
      throw new Error("Invalid password");
    }

    // step3 : create the jwt token and return it
    const dataToBeTokenized = {
      id: user.id,
      email: user.email,
    };

    const token = jwt.sign(dataToBeTokenized, process.env.JWT_SECRET!, {
      expiresIn: "1d",
    });

    return {
      success: true,
      message: "User logged in successfully",
      data: token,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message,
    };
  }
};

export const getCurrentUser = async () => {
  try {
    const cookieStore = await cookies();

    const token = cookieStore.get("token")?.value;
    if (!token) throw new Error("No jwt token found");

    const decodedData = jwt.verify(token, process.env.JWT_SECRET!);
    if (!decodedData) throw new Error("Invalid token");

    const { id, email } = decodedData as { id: number; email: string };

    const { data, error } = await supabaseConfig
      .from("user_profiles")
      .select("*")
      .eq("id", id);
    if (error) throw new Error(error.message);
    if (!data || data.length === 0) throw new Error("User not found");

    const user = data[0];
    user.password = "";

    return {
      success: true,
      message: "User fetched successfully",
      data: user,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message,
    };
  }
};

export const getAllUsers = async () => {
  try {
    const { data, error } = await supabaseConfig
      .from("user_profiles")
      .select("*");
    if (error) throw new Error(error.message);
    return {
      success: true,
      message: "Users fetched successfully",
      data: data,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message,
    };
  }
};

export const updateUserRole = async (userId: number, newRole: string) => {
  try {
    const { data, error } = await supabaseConfig
      .from("user_profiles")
      .update({ role: newRole })
      .eq("id", userId);
    if (error) throw new Error(error.message);
    return {
      success: true,
      message: "User role updated successfully",
      data: data,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message,
    };
  }
};

export const updatePassword = async (payload: { oldPassword?: string; newPassword: string }) => {
  try {
    const userResponse = await getCurrentUser();
    if (!userResponse.success) throw new Error(userResponse.message);
    const userId = userResponse.data.id;

    const { data, error } = await supabaseConfig
      .from("user_profiles")
      .select("*")
      .eq("id", userId);
    if (error) throw new Error(error.message);
    if (!data || data.length === 0) throw new Error("User not found");

    const user = data[0];

    if (payload.oldPassword) {
      const isPasswordValid = await bcrypt.compare(payload.oldPassword, user.password);
      if (!isPasswordValid) throw new Error("Invalid old password");
    }

    const newHashedPassword = await bcrypt.hash(payload.newPassword, 10);
    const { error: updateError } = await supabaseConfig
      .from("user_profiles")
      .update({ password: newHashedPassword })
      .eq("id", userId);
    
    if (updateError) throw new Error(updateError.message);

    return {
      success: true,
      message: "Password updated successfully",
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message,
    };
  }
};
