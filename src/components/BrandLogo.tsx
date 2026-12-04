import React from "react";

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = "h-9 w-9" }) => {
  const baseUrl = import.meta.env.BASE_URL || "/";
  const iconSrc = `${baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`}amroldrop-icon.png`;

  return (
    <img
      src={iconSrc}
      alt=""
      aria-hidden="true"
      className={`${className} rounded-xl object-contain`}
    />
  );
};
