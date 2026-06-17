"use client";
import { Button } from "@/components/ui/button";
import InfoMessage from "@/components/ui/info-message";
import PageTitle from "@/components/ui/page-title";
import Spinner from "@/components/ui/spinner";
import { IBloodRequest } from "@/interfaces";
import {
  deleteBloodRequestById,
  getAllBloodRequestsOfRecipient,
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
import { Edit2, List, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import DonationsOfBloodRequest from "./_components/donations-of-bloodrequest";

function RecipientBloodRequestsPage() {
  const [data, setData] = React.useState<IBloodRequest[]>([]);
  const { user } = usersGlobalStore() as IUsersStore;
  const [loading, setLoading] = React.useState(false);
  const [showDonationsDialog, setShowDonationsDialog] = React.useState(false);
  const [selectedBloodRequest, setSelectedBloodRequest] =
    React.useState<IBloodRequest | null>(null);
  const router = useRouter();

  const fetchData = async () => {
    setLoading(true);
    const response = await getAllBloodRequestsOfRecipient(user!.id);
    if (response.success) {
      setData(response.data || []);
    }
    setLoading(false);
  };

  const deleteHandler = async (id: number) => {
    setLoading(true);
    const response = await deleteBloodRequestById(id);
    if (response.success) {
      toast.success("Blood request deleted successfully");
      fetchData();
    } else {
      toast.error(response.message);
    }

    setLoading(false);
  };

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const columns = [
    "ID",
    "Title",
    "Blood Group",
    "Unit(s) Required",
    "Status",
    "Requested On",
    "Actions",
  ];
  const pageHeaderTitle = user?.name+ "'s " + "Blood Requests";

  return (
    <div className="flex flex-col gap-5">
      <div className="flex justify-between items-center">
        <PageTitle title={pageHeaderTitle}/>
       {/*  <h3 className="text-primary font-bold"> {user?.name}'s Blood Requests</h3> */}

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
                <TableCell>{item.title}</TableCell>
                <TableCell>{item.blood_group}</TableCell>
                <TableCell>{item.units_required}</TableCell>
                <TableCell>{item.status}</TableCell>
                <TableCell>
                  {dayjs(item.created_at).format("MMM DD, YYYY hh:mm A")}
                </TableCell>

                <TableCell>
                  <div className="flex gap-3 p-3">
                    <Button
                      size={"icon"}
                      variant={"outline"}
                      onClick={() =>
                        router.push(`/recipient/blood-requests/edit/${item.id}`)
                      }
                    >
                      <Edit2 />
                    </Button>

                    <Button
                      size={"icon"}
                      variant={"outline"}
                      onClick={() => deleteHandler(item.id)}
                    >
                      <Trash2 />
                    </Button>

                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="outline"
                          size={"icon"}
                          onClick={() => {
                            setSelectedBloodRequest(item);
                            setShowDonationsDialog(true);
                          }}
                        >
                          <List />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>View donations</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      {selectedBloodRequest && showDonationsDialog && (
        <DonationsOfBloodRequest
          open={showDonationsDialog}
          setOpen={setShowDonationsDialog}
          bloodRequest={selectedBloodRequest}
        />
      )}
    </div>
  );
}

export default RecipientBloodRequestsPage;