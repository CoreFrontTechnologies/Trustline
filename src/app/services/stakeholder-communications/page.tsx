import { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailView from "@/components/ServiceDetailView";
import { servicesData } from "@/data/servicesData";

const service = servicesData.find((s) => s.slug === "stakeholder-communications")!;

export const metadata: Metadata = {
  title: "Corporate and Stakeholder Communications",
  description:
    "Prepare the notes leadership owes employees, customers, investors, or partners from one factual core.",
};

export default function StakeholderCommunicationsPage() {
  if (!service) return notFound();
  return <ServiceDetailView service={service} />;
}
