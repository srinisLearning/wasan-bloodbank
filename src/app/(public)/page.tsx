import React, { Suspense } from "react";
import { Button } from "@/components/ui/button";
import SignInButton from "./_components/signin-button";
import FAQAccordion from "./_components/faq-accordion";
import Testimonials from "./_components/testimonials";
import SocialCounter from "./_components/social-counter";
import Link from "next/link";
import { Droplet, Heart, ShieldPlus } from "lucide-react";

function Homepage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-primary/95 backdrop-blur sticky top-0 z-50 flex justify-between items-center px-6 md:px-20 py-4 shadow-sm">
        <h1 className="text-xl font-bold bg-white text-primary px-4 py-2 cursor-pointer rounded-full shadow-sm hover:shadow-md transition">
          Wasan Blood Bank
        </h1>

        <div>
          <Suspense fallback={null}>
            <SignInButton />
          </Suspense>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative px-6 md:px-20 py-12 md:py-20 lg:h-[85vh] flex items-center bg-gradient-to-br from-red-50 to-white overflow-hidden">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-red-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full z-10">
          <div className="flex flex-col gap-6 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-primary w-max text-sm font-semibold">
              <Droplet size={16} /> Save a Life Today
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
              Donate <span className="text-primary">Blood</span> <br />
              <span className="text-gray-900">Save Lives.</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Welcome to Wasan Blood Bank, a trusted platform committed to
              saving lives by connecting blood donors with those in need. Make
              blood donation simple, accessible, and impactful for everyone.
            </p>

            <div className="flex flex-wrap gap-4 mt-4">
              <Suspense fallback={null}>
                <SignInButton
                  title="Sign Up to Donate"
                  variant="default"
                  className="rounded-full px-8 h-11 text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                  forceFormType="register"
                />
              </Suspense>
              <Suspense fallback={null}>
                <SignInButton
                  title="Request Blood"
                  variant="outline"
                  className="rounded-full px-8 h-11 text-lg font-semibold border-primary text-primary hover:bg-primary/5 bg-white"
                  forceFormType="register"
                />
              </Suspense>
            </div>

            <div className="flex items-center gap-6 mt-6 text-sm font-medium text-gray-500">
              <div className="flex items-center gap-2">
                <ShieldPlus size={18} className="text-primary" /> Safe & Secure
              </div>
              <div className="flex items-center gap-2">
                <Heart size={18} className="text-primary" /> Quick Process
              </div>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end relative">
            <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full w-3/4 h-3/4 m-auto"></div>
            <img
              className="object-contain max-h-[500px] drop-shadow-2xl z-10 relative"
              src="home-banner.png"
              alt="Blood Donation Illustration"
            />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary mb-4">
            What Our Community Says
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Hear from our dedicated donors and the families whose lives were
            changed because of the generosity of others.
          </p>
        </div>
        <Testimonials />
      </section>

      {/* FAQs Section */}
      <section className="py-20 bg-gray-50 px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Everything you need to know about the donation process, safety, and
            how your contribution helps.
          </p>
        </div>
        <FAQAccordion />
      </section>

      {/* Impact Stats */}
      <SocialCounter />

      {/* Footer */}
      <footer className="bg-primary text-white py-8 text-center text-sm">
        <p>
          © {new Date().getFullYear()} Wasan Blood Bank. All rights reserved.
        </p>
        <p className="mt-2 text-white">
          Connecting generous donors with those in need to build a healthier
          community.
        </p>
      </footer>
    </div>
  );
}

export default Homepage;
