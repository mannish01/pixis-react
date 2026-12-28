import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Unsplash = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="10" y="0" width="12" height="1"/>
  <rect x="10" y="1" width="12" height="1"/>
  <rect x="10" y="2" width="12" height="1"/>
  <rect x="10" y="3" width="12" height="1"/>
  <rect x="10" y="4" width="12" height="1"/>
  <rect x="10" y="5" width="12" height="1"/>
  <rect x="10" y="6" width="12" height="1"/>
  <rect x="10" y="7" width="12" height="1"/>
  <rect x="10" y="8" width="12" height="1"/>
  <rect x="0" y="14" width="10" height="1"/>
  <rect x="22" y="14" width="10" height="1"/>
  <rect x="0" y="15" width="10" height="1"/>
  <rect x="22" y="15" width="10" height="1"/>
  <rect x="0" y="16" width="10" height="1"/>
  <rect x="22" y="16" width="10" height="1"/>
  <rect x="0" y="17" width="10" height="1"/>
  <rect x="22" y="17" width="10" height="1"/>
  <rect x="0" y="18" width="10" height="1"/>
  <rect x="22" y="18" width="10" height="1"/>
  <rect x="0" y="19" width="10" height="1"/>
  <rect x="22" y="19" width="10" height="1"/>
  <rect x="0" y="20" width="10" height="1"/>
  <rect x="22" y="20" width="10" height="1"/>
  <rect x="0" y="21" width="10" height="1"/>
  <rect x="22" y="21" width="10" height="1"/>
  <rect x="0" y="22" width="10" height="1"/>
  <rect x="22" y="22" width="10" height="1"/>
  <rect x="0" y="23" width="32" height="1"/>
  <rect x="0" y="24" width="32" height="1"/>
  <rect x="0" y="25" width="32" height="1"/>
  <rect x="0" y="26" width="32" height="1"/>
  <rect x="0" y="27" width="32" height="1"/>
  <rect x="0" y="28" width="32" height="1"/>
  <rect x="0" y="29" width="32" height="1"/>
  <rect x="0" y="30" width="32" height="1"/>
  <rect x="0" y="31" width="32" height="1"/>
  </svg>
);

Unsplash.displayName = "Unsplash";
