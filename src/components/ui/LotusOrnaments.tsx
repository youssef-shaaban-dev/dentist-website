import React from "react";

interface LotusCornerOrnamentsProps {
  idPrefix: string;
  sizeClassName?: string;
  insetClassName?: string;
  opacityClassName?: string;
}

const CORNER_POSITIONS = [
  "top-2 left-2 sm:top-3 sm:left-3",
  "top-2 right-2 sm:top-3 sm:right-3 -scale-x-100",
  "bottom-2 left-2 sm:bottom-3 sm:left-3 -scale-y-100",
  "bottom-2 right-2 sm:bottom-3 sm:right-3 scale-[-1]",
];

export function LotusCornerOrnaments({
  idPrefix,
  sizeClassName = "w-9 h-9 sm:w-12 sm:h-12",
  insetClassName,
  opacityClassName = "opacity-85",
}: LotusCornerOrnamentsProps) {
  const positions = insetClassName
    ? [
        insetClassName.replace("{v}", "top").replace("{h}", "left"),
        `${insetClassName.replace("{v}", "top").replace("{h}", "right")} -scale-x-100`,
        `${insetClassName.replace("{v}", "bottom").replace("{h}", "left")} -scale-y-100`,
        `${insetClassName.replace("{v}", "bottom").replace("{h}", "right")} scale-[-1]`,
      ]
    : CORNER_POSITIONS;

  return (
    <>
      {positions.map((pos, idx) => (
        <svg
          key={idx}
          aria-hidden="true"
          viewBox="0 0 64 64"
          className={`absolute ${pos} ${sizeClassName} ${opacityClassName} pointer-events-none`}
        >
          <defs>
            <linearGradient
              id={`${idPrefix}-lotus-${idx}`}
              x1="0"
              y1="0"
              x2="1"
              y2="1"
            >
              <stop offset="0%" stopColor="#FFF2B2" />
              <stop offset="45%" stopColor="#DFBF57" />
              <stop offset="100%" stopColor="#8C5D11" />
            </linearGradient>
          </defs>
          <path
            d="M 0,0 C 24,0 38,9 41,24 C 26,21 15,14 0,0 Z"
            fill={`url(#${idPrefix}-lotus-${idx})`}
          />
          <path
            d="M 0,0 C 0,24 9,38 24,41 C 21,26 14,15 0,0 Z"
            fill={`url(#${idPrefix}-lotus-${idx})`}
          />
          <path
            d="M 0,0 C 15,12 24,20 27,27 C 19,24 11,15 0,0 Z"
            fill="#FFF5C8"
            opacity="0.78"
          />
        </svg>
      ))}
    </>
  );
}

export function TiltedLotusCrest({
  className = "w-11 h-8 text-[#DFBF57]",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 44"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M12 18 C20 15 28 16 34 21 C26 24 18 22 12 18 Z"
        fill="#DFBF57"
        fillOpacity="0.24"
      />
      <path d="M15 10 C23 11 30 14 35 20" />
      <path d="M14 26 C22 26 29 24 35 21" />
      <path d="M18 14 L29 19 M18 22 L29 20" />
      <path d="M35 21 C43 21 48 25 47 32" strokeWidth="2.4" />
    </svg>
  );
}
