import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "horizontal" | "vertical" | "icon" | "white";
  className?: string;
}

/**
 * PlumberPro mark: a shield (trust/licensing) containing a faucet silhouette
 * with a single water drop falling from the spout (the service itself).
 * Flat, two-color, scalable — reads clearly from 20px favicon to full wordmark.
 */
export function LogoIcon({ white = false, className }: { white?: boolean; className?: string }) {
  const shieldColor = white ? "#FFFFFF" : "#0066FF";
  const dropColor = white ? "#FFFFFF" : "#00C853";
  const faucetColor = white ? "#0066FF" : "#FFFFFF";

  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("size-8", className)}
      role="img"
      aria-label="PlumberPro logo"
    >
      <path
        d="M24 2 L44 9 V22 C44 33.5 35.8 43 24 46 C12.2 43 4 33.5 4 22 V9 Z"
        fill={shieldColor}
        opacity={white ? 0.15 : 1}
      />
      <path
        d="M24 2 L44 9 V22 C44 33.5 35.8 43 24 46 C12.2 43 4 33.5 4 22 V9 Z"
        fill="none"
        stroke={shieldColor}
        strokeWidth="2"
      />
      {/* Faucet silhouette */}
      <path
        d="M15 17 h9 a3 3 0 0 1 3 3 v2 h4 a2 2 0 0 1 2 2 v1.5 h-2.5 V24 a1 1 0 0 0 -1 -1 H17 v2 h-2.4 Z"
        fill={faucetColor}
      />
      <rect x="14.6" y="16" width="2.6" height="10" rx="1" fill={faucetColor} />
      {/* Water drop */}
      <path
        d="M24 27 C26.5 30.2 27.6 32.2 27.6 34 A3.6 3.6 0 1 1 20.4 34 C20.4 32.2 21.5 30.2 24 27 Z"
        fill={dropColor}
      />
    </svg>
  );
}

export function Logo({ variant = "horizontal", className }: LogoProps) {
  const isWhite = variant === "white";
  const textColor = isWhite ? "text-white" : "text-ink";

  if (variant === "icon") {
    return <LogoIcon className={className} />;
  }

  if (variant === "vertical") {
    return (
      <div className={cn("flex flex-col items-center gap-1.5", className)}>
        <LogoIcon white={isWhite} className="size-10" />
        <span className={cn("text-lg font-extrabold tracking-tight", textColor)}>
          Plumber<span className="text-primary">Pro</span>
        </span>
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <LogoIcon white={isWhite} />
      <span className={cn("text-xl font-extrabold tracking-tight", textColor)}>
        Plumber<span className={isWhite ? "text-white/70" : "text-primary"}>Pro</span>
      </span>
    </div>
  );
}
