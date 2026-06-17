"use client";
import { bloodGroups, requestStatusesMap, urgencyLevels } from "@/constants";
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
import { IBloodRequest } from "@/interfaces";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  createBloodRequest,
  updateBloodRequestById,
} from "@/server-actions/blood-requests";
import usersGlobalStore, { IUsersStore } from "@/store/users-store";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { uploadMedia } from "@/server-actions/media";

const formSchema = z.object({
  title: z.string().min(5).max(100),
  description: z.string().min(10),
  blood_group: z.string().min(1, "Please select a blood group"),
  units_required: z.number().min(1, "At least 1 unit is required"),
  urgency: z.string().min(1, "Please select urgency level"),
  address: z.string().min(10).max(200),
  contact_phone: z.string().min(10).max(15),
  contact_email: z.string().email().min(5).max(100),
  proofs_urls: z.string().array().optional(),
});

function BloodRequestForm({
  initialData,
  formType = "new",
}: {
  initialData?: Partial<IBloodRequest>;
  formType?: "new" | "edit";
}) {
  const [selectedProofsFiles = [], setSelectedProofsFiles] = React.useState<
    File[]
  >([]);

  const [existingProofsUrls, setExistingProofsUrls] = React.useState<string[]>(
    initialData?.proofs_urls || []
  );

  const [loading, setLoading] = React.useState(false);
  const { user } = usersGlobalStore() as IUsersStore;
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: initialData?.title || "",
      description: initialData?.description || "",
      blood_group: initialData?.blood_group || "",
      units_required: initialData?.units_required || 1,
      urgency: initialData?.urgency || "",
      address: initialData?.address || "",
      contact_phone: initialData?.contact_phone || "",
      contact_email: initialData?.contact_email || "",
      proofs_urls: initialData?.proofs_urls || [],
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      setLoading(true);

      let newProofsUrls: string[] = [];

      if (selectedProofsFiles.length) {
        for (const file of selectedProofsFiles) {
          const uploadResult = await uploadMedia(file);
          if (uploadResult.success && uploadResult.data) {
            newProofsUrls.push(uploadResult.data);
          }
        }
      }

      let response = null;

      if (formType === "new") {
        response = await createBloodRequest({
          ...values,
          recipient_id: user!.id as number,
          status: requestStatusesMap.pendingForApproval,
          proofs_urls: newProofsUrls,
        });
      } else {
        values.proofs_urls = [...existingProofsUrls, ...newProofsUrls];
        response = await updateBloodRequestById(
          initialData!.id as number,
          values
        );
      }

      if (response?.success) {
        toast.success(response.message);
        router.push("/recipient/blood-requests");
      } else {
        throw new Error(response?.message || "Something went wrong");
      }
    } catch (error: any) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  const deleteSelectedProofHandler = (index: number) => {
    const updatedFiles = selectedProofsFiles.filter((_, i) => i !== index);
    setSelectedProofsFiles(updatedFiles);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 w-full">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea placeholder="" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-3 gap-5">
          <FormField
            control={form.control}
            name="blood_group"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Blood group</FormLabel>
                <FormControl className="select">
                  <Select
                    {...field}
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select bloodgroup" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {bloodGroups.map((bg) => (
                          <SelectItem key={bg.value} value={bg.value}>
                            {bg.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="units_required"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Units required</FormLabel>
                <FormControl>
                  <Input
                    placeholder=""
                    {...field}
                    value={Number(field.value)}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="urgency"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Urgency</FormLabel>
                <FormControl className="select">
                  <Select
                    {...field}
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select urgency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {urgencyLevels.map((lv) => (
                          <SelectItem key={lv.value} value={lv.value}>
                            {lv.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="contact_phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Contact phone</FormLabel>
                <FormControl>
                  <Input placeholder="" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="contact_email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Contact email</FormLabel>
                <FormControl>
                  <Input placeholder="" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="address"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Address</FormLabel>
              <FormControl>
                <Textarea placeholder="" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex flex-col gap-2">
          <h1>Select proofs</h1>
          <Input
            type="file"
            multiple
            onChange={(e) => {
              setSelectedProofsFiles(
                [
                  ...selectedProofsFiles,
                  Array.from(e.target.files || []),
                ].flat()
              );
            }}
          />

          <div className="flex flex-wrap gap-5">
            {selectedProofsFiles.map((file, index) => (
              <div
                key={file.name}
                className="flex flex-col gap-1 border border-gray-400 rounded p-2"
              >
                <img
                  src={URL.createObjectURL(file)}
                  className="w-20 h-20 object-contain"
                />
                <h1
                  className="text-sm text-gray-600 cursor-pointer underline"
                  onClick={() => deleteSelectedProofHandler(index)}
                >
                  Delete
                </h1>
              </div>
            ))}

            {existingProofsUrls.map((url, index) => (
              <div
                key={url}
                className="flex flex-col gap-1 border border-gray-400 rounded p-2"
              >
                <img src={url} className="w-20 h-20 object-contain" />
                <h1
                  className="text-sm text-gray-600 cursor-pointer underline"
                  onClick={() => {
                    const updatedUrls = existingProofsUrls.filter(
                      (_, i) => i !== index
                    );
                    setExistingProofsUrls(updatedUrls);
                  }}
                >
                  Delete
                </h1>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end items-center gap-5">
          <Button disabled={loading} variant={"outline"}>
            Cancel
          </Button>
          <Button type="submit" disabled={loading}>
            {formType === "new" ? "Create Request" : "Update Request"}
          </Button>
        </div>
      </form>
    </Form>
  );
}

export default BloodRequestForm;