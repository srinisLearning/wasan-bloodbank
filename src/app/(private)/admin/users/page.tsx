"use client";
import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import dayjs from "dayjs";
import InfoMessage from "@/components/ui/info-message";
import PageTitle from "@/components/ui/page-title";
import Spinner from "@/components/ui/spinner";
import { getAllUsers, updateUserRole } from "@/server-actions/users";
import toast from "react-hot-toast";

function AdminUsersList() {
  const [users, setUsers] = React.useState([]); // Placeholder for users state
  const [loading, setLoading] = React.useState(false);

  const getData = async () => {
    setLoading(true);
    const response: any = await getAllUsers();
    if (response.success) {
      setUsers(response.data || []);
    } else {
      setUsers([]); // Handle error case
    }
    setLoading(false);
  };

  const onStatusChange = async (userId: number, newRole: string) => {
    setLoading(true);
    const response: any = await updateUserRole(userId, newRole);
    if (response.success) {
      toast.success("User role updated successfully");
      await getData();
    } else {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    getData();
  }, []);

  const columns = ["Id", "Name", "Email", "Role", "Created At"];

  return (
    <div className="flex flex-col gap-5">
      <PageTitle title="Users" />

      {loading && <Spinner height="250px" />}

      {!loading && users.length > 0 && (
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((col) => (
                <TableHead key={col}>{col}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user: any) => (
              <TableRow key={user.id}>
                <TableCell>{user.id}</TableCell>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>
                  <select
                    value={user.role}
                    className="p-2 border border-gray-400 rounded"
                    onChange={(e) => onStatusChange(user.id, e.target.value)}
                  >
                    <option value="donor">Donor</option>
                    <option value="recipient">Recipient</option>
                    <option value="admin">Admin</option>
                  </select>
                </TableCell>
                <TableCell>
                  {dayjs(user.createdAt).format("MMM DD, YYYY hh:mm A")}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}

export default AdminUsersList;