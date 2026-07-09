const OrangeDecor = ({
  variant = "both",
}: {
  variant?: "left" | "right" | "both";
}) => {
  return (
    <>
      {(variant === "left" || variant === "both") && (
        <div className="pointer-events-none absolute bottom-0 left-0 z-[-1] opacity-60">
          <svg
            width="180"
            height="260"
            viewBox="0 0 180 260"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              opacity="0.28"
              x="-110"
              y="216"
              width="132"
              height="330"
              rx="3"
              transform="rotate(-128 -110 216)"
              fill="#f97316"
            />
            <rect
              opacity="0.22"
              x="-78"
              y="120"
              width="42"
              height="300"
              rx="3"
              transform="rotate(-128 -78 120)"
              fill="#f97316"
            />
          </svg>
        </div>
      )}

      {(variant === "right" || variant === "both") && (
        <div className="pointer-events-none absolute top-10 right-0 z-[-1] opacity-50">
          <svg
            width="130"
            height="180"
            viewBox="0 0 130 180"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              opacity="0.35"
              cx="112"
              cy="58"
              r="70"
              fill="#f97316"
            />
            <circle
              opacity="0.35"
              cx="66"
              cy="126"
              r="42"
              stroke="#f97316"
            />
          </svg>
        </div>
      )}
    </>
  );
};

export default OrangeDecor;
