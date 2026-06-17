import React, { useEffect } from "react";
import PrivateLayoutHeader from "./header";

import { getCurrentUser } from "@/server-actions/users";
import usersGlobalStore, { IUsersStore } from "@/store/users-store";
import Spinner from "@/components/ui/spinner";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

function PrivateLayout({ children }: { children: React.ReactNode }) {
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState<boolean>(true);

  const { setUser } = usersGlobalStore() as IUsersStore;
  const router = useRouter();

  const fetchUser = async () => {
    try {
      setLoading(true);
      const userResponse = await getCurrentUser();
      if (!userResponse.success) {
        setError(userResponse.message);
        router.push("/?formType=login");
        Cookies.remove("token");
      } else {
        setUser(userResponse.data);
      }
    } catch (error) {
      setError("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  if (loading) {
    return <Spinner />;
  }

  if (error) {
    return <div className="p-5 text-sm">{error}</div>;
  }

  return (
    <div>
      <PrivateLayoutHeader />
      <div className="px-10 py-5">{children}</div>
    </div>
  );
}

export default PrivateLayout;
