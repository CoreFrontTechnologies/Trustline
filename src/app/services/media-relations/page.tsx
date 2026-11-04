import { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailView from "@/components/ServiceDetailView";
import { servicesData } from "@/data/servicesData";

const service = servicesData.find((s) => s.slug === "media-relations")!;

export const metadata: Metadata = {
  title: "Media Relations and Founder Positioning",
  description:
    "Prepare a press narrative, a media list by beat, and the materials a spokesperson needs before any outreach.",
};

export default function MediaRelationsPage() {
  if (!service) return notFound();
  return <ServiceDetailView service={service} />;
}
