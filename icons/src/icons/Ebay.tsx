import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Ebay = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="8" y="10" width="2" height="1"/>
  <rect x="8" y="11" width="2" height="1"/>
  <rect x="3" y="12" width="2" height="1"/>
  <rect x="8" y="12" width="2" height="1"/>
  <rect x="12" y="12" width="1" height="1"/>
  <rect x="19" y="12" width="2" height="1"/>
  <rect x="1" y="13" width="6" height="1"/>
  <rect x="8" y="13" width="7" height="1"/>
  <rect x="17" y="13" width="8" height="1"/>
  <rect x="30" y="13" width="2" height="1"/>
  <rect x="0" y="14" width="2" height="1"/>
  <rect x="6" y="14" width="4" height="1"/>
  <rect x="14" y="14" width="2" height="1"/>
  <rect x="17" y="14" width="1" height="1"/>
  <rect x="22" y="14" width="4" height="1"/>
  <rect x="29" y="14" width="2" height="1"/>
  <rect x="0" y="15" width="2" height="1"/>
  <rect x="6" y="15" width="4" height="1"/>
  <rect x="15" y="15" width="1" height="1"/>
  <rect x="19" y="15" width="7" height="1"/>
  <rect x="29" y="15" width="2" height="1"/>
  <rect x="0" y="16" width="10" height="1"/>
  <rect x="15" y="16" width="4" height="1"/>
  <rect x="22" y="16" width="2" height="1"/>
  <rect x="25" y="16" width="2" height="1"/>
  <rect x="28" y="16" width="2" height="1"/>
  <rect x="0" y="17" width="2" height="1"/>
  <rect x="8" y="17" width="2" height="1"/>
  <rect x="14" y="17" width="4" height="1"/>
  <rect x="22" y="17" width="2" height="1"/>
  <rect x="26" y="17" width="1" height="1"/>
  <rect x="28" y="17" width="2" height="1"/>
  <rect x="1" y="18" width="2" height="1"/>
  <rect x="6" y="18" width="5" height="1"/>
  <rect x="14" y="18" width="4" height="1"/>
  <rect x="21" y="18" width="3" height="1"/>
  <rect x="26" y="18" width="3" height="1"/>
  <rect x="2" y="19" width="4" height="1"/>
  <rect x="8" y="19" width="1" height="1"/>
  <rect x="11" y="19" width="3" height="1"/>
  <rect x="17" y="19" width="4" height="1"/>
  <rect x="23" y="19" width="1" height="1"/>
  <rect x="27" y="19" width="2" height="1"/>
  <rect x="26" y="20" width="2" height="1"/>
  <rect x="26" y="21" width="1" height="1"/>
  </svg>
);

Ebay.displayName = "Ebay";
