import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Uber = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="11" width="2" height="1"/>
  <rect x="7" y="11" width="1" height="1"/>
  <rect x="10" y="11" width="1" height="1"/>
  <rect x="0" y="12" width="2" height="1"/>
  <rect x="7" y="12" width="1" height="1"/>
  <rect x="10" y="12" width="1" height="1"/>
  <rect x="0" y="13" width="2" height="1"/>
  <rect x="7" y="13" width="1" height="1"/>
  <rect x="10" y="13" width="1" height="1"/>
  <rect x="13" y="13" width="2" height="1"/>
  <rect x="22" y="13" width="2" height="1"/>
  <rect x="31" y="13" width="1" height="1"/>
  <rect x="0" y="14" width="2" height="1"/>
  <rect x="7" y="14" width="1" height="1"/>
  <rect x="10" y="14" width="7" height="1"/>
  <rect x="20" y="14" width="6" height="1"/>
  <rect x="28" y="14" width="4" height="1"/>
  <rect x="0" y="15" width="2" height="1"/>
  <rect x="7" y="15" width="1" height="1"/>
  <rect x="10" y="15" width="2" height="1"/>
  <rect x="16" y="15" width="2" height="1"/>
  <rect x="20" y="15" width="1" height="1"/>
  <rect x="25" y="15" width="2" height="1"/>
  <rect x="28" y="15" width="2" height="1"/>
  <rect x="0" y="16" width="2" height="1"/>
  <rect x="7" y="16" width="1" height="1"/>
  <rect x="10" y="16" width="2" height="1"/>
  <rect x="17" y="16" width="1" height="1"/>
  <rect x="19" y="16" width="2" height="1"/>
  <rect x="25" y="16" width="2" height="1"/>
  <rect x="28" y="16" width="2" height="1"/>
  <rect x="0" y="17" width="2" height="1"/>
  <rect x="7" y="17" width="1" height="1"/>
  <rect x="10" y="17" width="1" height="1"/>
  <rect x="17" y="17" width="1" height="1"/>
  <rect x="19" y="17" width="8" height="1"/>
  <rect x="28" y="17" width="2" height="1"/>
  <rect x="0" y="18" width="2" height="1"/>
  <rect x="6" y="18" width="2" height="1"/>
  <rect x="10" y="18" width="2" height="1"/>
  <rect x="16" y="18" width="2" height="1"/>
  <rect x="19" y="18" width="2" height="1"/>
  <rect x="28" y="18" width="2" height="1"/>
  <rect x="1" y="19" width="2" height="1"/>
  <rect x="6" y="19" width="2" height="1"/>
  <rect x="10" y="19" width="3" height="1"/>
  <rect x="16" y="19" width="2" height="1"/>
  <rect x="20" y="19" width="2" height="1"/>
  <rect x="25" y="19" width="1" height="1"/>
  <rect x="28" y="19" width="2" height="1"/>
  <rect x="1" y="20" width="7" height="1"/>
  <rect x="10" y="20" width="7" height="1"/>
  <rect x="21" y="20" width="5" height="1"/>
  <rect x="28" y="20" width="2" height="1"/>
  </svg>
);

Uber.displayName = "Uber";
