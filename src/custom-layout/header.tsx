import usersGlobalStore, { IUsersStore } from "@/store/users-store";
import { Menu } from "lucide-react";
import React from "react";
import SidebarMenuItems from "./sidebar-menuitems";

function PrivateLayoutHeader() {
  const [openMenuItems, setOpenMenuItems] = React.useState(false);
  const { user } = usersGlobalStore() as IUsersStore;
  return (
    <div className="flex px-10 py-5 bg-primary justify-between items-center">
      <div>
        <h1 className="text-xl font-bold bg-white text-primary p-3 cursor-pointer rounded-3xl">
          Wasan Blood Bank
        </h1>
      </div>

      <div className="flex gap-5 items-center">
        <h1 className="text-sm text-white">{user?.name}</h1>

        <Menu
          className="text-white cursor-pointer"
          size={15}
          onClick={() => setOpenMenuItems(true)}
        />
      </div>

      <SidebarMenuItems
        openMenuItems={openMenuItems}
        setOpenMenuItems={setOpenMenuItems}
        user={user!}
      />
    </div>
  );
}

export default PrivateLayoutHeader;
