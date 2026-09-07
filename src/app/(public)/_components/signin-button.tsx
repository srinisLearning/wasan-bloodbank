"use client";

import { Button } from "@/components/ui/button";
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
import { useRouter, useSearchParams } from "next/navigation";
import RegisterForm from "./register-form";
import LoginForm from "./login-form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

interface SignInButtonProps {
  title?: string;
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  className?: string;
  forceFormType?: "login" | "register";
}

function SignInButton({ title = "Sign In", variant = "outline", className, forceFormType }: SignInButtonProps) {
  const [openAuthSheet, setOpenAuthSheet] = React.useState(false);
  const searchParams = useSearchParams();

  const router = useRouter();

  const formType = searchParams.get("formType");

  const handleClick = () => {
    if (forceFormType) {
      router.push(`/?formType=${forceFormType}`);
    }
    setOpenAuthSheet(true);
  };

  return (
    <div>
      <Button variant={variant} className={className} onClick={handleClick}>
        {title}
      </Button>

       <Sheet open={openAuthSheet} onOpenChange={() => setOpenAuthSheet(false)}>
         <SheetContent className="sm:min-w-[500px]">
           <SheetHeader>
             <SheetTitle></SheetTitle>
           </SheetHeader>

           <div className="flex justify-center items-center h-screen px-10">
             {formType === "register" ? <RegisterForm /> : <LoginForm />}
           </div>
         </SheetContent>
       </Sheet>
     </div>
   );
 }

export default SignInButton;
