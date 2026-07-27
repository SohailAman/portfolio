import type { ServiceKind } from "@/types";

/** Custom SVG icons keyed by Service.kind. Inline so no extra deps. */
export function ServiceIcon({ kind, size = 22 }: { kind: ServiceKind; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (kind) {
    case "AI":
      return (
        <svg {...common}>
          <path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M5 19l3-3M16 8l3-3" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case "WEB":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="14" rx="1" />
          <path d="M3 9h18M8 21h8M12 18v3" />
        </svg>
      );
    case "DASH":
      return (
        <svg {...common}>
          <path d="M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z" />
        </svg>
      );
    case "DESIGN":
      return (
        <svg {...common}>
          <path d="M4 4h16v6H4zM4 14h10v6H4zM18 14l3 6M18 18h-3" />
        </svg>
      );
    case "PERF":
      return (
        <svg {...common}>
          <path d="M3 12h4l3-7 4 14 3-7h4" />
        </svg>
      );
    case "PWA":
      return (
        <svg {...common}>
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path d="M9 8h6M9 12h6M9 16h4" />
        </svg>
      );
    case "ELECTRON":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" />
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-60 12 12)" />
        </svg>
      );
    case "RESCUE":
      return (
        <svg {...common}>
          <path d="M14 3l-4 4-3-3-4 4 6 6 9-9zM3 21h18" />
        </svg>
      );
    case "MIGRATE":
      return (
        <svg {...common}>
          <path d="M3 8h13M16 8l-3-3M16 8l-3 3M21 16H8M8 16l3 3M8 16l3-3" />
        </svg>
      );
    case "COFOUND":
      return (
        <svg {...common}>
          <path d="M9 21h6M10 17h4M12 3a6 6 0 0 0-3 11l1 3h4l1-3a6 6 0 0 0-3-11z" />
        </svg>
      );
    case "LAND":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="1" />
          <path d="M3 9h18M9 21V9" />
        </svg>
      );
    case "ECOM":
      return (
        <svg {...common}>
          <path d="M3 4h2l3 12h12l2-8H7" />
          <circle cx="10" cy="20" r="1" />
          <circle cx="18" cy="20" r="1" />
        </svg>
      );
    case "BUG":
      return (
        <svg {...common}>
          <path d="M8 2l1.5 2.5M16 2l-1.5 2.5M3 13h18M3 8h4M17 8h4M5 16l-2 4M19 16l2 4M9 5l-3 3M15 5l3 3" />
        </svg>
      );
    default:
      return null;
  }
}
