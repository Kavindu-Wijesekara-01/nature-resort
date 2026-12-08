import Image from "next/image";
import { AvailabilityForm } from "@/components/forms/availability-form";

export function CtaBand({
  title,
  description,
  image,
  alt,
  position = "50% 50%",
}: {
  title: string;
  description?: string;
  image: string;
  alt: string;
  position?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-obsidian py-16 text-ivory sm:py-20 lg:py-24">
      <Image
        src={image}
        alt={alt}
        fill
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 bg-obsidian/75" />
      <div className="container-page relative">
        <div className="max-w-2xl">
          <h2 className="h2 text-ivory">{title}</h2>
          {description && <p className="mt-4 text-base leading-relaxed text-ivory/80 sm:text-lg">{description}</p>}
        </div>
        <AvailabilityForm className="mt-8 max-w-4xl" />
      </div>
    </section>
  );
}
