import { IUser } from "@/interfaces";
import React from "react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  LayoutDashboard,
  ShoppingBag,
  ListChecks,
  UserSquare,
  ListTodo,
  ListCollapse,
  User2,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import Cookies from "js-cookie";
import toast from "react-hot-toast";

interface ISidebarMenuItemsProps {
  openMenuItems: boolean;
  setOpenMenuItems: React.Dispatch<React.SetStateAction<boolean>>;
  user: IUser;
}

function SidebarMenuItems({
  openMenuItems,
  setOpenMenuItems,
  user,
}: ISidebarMenuItemsProps) {
  const pathname = usePathname();
  const router = useRouter();
  const iconSize = 14;
  const donorMenuItems: any = [
    {
      title: "Dashboard",
      icon: <LayoutDashboard size={iconSize} />,
      path: "/donor/dashboard",
    },
    {
      title: "Donations",
      icon: <ShoppingBag size={iconSize} />,
      path: "/donor/donations",
    },
    {
      title: "Active Requests",
      icon: <ListChecks size={iconSize} />,
      path: "/donor/blood-requests",
    },
    {
      title: "Profile",
      icon: <UserSquare size={iconSize} />,
      path: "/donor/profile",
    },
  ];

  const recipientMenuItems: any = [
    {
      title: "Dashboard",
      icon: <LayoutDashboard size={iconSize} />,
      path: "/recipient/dashboard",
    },
    {
      title: "Blood Requests",
      icon: <ListTodo size={iconSize} />,
      path: "/recipient/blood-requests",
    },
    {
      title: "Donations Received",
      icon: <ListChecks size={iconSize} />,
      path: "/recipient/donations-received",
    },
    {
      title: "Profile",
      icon: <UserSquare size={iconSize} />,
      path: "/recipient/profile",
    },
  ];

  const adminMenuItems: any = [
    {
      title: "Dashboard",
      icon: <LayoutDashboard size={iconSize} />,
      path: "/admin/dashboard",
    },
    {
      title: "All Blood Requests",
      icon: <ListTodo size={iconSize} />,
      path: "/admin/blood-requests",
    },
    {
      title: "All Donations",
      icon: <ListCollapse size={iconSize} />,
      path: "/admin/donations",
    },
    {
      title: "Users",
      icon: <User2 size={iconSize} />,
      path: "/admin/users",
    },
  ];

  let menuItems = donorMenuItems;

  if (user?.role === "recipient") {
    menuItems = recipientMenuItems;
  }

  if (user?.role === "admin") {
    menuItems = adminMenuItems;
  }

  const onLogout = () => {
    Cookies.remove("token");
    Cookies.remove("role");
    toast.success("Logged out successfully");
    router.push("/?formType=login");
  };

  return (
    <Sheet open={openMenuItems} onOpenChange={() => setOpenMenuItems(false)}>
      <SheetContent className="sm:min-w-[350px]">
        <SheetHeader>
          <SheetTitle></SheetTitle>
        </SheetHeader>

        <div className="flex flex-col gap-7 px-5 mt-20">
          {menuItems.map((item: any, index: number) => (
            <div
              key={item.title}
              className={`flex gap-5 items-center cursor-pointer rounded p-3
                ${
                  pathname === item.path
                    ? "border border-primary bg-gray-100 text-primary"
                    : ""
                }
                `}
              onClick={() => {
                router.push(item.path);
                setOpenMenuItems(false);
              }}
            >
              {item.icon}
              <span className="text-sm">{item.title}</span>
            </div>
          ))}

          <Button onClick={onLogout}>Logout</Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default SidebarMenuItems;
