import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { CtaBand } from "@/components/sections/cta-band";
import { PageBanner } from "@/components/sections/page-banner";
import { Section } from "@/components/ui/section";
import { gallery, pic } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description: `${gallery.length} photographs of the rooms, bathrooms, garden and breakfast at The Nature Resort, Dambulla.`,
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        crumb="Gallery"
        title="Gallery"
        description={`${gallery.length} photographs of the rooms, garden and dining pavilion.`}
        image={pic(1).src}
        alt={pic(1).alt}
        position="50% 55%"
      />
      <Section>
        <GalleryGrid filters />
      </Section>
      <CtaBand title="Check availability" image={pic(82).src} alt={pic(82).alt} />
    </>
  );
}
