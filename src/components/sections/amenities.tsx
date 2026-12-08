import { BellRing, Bike, CarFront, Coffee, ConciergeBell, PawPrint, Plane, Trees, type LucideIcon } from "lucide-react";
import { amenities } from "@/data/site";

const icons: Record<(typeof amenities)[number]["icon"], LucideIcon> = {
  trees: Trees,
  coffee: Coffee,
  parking: CarFront,
  plane: Plane,
  bike: Bike,
  concierge: ConciergeBell,
  paw: PawPrint,
  service: BellRing,
};

export function Amenities() {
  return (
    <ul className="grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {amenities.map((item) => {
        const Icon = icons[item.icon];
        return (
          <li key={item.title} className="bg-surface p-6">
            <Icon size={22} strokeWidth={1.5} className="text-bronze" aria-hidden="true" />
            <h3 className="mt-4 font-display text-lg">{item.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.text}</p>
          </li>
        );
      })}
    </ul>
  );
}
