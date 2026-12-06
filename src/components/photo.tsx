import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Image as ImageData } from "@/lib/data/types";

/** Imagen que llena su contenedor (que debe ser `relative` con tamaño). Sin foto, muestra un recuadro de marca. */
export function Photo({
  image,
  sizes,
  label = "Foto pendiente",
  priority,
  className,
}: {
  image?: ImageData;
  sizes: string;
  label?: string;
  priority?: boolean;
  className?: string;
}) {
  if (image) {
    return <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} className={cn("object-cover", className)} />;
  }
  return (
    // Decorativo: sin foto no hay información que anunciar.
    <div aria-hidden className={cn("absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-petroleum to-primary text-primary-foreground/80", className)}>
      <ImageIcon className="size-8" />
      <span className="text-xs tracking-wide uppercase">{label}</span>
    </div>
  );
}
