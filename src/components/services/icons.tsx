import type { ServiceKind } from "@/types";
import {
  Sparkles,
  Globe,
  LayoutDashboard,
  Palette,
  Gauge,
  Smartphone,
  Cpu,
  Wrench,
  ArrowRightLeft,
  Lightbulb,
  LayoutTemplate,
  ShoppingCart,
  Bug,
  type LucideProps,
} from "lucide-react";

/** Lucide icon resolver for each service kind — one icon per offering. */
export function ServiceIcon({ kind, size = 22, ...rest }: { kind: ServiceKind; size?: number } & LucideProps) {
  const props = { size, strokeWidth: 1.6, ...rest };
  switch (kind) {
    case "AI":       return <Sparkles        {...props} />;
    case "WEB":      return <Globe           {...props} />;
    case "DASH":     return <LayoutDashboard {...props} />;
    case "DESIGN":   return <Palette         {...props} />;
    case "LAND":     return <LayoutTemplate  {...props} />;
    case "ECOM":     return <ShoppingCart    {...props} />;
    case "BUG":      return <Bug             {...props} />;
    case "PERF":     return <Gauge           {...props} />;
    case "PWA":      return <Smartphone      {...props} />;
    case "ELECTRON": return <Cpu             {...props} />;
    case "COFOUND":  return <Lightbulb       {...props} />;
    case "RESCUE":   return <Wrench          {...props} />;
    case "MIGRATE":  return <ArrowRightLeft  {...props} />;
    default:         return <Sparkles        {...props} />;
  }
}
