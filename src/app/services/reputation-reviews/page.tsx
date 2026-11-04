import { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailView from "@/components/ServiceDetailView";
import { servicesData } from "@/data/servicesData";

const service = servicesData.find((s) => s.slug === "reputation-reviews")!;

export const metadata: Metadata = {
  title: "Reputation Audits and Review-Response Frameworks",
  description:
    "Read how the company is described in the places you choose, and write responses that leave legitimate criticism visible.",
};

export default function ReputationReviewsPage() {
  if (!service) return notFound();
  return <ServiceDetailView service={service} />;
}
