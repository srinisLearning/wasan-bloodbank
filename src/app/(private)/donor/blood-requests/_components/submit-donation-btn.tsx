"use client";
import { Button } from "@/components/ui/button";
import { IBloodRequest } from "@/interfaces";
import React from "react";
import AddDonationDialog from "./add-donation-dialog";
  

function SubmitDonationBtn({ bloodRequest }: { bloodRequest: IBloodRequest }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="flex justify-end gap-5 mt-7">
      <Button onClick={() => setOpen(true)}>Submit Donation</Button>

      {open && bloodRequest && (
        <AddDonationDialog
          open={open}
          setOpen={setOpen}
          bloodRequest={bloodRequest}
          onSuccess={() => {}}
        />
      )}
    </div>
  );
}

export default SubmitDonationBtn;