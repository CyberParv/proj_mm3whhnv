import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-3xl md:text-5xl font-semibold">
        Page not found
      </h1>
      <p className="mt-4 text-sm text-[#6B6B6B]">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Button
        className="mt-6 rounded-full px-8 py-4 font-medium tracking-wide uppercase text-sm"
        asChild
      >
        <a href="/">Return Home</a>
      </Button>
    </div>
  );
}
