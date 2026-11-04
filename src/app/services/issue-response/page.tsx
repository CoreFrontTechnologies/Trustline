import { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailView from "@/components/ServiceDetailView";
import { servicesData } from "@/data/servicesData";

const service = servicesData.find((s) => s.slug === "issue-response")!;

export const metadata: Metadata = {
  title: "Issue Management and Response Planning",
  description:
    "Prepare who speaks, what is known, and what the company will not claim when a question is difficult.",
};

export default function IssueResponsePage() {
  if (!service) return notFound();
  return <ServiceDetailView service={service} />;
}
