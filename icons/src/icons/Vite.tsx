import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Vite = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="6" y="1" width="21" height="1"/>
  <rect x="6" y="2" width="21" height="1"/>
  <rect x="5" y="3" width="21" height="1"/>
  <rect x="4" y="4" width="22" height="1"/>
  <rect x="3" y="5" width="22" height="1"/>
  <rect x="3" y="6" width="21" height="1"/>
  <rect x="2" y="7" width="21" height="1"/>
  <rect x="1" y="8" width="22" height="1"/>
  <rect x="1" y="9" width="21" height="1"/>
  <rect x="0" y="10" width="22" height="1"/>
  <rect x="11" y="11" width="20" height="1"/>
  <rect x="11" y="12" width="21" height="1"/>
  <rect x="11" y="13" width="20" height="1"/>
  <rect x="11" y="14" width="19" height="1"/>
  <rect x="10" y="15" width="20" height="1"/>
  <rect x="9" y="16" width="20" height="1"/>
  <rect x="9" y="17" width="19" height="1"/>
  <rect x="8" y="18" width="19" height="1"/>
  <rect x="7" y="19" width="19" height="1"/>
  <rect x="6" y="20" width="20" height="1"/>
  <rect x="6" y="21" width="19" height="1"/>
  <rect x="16" y="22" width="8" height="1"/>
  <rect x="16" y="23" width="7" height="1"/>
  <rect x="16" y="24" width="6" height="1"/>
  <rect x="16" y="25" width="6" height="1"/>
  <rect x="16" y="26" width="5" height="1"/>
  <rect x="16" y="27" width="4" height="1"/>
  <rect x="16" y="28" width="3" height="1"/>
  <rect x="16" y="29" width="3" height="1"/>
  <rect x="16" y="30" width="2" height="1"/>
  </svg>
);

Vite.displayName = "Vite";
