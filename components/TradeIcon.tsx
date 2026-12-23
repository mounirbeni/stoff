import { AirVent, Bath, BrickWall, DoorOpen, Droplets, Fence, Grid3x3, Hammer, PaintRoller, Waves, Wrench, Zap, type LucideProps } from "lucide-react";

const MAP = {
  plumbing: Droplets, electricity: Zap, zellige: Grid3x3, tadelakt: Bath, carpentry: DoorOpen,
  painting: PaintRoller, masonry: BrickWall, ironwork: Fence, ac: AirVent, general: Wrench, renovation: Hammer, pool: Waves,
} as const;

export default function TradeIcon({ trade, ...props }: { trade: string } & LucideProps) {
  const Icon = MAP[trade as keyof typeof MAP] ?? Wrench;
  return <Icon strokeWidth={1.6} {...props} />;
}
