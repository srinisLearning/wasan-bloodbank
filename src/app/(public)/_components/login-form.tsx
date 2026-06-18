"use client";

import React from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { userRoles } from "@/constants";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import toast from "react-hot-toast";
import { loginUser } from "@/server-actions/users";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";

const formSchema = z.object({
  email: z.string().email().min(5).max(100),
  password: z.string().min(6).max(100),
  role: z.string().min(1, "Please select a role"),
});

function LoginForm() {
  const [loading, setLoading] = React.useState(false);
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
      role: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      setLoading(true);
      const response = await loginUser(values);
      if (!response.success)
        throw new Error(response.message || "Something went wrong");
      toast.success(response.message);
      Cookies.set("token", response.data!);
      Cookies.set("role", values.role);

      router.push(`/${values.role}/dashboard`);
    } catch (error: any) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 w-full">
        <h1 className="text-xl font-bold text-primary">
          Login to your account
        </h1>
        <hr className="border border-gray-300" />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input placeholder="" type="password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="role"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Role</FormLabel>
              <FormControl>
                <RadioGroup
                  defaultValue={field.value}
                  className="flex gap-5 mt-1"
                  onValueChange={field.onChange}
                  {...field}
                >
                  {userRoles.map((role) => (
                    <div
                      className="flex items-center space-x-2"
                      key={role.value}
                    >
                      <RadioGroupItem value={role.value} id={role.value} />
                      <Label htmlFor="option-one">{role.label}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            <h1 className="text-sm">Don't have an account? </h1>
            <Link
              href="/?formType=register"
              className="text-sm text-primary font-semibold"
            >
              Register
            </Link>
          </div>
          <Button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </Button>
        </div>
      </form>
    </Form>
  );
}

export default LoginForm;
