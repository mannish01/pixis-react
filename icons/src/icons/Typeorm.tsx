import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Typeorm = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="3" y="2" width="4" height="1"/>
  <rect x="25" y="2" width="4" height="1"/>
  <rect x="2" y="3" width="4" height="1"/>
  <rect x="27" y="3" width="3" height="1"/>
  <rect x="2" y="4" width="2" height="1"/>
  <rect x="28" y="4" width="2" height="1"/>
  <rect x="2" y="5" width="2" height="1"/>
  <rect x="28" y="5" width="2" height="1"/>
  <rect x="2" y="6" width="2" height="1"/>
  <rect x="28" y="6" width="2" height="1"/>
  <rect x="2" y="7" width="2" height="1"/>
  <rect x="28" y="7" width="2" height="1"/>
  <rect x="2" y="8" width="2" height="1"/>
  <rect x="28" y="8" width="2" height="1"/>
  <rect x="2" y="9" width="2" height="1"/>
  <rect x="28" y="9" width="2" height="1"/>
  <rect x="2" y="10" width="2" height="1"/>
  <rect x="21" y="10" width="1" height="1"/>
  <rect x="28" y="10" width="2" height="1"/>
  <rect x="2" y="11" width="2" height="1"/>
  <rect x="28" y="11" width="2" height="1"/>
  <rect x="2" y="12" width="2" height="1"/>
  <rect x="28" y="12" width="2" height="1"/>
  <rect x="2" y="13" width="2" height="1"/>
  <rect x="28" y="13" width="2" height="1"/>
  <rect x="1" y="14" width="3" height="1"/>
  <rect x="28" y="14" width="3" height="1"/>
  <rect x="0" y="15" width="3" height="1"/>
  <rect x="29" y="15" width="3" height="1"/>
  <rect x="0" y="16" width="3" height="1"/>
  <rect x="29" y="16" width="3" height="1"/>
  <rect x="1" y="17" width="3" height="1"/>
  <rect x="28" y="17" width="3" height="1"/>
  <rect x="2" y="18" width="2" height="1"/>
  <rect x="28" y="18" width="2" height="1"/>
  <rect x="2" y="19" width="2" height="1"/>
  <rect x="28" y="19" width="2" height="1"/>
  <rect x="2" y="20" width="2" height="1"/>
  <rect x="28" y="20" width="2" height="1"/>
  <rect x="2" y="21" width="2" height="1"/>
  <rect x="21" y="21" width="1" height="1"/>
  <rect x="28" y="21" width="2" height="1"/>
  <rect x="2" y="22" width="2" height="1"/>
  <rect x="28" y="22" width="2" height="1"/>
  <rect x="2" y="23" width="2" height="1"/>
  <rect x="28" y="23" width="2" height="1"/>
  <rect x="2" y="24" width="2" height="1"/>
  <rect x="28" y="24" width="2" height="1"/>
  <rect x="2" y="25" width="2" height="1"/>
  <rect x="28" y="25" width="2" height="1"/>
  <rect x="2" y="26" width="2" height="1"/>
  <rect x="28" y="26" width="2" height="1"/>
  <rect x="2" y="27" width="2" height="1"/>
  <rect x="28" y="27" width="2" height="1"/>
  <rect x="2" y="28" width="3" height="1"/>
  <rect x="26" y="28" width="4" height="1"/>
  <rect x="3" y="29" width="4" height="1"/>
  <rect x="25" y="29" width="4" height="1"/>
  <rect x="6" y="30" width="1" height="1"/>
  </svg>
);

Typeorm.displayName = "Typeorm";
