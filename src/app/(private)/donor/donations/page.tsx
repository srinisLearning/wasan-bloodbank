"use client";
import InfoMessage from "@/components/ui/info-message";
import PageTitle from "@/components/ui/page-title";
import Spinner from "@/components/ui/spinner";
import { IDonation } from "@/interfaces";
import { getDonationsByDonorId } from "@/server-actions/donations";
import usersGlobalStore, { IUsersStore } from "@/store/users-store";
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

function DonationsPage() {
  const { user } = usersGlobalStore() as IUsersStore;
  const [loading, setLoading] = React.useState(false);
  const [donations, setDonations] = React.useState<IDonation[]>([]);

  const fetchDonations = async () => {
    try {
      setLoading(true);
      const res: any = await getDonationsByDonorId(user?.id as number);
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
    if (user) {
      fetchDonations();
    }
  }, [user]);

  const columns = [
    "ID",
    "Blood Request",
    "Recipient",
    "Units Donated",
    "Status",
    "Donated At",
  ];

  return (
    <div className="flex flex-col gap-5">
      <PageTitle title="My Donations" />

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
    </div>
  );
}

export default DonationsPage;