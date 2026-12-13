import {
  CalendarCheck,
  Fan,
  Flame,
  Monitor,
  Snowflake,
  Thermometer,
  ThermometerSun,
  Wind,
  Wrench,
  ShieldCheck,
  LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  "ac-repair": Fan,
  "ac-replacement": Snowflake,
  "ac-maintenance": CalendarCheck,
  "furnace-repair": Wrench,
  "furnace-replacement": Flame,
  "furnace-maintenance": ShieldCheck,
  "heat-pumps": ThermometerSun,
  "ductless-mini-splits": Monitor,
  thermostats: Thermometer,
  "indoor-air-quality": Wind,
  "maintenance-plans": CalendarCheck,
};

export default function ServiceIcon({
  slug,
  className = "h-6 w-6",
}: {
  slug: string;
  className?: string;
}) {
  const Icon = ICONS[slug] ?? Wrench;
  return <Icon className={className} aria-hidden="true" />;
}
