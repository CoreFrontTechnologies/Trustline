import { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailView from "@/components/ServiceDetailView";
import { servicesData } from "@/data/servicesData";

const service = servicesData.find((s) => s.slug === "employer-communications")!;

export const metadata: Metadata = {
  title: "Employer-Reputation Communications",
  description:
    "Align what the company says as an employer with the job it can support and with its other public messages.",
};

export default function EmployerCommunicationsPage() {
  if (!service) return notFound();
  return <ServiceDetailView service={service} />;
}
