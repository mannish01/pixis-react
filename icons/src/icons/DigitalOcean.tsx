import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const DigitalOcean = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="12" y="0" width="8" height="1"/>
  <rect x="9" y="1" width="14" height="1"/>
  <rect x="7" y="2" width="18" height="1"/>
  <rect x="6" y="3" width="20" height="1"/>
  <rect x="5" y="4" width="22" height="1"/>
  <rect x="4" y="5" width="24" height="1"/>
  <rect x="3" y="6" width="11" height="1"/>
  <rect x="18" y="6" width="11" height="1"/>
  <rect x="2" y="7" width="9" height="1"/>
  <rect x="21" y="7" width="9" height="1"/>
  <rect x="2" y="8" width="8" height="1"/>
  <rect x="22" y="8" width="8" height="1"/>
  <rect x="1" y="9" width="8" height="1"/>
  <rect x="23" y="9" width="8" height="1"/>
  <rect x="1" y="10" width="7" height="1"/>
  <rect x="24" y="10" width="7" height="1"/>
  <rect x="1" y="11" width="6" height="1"/>
  <rect x="25" y="11" width="6" height="1"/>
  <rect x="0" y="12" width="7" height="1"/>
  <rect x="25" y="12" width="7" height="1"/>
  <rect x="0" y="13" width="7" height="1"/>
  <rect x="25" y="13" width="7" height="1"/>
  <rect x="0" y="14" width="6" height="1"/>
  <rect x="26" y="14" width="6" height="1"/>
  <rect x="0" y="15" width="6" height="1"/>
  <rect x="26" y="15" width="6" height="1"/>
  <rect x="26" y="16" width="6" height="1"/>
  <rect x="26" y="17" width="6" height="1"/>
  <rect x="25" y="18" width="7" height="1"/>
  <rect x="25" y="19" width="7" height="1"/>
  <rect x="10" y="20" width="6" height="1"/>
  <rect x="25" y="20" width="6" height="1"/>
  <rect x="10" y="21" width="6" height="1"/>
  <rect x="24" y="21" width="7" height="1"/>
  <rect x="1" y="22" width="4" height="1"/>
  <rect x="10" y="22" width="6" height="1"/>
  <rect x="23" y="22" width="8" height="1"/>
  <rect x="1" y="23" width="4" height="1"/>
  <rect x="10" y="23" width="6" height="1"/>
  <rect x="22" y="23" width="8" height="1"/>
  <rect x="1" y="24" width="4" height="1"/>
  <rect x="10" y="24" width="6" height="1"/>
  <rect x="21" y="24" width="9" height="1"/>
  <rect x="1" y="25" width="4" height="1"/>
  <rect x="10" y="25" width="6" height="1"/>
  <rect x="18" y="25" width="11" height="1"/>
  <rect x="5" y="26" width="5" height="1"/>
  <rect x="16" y="26" width="12" height="1"/>
  <rect x="5" y="27" width="5" height="1"/>
  <rect x="16" y="27" width="11" height="1"/>
  <rect x="5" y="28" width="5" height="1"/>
  <rect x="16" y="28" width="10" height="1"/>
  <rect x="5" y="29" width="5" height="1"/>
  <rect x="16" y="29" width="9" height="1"/>
  <rect x="5" y="30" width="4" height="1"/>
  <rect x="16" y="30" width="7" height="1"/>
  <rect x="16" y="31" width="4" height="1"/>
  </svg>
);

DigitalOcean.displayName = "DigitalOcean";
