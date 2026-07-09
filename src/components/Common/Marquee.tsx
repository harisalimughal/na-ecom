import type { CSSProperties, ReactNode } from "react";

type MarqueeProps = {
  children: ReactNode;
  speed?: number;
  pauseOnHover?: boolean;
  className?: string;
};

const Marquee = ({
  children,
  speed = 30,
  pauseOnHover = true,
  className = "",
}: MarqueeProps) => {
  const trackStyle: CSSProperties = { animationDuration: `${speed}s` };

  return (
    <div className="overflow-hidden">
      <div
        className={`marquee-track flex w-max ${className} ${
          pauseOnHover ? "" : "marquee-no-pause"
        }`}
        style={trackStyle}
      >
        <div className={`flex ${className}`}>{children}</div>
        <div className={`flex ${className}`} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Marquee;
