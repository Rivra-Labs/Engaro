import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventDetail, eventDetailProps } from "@/components/event-detail";
import { getEvent, getEvents } from "@/lib/data";

// Sitio estático: solo existen los eventos publicados al compilar; el resto da 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  const { upcoming, past } = await getEvents();
  return [...upcoming, ...past].map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/calendario/[slug]">): Promise<Metadata> {
  const e = await getEvent((await params).slug);
  return e ? { title: e.name, description: e.description?.slice(0, 160) } : {};
}

export default async function EventoPage({ params }: PageProps<"/calendario/[slug]">) {
  const e = await getEvent((await params).slug);
  if (!e) notFound();

  return <EventDetail {...eventDetailProps(e)} backHref="/calendario/" />;
}
