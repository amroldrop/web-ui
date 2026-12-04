import React from "react";

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = "h-9 w-9" }) => {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="10"
        className="fill-cobalt/10 stroke-cobalt/35"
        strokeWidth="1.5"
      />
      <path
        d="M20 8.5C20 8.5 12.5 16.4 12.5 22.1C12.5 26.24 15.86 29.6 20 29.6C24.14 29.6 27.5 26.24 27.5 22.1C27.5 16.4 20 8.5 20 8.5Z"
        className="fill-cobalt/15 stroke-cobalt"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 21.6L19 18.6M24 23.2L21 26.2"
        className="stroke-mint"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M17.5 20.1L22.5 24.7"
        className="stroke-ink"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
};
