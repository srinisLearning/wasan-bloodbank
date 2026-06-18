import React, { Suspense } from "react";
import { Button } from "@/components/ui/button";
import SignInButton from "./_components/signin-button";
import Link from "next/link";

function Homepage() {
  return (
    <div className="flex flex-col">
      <div className="bg-primary flex justify-between items-center px-20 py-6">
        <h1 className="text-xl font-bold bg-white text-primary p-3 cursor-pointer rounded-3xl">
          Wasan Blood Bank
        </h1>

        <div>
          <Suspense fallback={null}>
            <SignInButton />
          </Suspense>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 px-20 gap-6 h-[80vh] items-center mt-10">
        <div className="flex justify-center">
          <div className="flex flex-col gap-5">
            <h1 className="text-xl font-bold text-primary">
              Donate Blood, Save Lives
            </h1>
            <p className="text-sm font-semibold text-gray-700">
              Welcome to Wasan Blood Bank, a trusted platform committed to
              saving lives by connecting blood donors with those in need. Our
              mission is to make blood donation simple, accessible, and
              impactful for everyone. By registering with us, you become part of
              a life-saving network that supports patients during emergencies,
              surgeries, and critical medical treatments.{" "}
            </p>
            <p className="text-sm font-semibold text-gray-700">
              Through our user-friendly system, you can easily find nearby blood
              donation camps, schedule appointments, and stay updated on
              upcoming events. Whether you’re a first-time donor or a regular
              contributor, your participation helps ensure that no one suffers
              due to a shortage of blood.
            </p>
            <p className="text-sm font-semibold text-gray-700">
              Together, we can build a compassionate community that values
              humanity and generosity. Join Wasan Blood Bank today—because every
              drop counts, and your contribution can bring hope, health, and
              life to someone in need. Donate blood, save lives, and inspire
              others to do the same.
            </p>

            {/*  <Link href="/register">
              <Button className="w-full">Sign Up to get started</Button>
            </Link> */}
          </div>
        </div>

        <div className="flex  w-full">
          <img
            className="object-contain h-96"
            /* src={"https://shey-blood-donations-n.vercel.app/hero.png"} */
            src="home-banner.png"
          />
        </div>
      </div>
    </div>
  );
}

export default Homepage;
