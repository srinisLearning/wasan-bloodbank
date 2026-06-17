"use client";
import { Button } from "@/components/ui/button";
import InfoMessage from "@/components/ui/info-message";
import PageTitle from "@/components/ui/page-title";
import Spinner from "@/components/ui/spinner";
import { IBloodRequest } from "@/interfaces";
import {
  getAllBloodRequests,
  updateBloodRequestById,
} from "@/server-actions/blood-requests";
import usersGlobalStore, { IUsersStore } from "@/store/users-store";
import Link from "next/link";
import React, { useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import dayjs from "dayjs";
import { Edit2, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import BloodRequestProofs from "./_components/blood-request-proofs";

function AdminBloodRequests() {
  const [openProofsDialog, setOpenProofsDialog] = React.useState(false);
  const [selectedRequest, setSelectedRequest] =
    React.useState<IBloodRequest | null>(null);
  const [data, setData] = React.useState<IBloodRequest[]>([]);
  const { user } = usersGlobalStore() as IUsersStore;
  const [loading, setLoading] = React.useState(false);
  const router = useRouter();

  const fetchData = async () => {
    setLoading(true);
    const response = await getAllBloodRequests();
    if (response.success) {
      setData(response.data || []);
    }
    setLoading(false);
  };

  const onStatusChange = async (id: number, status: string) => {
    const response = await updateBloodRequestById(id, { status });
    if (response.success) {
      toast.success("Status updated to " + status.toUpperCase());
      setData((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
    } else {
      toast.error(response.message || "Something went wrong");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const columns = [
    "ID",
    "Recipient Name",
    "Title",
    "Blood Group",
    "Unit(s) Required",
    "Status",
    "Requested On",
    "Actions",
  ];
  return (
    <div className="flex flex-col gap-5">
      <div className="flex justify-between items-center">
        <PageTitle title="All Blood Requests" />

        <Button>
          <Link href="/recipient/blood-requests/new">New Blood Request</Link>
        </Button>
      </div>

      {loading && <Spinner height="250px" />}

      {!loading && data.length === 0 && (
        <InfoMessage message="No blood requests found" />
      )}

      {!loading && data.length > 0 && (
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
            {data.map((item: IBloodRequest) => (
              <TableRow key={item.id}>
                <TableCell>{item.id}</TableCell>
                <TableCell>{item.recipient?.name}</TableCell>
                <TableCell>{item.title}</TableCell>
                <TableCell>{item.blood_group}</TableCell>
                <TableCell>{item.units_required}</TableCell>
                <TableCell>
                  <select
                    value={item.status}
                    className="border border-gray-400 p-2 rounded"
                    onChange={(e) => onStatusChange(item.id, e.target.value)}
                  >
                    <option value={"pending for approval"}>
                      Pending for approval
                    </option>
                    <option value={"approved"}>Approved</option>
                    <option value={"rejected"}>Rejected</option>
                    <option value={"fulfilled"}>Fulfilled</option>
                    <option value={"cancelled"}>Cancelled</option>
                    <option value={"closed"}>Closed</option>
                  </select>
                </TableCell>
                <TableCell>
                  {dayjs(item.created_at).format("MMM DD, YYYY hh:mm A")}
                </TableCell>

                <TableCell>
                  <div className="flex gap-3 p-3">
                    <h1
                      className="text-sm cursor-pointer underline"
                      onClick={() => {
                        setSelectedRequest(item);
                        setOpenProofsDialog(true);
                      }}
                    >
                      View proofs
                    </h1>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      {selectedRequest && (
        <BloodRequestProofs
          open={openProofsDialog}
          setOpen={setOpenProofsDialog}
          request={selectedRequest}
        />
      )}
    </div>
  );
}

export default AdminBloodRequests;