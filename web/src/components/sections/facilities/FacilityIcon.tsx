import React from "react";
import {
  ActivityIcon,
  AlertCircleIcon,
  BadgeCheckIcon,
  BookOpenIcon,
  BusIcon,
  CalculatorIcon,
  CameraIcon,
  CoffeeIcon,
  CpuIcon,
  DoorOpenIcon,
  DropletsIcon,
  DumbbellIcon,
  FlaskConicalIcon,
  GlobeIcon,
  HeartPulseIcon,
  LanguagesIcon,
  LaptopIcon,
  LayersIcon,
  LifeBuoyIcon,
  MapIcon,
  MessageCircleIcon,
  MonitorIcon,
  MusicIcon,
  PaletteIcon,
  ShieldCheckIcon,
  SmartphoneIcon,
  SparklesIcon,
  TheaterIcon,
  TrophyIcon,
  UtensilsIcon,
  WavesIcon,
} from "lucide-react";
import type { FacilityIconName } from "@/lib/facilities-data";

const MAP: Record<FacilityIconName, React.ComponentType<{ className?: string }>> = {
  monitor: MonitorIcon,
  flask: FlaskConicalIcon,
  laptop: LaptopIcon,
  "book-open": BookOpenIcon,
  calculator: CalculatorIcon,
  languages: LanguagesIcon,
  trophy: TrophyIcon,
  activity: ActivityIcon,
  waves: WavesIcon,
  dumbbell: DumbbellIcon,
  music: MusicIcon,
  sparkles: SparklesIcon,
  palette: PaletteIcon,
  theater: TheaterIcon,
  layers: LayersIcon,
  "heart-pulse": HeartPulseIcon,
  "message-circle": MessageCircleIcon,
  "life-buoy": LifeBuoyIcon,
  coffee: CoffeeIcon,
  utensils: UtensilsIcon,
  droplets: DropletsIcon,
  "shield-check": ShieldCheckIcon,
  camera: CameraIcon,
  "door-open": DoorOpenIcon,
  "badge-check": BadgeCheckIcon,
  "alert-circle": AlertCircleIcon,
  bus: BusIcon,
  map: MapIcon,
  smartphone: SmartphoneIcon,
  globe: GlobeIcon,
  cpu: CpuIcon,
};

export function FacilityIcon({
  name,
  className = "size-5",
}: {
  name: FacilityIconName;
  className?: string;
}) {
  const IconComp = MAP[name];
  return <IconComp className={className} />;
}
