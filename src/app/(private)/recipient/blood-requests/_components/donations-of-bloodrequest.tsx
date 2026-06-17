import React, { useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { IBloodRequest, IDonation } from "@/interfaces";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import dayjs from "dayjs";
import toast from "react-hot-toast";
import { getDonationsByBloodRequestId } from "@/server-actions/donations";
import InfoMessage from "@/components/ui/info-message";
import Spinner from "@/components/ui/spinner";

interface DonationsOfBloodRequestProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  bloodRequest: IBloodRequest;
}

function DonationsOfBloodRequest({
  open,
  setOpen,
  bloodRequest,
}: DonationsOfBloodRequestProps) {
  const [loading, setLoading] = React.useState(false);
  const [donations, setDonations] = React.useState<IDonation[]>([]);

  const fetchDonations = async () => {
    try {
      setLoading(true);
      const res: any = await getDonationsByBloodRequestId(bloodRequest?.id!);
      if (res.success) {
        setDonations(res.data);
      } else {
        toast.error(res.message);
      }
    } catch (error) {
      toast.error("Failed to fetch donations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  const columns = [
    "Donation ID",
    "Donor",
    "Units Donated",
    "Status",
    "Donated At",
  ];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[1000px] flex flex-col gap-5">
        <DialogHeader>
          <DialogTitle>
            Donations for Request ID: {bloodRequest?.id}
          </DialogTitle>
          <DialogDescription>
            List of all donations made for this blood request.
          </DialogDescription>
        </DialogHeader>

        {loading && <Spinner height="250px" />}

        {!loading && donations.length === 0 && (
          <InfoMessage message="No donations found" />
        )}

        {!loading && donations.length > 0 && (
          <>
            {" "}
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-200 hover:bg-gray-200 font-bold">
                  {columns.map((column) => (
                    <TableHead className="font-bold" key={column}>
                      {column}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {donations.map((item: IDonation) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.id}</TableCell>

                    <TableCell>{item.donor?.name}</TableCell>
                    <TableCell>{item.units_donated}</TableCell>
                    <TableCell>{item.status}</TableCell>
                    <TableCell>
                      {dayjs(item.created_at).format("DD MMM, YYYY hh:mm A")}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default DonationsOfBloodRequest;
