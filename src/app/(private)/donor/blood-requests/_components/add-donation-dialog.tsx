import { IBloodRequest } from "@/interfaces";
import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createDonation } from "@/server-actions/donations";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import usersGlobalStore, { IUsersStore } from "@/store/users-store";
import { uploadMedia } from "@/server-actions/media";

interface AddDonationDialogProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  bloodRequest: IBloodRequest;
  onSuccess: () => void;
}

function AddDonationDialog({
  open,
  setOpen,
  bloodRequest,
  onSuccess,
}: AddDonationDialogProps) {
  const [units, setUnits] = React.useState<number>(1);
  const [selectedFiles, setSelectedFiles] = React.useState<any[]>([]);
  const router = useRouter();
  const { user } = usersGlobalStore() as IUsersStore;

  const deleteSelectedProofHandler = (index: number) => {
    const updatedFiles = selectedFiles.filter((_, i) => i !== index);
    setSelectedFiles(updatedFiles);
  };
  const [loading, setLoading] = React.useState<boolean>(false);

  const onSumbitHandler = async () => {
    try {
      setLoading(true);
      if (selectedFiles.length === 0) {
        return toast.error("Please upload at least one proof of donation");
      }
      let proofs_urls: string[] = [];
      if (selectedFiles.length) {
        for (const file of selectedFiles) {
          const uploadResponse: any = await uploadMedia(file);
          if (uploadResponse.success) {
            proofs_urls.push(uploadResponse.data);
          }
        }
      }
      const payload = {
        donor_id: user?.id as number,
        blood_request_id: bloodRequest.id,
        recipient_id: bloodRequest.recipient_id,
        units_donated: units,
        proofs_urls,
        status: "waiting_for_approval",
      };

      const response: any = await createDonation(payload);
      if (response.success) {
        toast.success("Donation submitted successfully");
        router.push("/donor/donations");
        setOpen(false);
      } else {
        toast.error(response.message || "Something went wrong");
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[1000px] flex flex-col gap-5">
        <DialogHeader>
          <DialogTitle>
            Submit Donation for Request ID: {bloodRequest?.id}
          </DialogTitle>
          <DialogDescription>
            Add valid proof of donation to help the recipient and for fast
            approval.
          </DialogDescription>
        </DialogHeader>
        <div>
          <h1 className="mb-2">Units Donated</h1>
          <Input
            value={units}
            onChange={(e) => setUnits(Number(e.target.value))}
            type="number"
          />
        </div>

        <div>
          <Input
            type="file"
            multiple
            onChange={(e) => {
              setSelectedFiles(
                [...selectedFiles, Array.from(e.target.files || [])].flat()
              );
            }}
          />
        </div>

        <div className="flex flex-wrap gap-5">
          {selectedFiles.map((file, index) => (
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
        </div>

        <div className="flex justify-end gap-5">
          <Button disabled={loading} variant={"outline"}>
            Cancel
          </Button>
          <Button disabled={loading} onClick={onSumbitHandler}>
            Submit Donation
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default AddDonationDialog;