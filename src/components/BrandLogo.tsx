import React from "react";

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = "h-9 w-9" }) => {
  return (
    <img
      src="./amroldrop-icon.png"
      alt=""
      aria-hidden="true"
      className={`${className} rounded-xl object-contain`}
    />
  );
};
