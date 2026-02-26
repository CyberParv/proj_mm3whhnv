"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-3xl md:text-5xl font-semibold">
        Something went wrong
      </h1>
      <p className="mt-4 text-sm text-[#6B6B6B]">
        We&apos;re having trouble loading this page. Please try again.
      </p>
      <Button
        className="mt-6 rounded-full px-8 py-4 font-medium tracking-wide uppercase text-sm"
        onClick={reset}
      >
        Try Again
      </Button>
    </div>
  );
}
