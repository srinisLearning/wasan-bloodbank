import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { IBloodRequest } from "@/interfaces";

interface BloodRequestProofsProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  request: IBloodRequest;
}

function BloodRequestProofs({
  open,
  setOpen,
  request,
}: BloodRequestProofsProps) {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[1000px]">
        <DialogHeader>
          <DialogTitle>Proofs for Request ID: {request?.id}</DialogTitle>
          <DialogDescription>
            Proofs submitted by the recipient.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-row flex-wrap">
          {request?.proofs_urls && request.proofs_urls.length > 0 ? (
            request.proofs_urls.map((url, index) => (
              <div key={index} className="p-2">
                <img
                  src={url}
                  alt={`Proof ${index + 1}`}
                  className="h-72 object-contain border"
                />
              </div>
            ))
          ) : (
            <p className="p-4">No proofs submitted.</p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default BloodRequestProofs;