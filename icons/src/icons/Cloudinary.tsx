import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Cloudinary = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    width={size}
    height={size}
    fill="currentColor"
    color={color}
    shapeRendering="crispEdges"
    {...props}
  >
    <rect x="11" y="6" width="9" height="1"/>
  <rect x="10" y="7" width="12" height="1"/>
  <rect x="8" y="8" width="4" height="1"/>
  <rect x="20" y="8" width="3" height="1"/>
  <rect x="8" y="9" width="2" height="1"/>
  <rect x="21" y="9" width="3" height="1"/>
  <rect x="7" y="10" width="2" height="1"/>
  <rect x="22" y="10" width="3" height="1"/>
  <rect x="5" y="11" width="4" height="1"/>
  <rect x="23" y="11" width="2" height="1"/>
  <rect x="3" y="12" width="5" height="1"/>
  <rect x="24" y="12" width="2" height="1"/>
  <rect x="2" y="13" width="3" height="1"/>
  <rect x="24" y="13" width="4" height="1"/>
  <rect x="1" y="14" width="3" height="1"/>
  <rect x="24" y="14" width="5" height="1"/>
  <rect x="1" y="15" width="2" height="1"/>
  <rect x="9" y="15" width="1" height="1"/>
  <rect x="27" y="15" width="3" height="1"/>
  <rect x="0" y="16" width="3" height="1"/>
  <rect x="8" y="16" width="3" height="1"/>
  <rect x="29" y="16" width="2" height="1"/>
  <rect x="0" y="17" width="2" height="1"/>
  <rect x="7" y="17" width="5" height="1"/>
  <rect x="15" y="17" width="2" height="1"/>
  <rect x="29" y="17" width="3" height="1"/>
  <rect x="0" y="18" width="2" height="1"/>
  <rect x="7" y="18" width="5" height="1"/>
  <rect x="14" y="18" width="4" height="1"/>
  <rect x="30" y="18" width="2" height="1"/>
  <rect x="0" y="19" width="2" height="1"/>
  <rect x="7" y="19" width="4" height="1"/>
  <rect x="13" y="19" width="5" height="1"/>
  <rect x="21" y="19" width="3" height="1"/>
  <rect x="30" y="19" width="2" height="1"/>
  <rect x="0" y="20" width="2" height="1"/>
  <rect x="7" y="20" width="4" height="1"/>
  <rect x="14" y="20" width="4" height="1"/>
  <rect x="20" y="20" width="5" height="1"/>
  <rect x="30" y="20" width="2" height="1"/>
  <rect x="0" y="21" width="3" height="1"/>
  <rect x="7" y="21" width="4" height="1"/>
  <rect x="14" y="21" width="4" height="1"/>
  <rect x="20" y="21" width="5" height="1"/>
  <rect x="30" y="21" width="2" height="1"/>
  <rect x="1" y="22" width="2" height="1"/>
  <rect x="7" y="22" width="4" height="1"/>
  <rect x="14" y="22" width="4" height="1"/>
  <rect x="20" y="22" width="5" height="1"/>
  <rect x="29" y="22" width="2" height="1"/>
  <rect x="2" y="23" width="2" height="1"/>
  <rect x="7" y="23" width="4" height="1"/>
  <rect x="14" y="23" width="4" height="1"/>
  <rect x="20" y="23" width="5" height="1"/>
  <rect x="28" y="23" width="3" height="1"/>
  <rect x="2" y="24" width="3" height="1"/>
  <rect x="7" y="24" width="4" height="1"/>
  <rect x="14" y="24" width="4" height="1"/>
  <rect x="20" y="24" width="5" height="1"/>
  <rect x="27" y="24" width="3" height="1"/>
  <rect x="4" y="25" width="1" height="1"/>
  <rect x="7" y="25" width="5" height="1"/>
  <rect x="14" y="25" width="4" height="1"/>
  <rect x="20" y="25" width="5" height="1"/>
  <rect x="27" y="25" width="2" height="1"/>
  </svg>
);

Cloudinary.displayName = "Cloudinary";
