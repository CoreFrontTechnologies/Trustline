import { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailView from "@/components/ServiceDetailView";
import { servicesData } from "@/data/servicesData";

const service = servicesData.find((s) => s.slug === "message-monitoring")!;

export const metadata: Metadata = {
  title: "Monitoring and Message Consistency",
  description:
    "Watch the sources you choose and check that new messages still match the approved account.",
};

export default function MessageMonitoringPage() {
  if (!service) return notFound();
  return <ServiceDetailView service={service} />;
}
