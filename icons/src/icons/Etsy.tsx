import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Etsy = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="0" width="26" height="1"/>
  <rect x="2" y="1" width="26" height="1"/>
  <rect x="4" y="2" width="24" height="1"/>
  <rect x="6" y="3" width="5" height="1"/>
  <rect x="24" y="3" width="4" height="1"/>
  <rect x="6" y="4" width="5" height="1"/>
  <rect x="25" y="4" width="3" height="1"/>
  <rect x="6" y="5" width="5" height="1"/>
  <rect x="25" y="5" width="3" height="1"/>
  <rect x="7" y="6" width="4" height="1"/>
  <rect x="25" y="6" width="3" height="1"/>
  <rect x="7" y="7" width="4" height="1"/>
  <rect x="26" y="7" width="2" height="1"/>
  <rect x="7" y="8" width="4" height="1"/>
  <rect x="26" y="8" width="2" height="1"/>
  <rect x="7" y="9" width="4" height="1"/>
  <rect x="7" y="10" width="4" height="1"/>
  <rect x="21" y="10" width="2" height="1"/>
  <rect x="7" y="11" width="4" height="1"/>
  <rect x="21" y="11" width="2" height="1"/>
  <rect x="7" y="12" width="4" height="1"/>
  <rect x="20" y="12" width="3" height="1"/>
  <rect x="7" y="13" width="4" height="1"/>
  <rect x="20" y="13" width="3" height="1"/>
  <rect x="7" y="14" width="4" height="1"/>
  <rect x="19" y="14" width="3" height="1"/>
  <rect x="7" y="15" width="15" height="1"/>
  <rect x="7" y="16" width="15" height="1"/>
  <rect x="7" y="17" width="4" height="1"/>
  <rect x="19" y="17" width="3" height="1"/>
  <rect x="7" y="18" width="4" height="1"/>
  <rect x="20" y="18" width="2" height="1"/>
  <rect x="7" y="19" width="4" height="1"/>
  <rect x="20" y="19" width="3" height="1"/>
  <rect x="7" y="20" width="4" height="1"/>
  <rect x="20" y="20" width="3" height="1"/>
  <rect x="7" y="21" width="4" height="1"/>
  <rect x="21" y="21" width="1" height="1"/>
  <rect x="7" y="22" width="4" height="1"/>
  <rect x="7" y="23" width="4" height="1"/>
  <rect x="28" y="23" width="2" height="1"/>
  <rect x="7" y="24" width="4" height="1"/>
  <rect x="28" y="24" width="2" height="1"/>
  <rect x="7" y="25" width="4" height="1"/>
  <rect x="27" y="25" width="3" height="1"/>
  <rect x="7" y="26" width="4" height="1"/>
  <rect x="27" y="26" width="2" height="1"/>
  <rect x="6" y="27" width="5" height="1"/>
  <rect x="26" y="27" width="3" height="1"/>
  <rect x="6" y="28" width="6" height="1"/>
  <rect x="25" y="28" width="4" height="1"/>
  <rect x="5" y="29" width="8" height="1"/>
  <rect x="23" y="29" width="6" height="1"/>
  <rect x="2" y="30" width="27" height="1"/>
  <rect x="2" y="31" width="27" height="1"/>
  </svg>
);

Etsy.displayName = "Etsy";
