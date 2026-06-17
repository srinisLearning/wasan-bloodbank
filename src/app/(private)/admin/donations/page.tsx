"use client";
import InfoMessage from "@/components/ui/info-message";
import PageTitle from "@/components/ui/page-title";
import Spinner from "@/components/ui/spinner";
import { IDonation } from "@/interfaces";
import {
  getAllDonations,
  updateDonationStatus,
} from "@/server-actions/donations";

import React, { useEffect } from "react";
import toast from "react-hot-toast";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import dayjs from "dayjs";

function AdminDonationsPage() {
  const [loading, setLoading] = React.useState(false);
  const [donations, setDonations] = React.useState<IDonation[]>([]);

  const fetchDonations = async () => {
    try {
      setLoading(true);
      const res: any = await getAllDonations();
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

  const onStatusChange = async (donationId: number, status: string) => {
    const response = await updateDonationStatus(donationId, status);
    if (response.success) {
      toast.success("Donation status updated successfully");
      setDonations((prev) =>
        prev.map((donation) =>
          donation.id === donationId ? { ...donation, status } : donation
        )
      );
    } else {
      toast.error(response.message);
    }
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  const columns = [
    "Donation ID",
    "Blood Request",
    "Recipient",
    "Donor",
    "Units Donated",
    "Status",
    "Donated At",
  ];
  return (
    <div className="flex flex-col gap-5">
      <PageTitle title="All Donations" />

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
                  <TableCell>{item.blood_request?.title}</TableCell>
                  <TableCell>{item.recipient?.name}</TableCell>
                  <TableCell>{item.donor?.name}</TableCell>
                  <TableCell>{item.units_donated}</TableCell>
                  <TableCell>
                    <select
                      className="border border-gray-400 p-2 rounded text-sm"
                      value={item.status}
                      onChange={(e) => onStatusChange(item.id, e.target.value)}
                      disabled={
                        item.status === "approved" || item.status === "rejected"
                      }
                    >
                      <option value="waiting_for_approval">
                        Waiting for Approval
                      </option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </TableCell>
                  <TableCell>
                    {dayjs(item.created_at).format("DD MMM, YYYY hh:mm A")}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </>
      )}
    </div>
  );
}

export default AdminDonationsPage;