"use client";
import { useSearchParams } from "next/navigation";
import EnquiryForm from "@/components/EnquiryForm";

export default function BookingClient() {
  const sp = useSearchParams();
  return <EnquiryForm mode="booking" initialService={sp.get("service") ?? undefined} initialType={sp.get("type") ?? undefined} />;
}
