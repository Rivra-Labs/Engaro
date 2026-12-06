import type { Metadata } from "next";
import { MediaGallery } from "@/components/media-gallery";
import { getMedia } from "@/lib/data";
import { formatDate } from "@/lib/format";
import type { GalleryItem } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Galería",
  description: "Explora las carreras, entrenamientos y momentos que compartimos como club.",
};

export default async function GaleriaPage() {
  // Una sola fuente (getMedia) para filtros, mosaico y lightbox.
  const items: GalleryItem[] = (await getMedia()).map((m) => {
    const base = {
      id: m.id,
      eventSlug: m.event?.slug,
      eventName: m.event?.name,
      season: m.season,
      dateLabel: formatDate(`${m.date}T12:00:00-06:00`),
      credit: m.credit,
    };
    return m.type === "photo"
      ? { ...base, type: "image", alt: m.image.alt, src: m.image.src, width: m.image.width, height: m.image.height, thumbSrc: m.thumbnail }
      : { ...base, type: "video", provider: m.provider, videoId: m.youtubeId, alt: m.title, src: m.poster.src, width: m.poster.width, height: m.poster.height };
  });

  return (
    <MediaGallery
      title="Los kilómetros también se recuerdan."
      description="Explora las carreras, entrenamientos y momentos que compartimos como club."
      items={items}
    />
  );
}
