import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Junie = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="11" y="0" width="10" height="1"/>
  <rect x="11" y="1" width="10" height="1"/>
  <rect x="11" y="2" width="10" height="1"/>
  <rect x="11" y="3" width="10" height="1"/>
  <rect x="11" y="4" width="10" height="1"/>
  <rect x="11" y="5" width="10" height="1"/>
  <rect x="11" y="6" width="10" height="1"/>
  <rect x="11" y="7" width="10" height="1"/>
  <rect x="11" y="8" width="10" height="1"/>
  <rect x="11" y="9" width="10" height="1"/>
  <rect x="11" y="10" width="10" height="1"/>
  <rect x="0" y="11" width="11" height="1"/>
  <rect x="21" y="11" width="11" height="1"/>
  <rect x="0" y="12" width="11" height="1"/>
  <rect x="21" y="12" width="11" height="1"/>
  <rect x="0" y="13" width="11" height="1"/>
  <rect x="21" y="13" width="11" height="1"/>
  <rect x="0" y="14" width="11" height="1"/>
  <rect x="21" y="14" width="11" height="1"/>
  <rect x="0" y="15" width="11" height="1"/>
  <rect x="21" y="15" width="11" height="1"/>
  <rect x="0" y="16" width="11" height="1"/>
  <rect x="21" y="16" width="11" height="1"/>
  <rect x="0" y="17" width="11" height="1"/>
  <rect x="20" y="17" width="12" height="1"/>
  <rect x="0" y="18" width="11" height="1"/>
  <rect x="20" y="18" width="11" height="1"/>
  <rect x="0" y="19" width="11" height="1"/>
  <rect x="19" y="19" width="12" height="1"/>
  <rect x="0" y="20" width="11" height="1"/>
  <rect x="17" y="20" width="14" height="1"/>
  <rect x="11" y="21" width="20" height="1"/>
  <rect x="11" y="22" width="19" height="1"/>
  <rect x="11" y="23" width="19" height="1"/>
  <rect x="11" y="24" width="18" height="1"/>
  <rect x="11" y="25" width="18" height="1"/>
  <rect x="11" y="26" width="17" height="1"/>
  <rect x="11" y="27" width="16" height="1"/>
  <rect x="11" y="28" width="15" height="1"/>
  <rect x="11" y="29" width="13" height="1"/>
  <rect x="11" y="30" width="11" height="1"/>
  <rect x="11" y="31" width="7" height="1"/>
  </svg>
);

Junie.displayName = "Junie";
