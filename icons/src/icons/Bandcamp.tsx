import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Bandcamp = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="10" y="7" width="22" height="1"/>
  <rect x="9" y="8" width="22" height="1"/>
  <rect x="9" y="9" width="22" height="1"/>
  <rect x="8" y="10" width="22" height="1"/>
  <rect x="7" y="11" width="23" height="1"/>
  <rect x="7" y="12" width="22" height="1"/>
  <rect x="6" y="13" width="22" height="1"/>
  <rect x="6" y="14" width="22" height="1"/>
  <rect x="5" y="15" width="22" height="1"/>
  <rect x="5" y="16" width="22" height="1"/>
  <rect x="4" y="17" width="22" height="1"/>
  <rect x="4" y="18" width="22" height="1"/>
  <rect x="3" y="19" width="22" height="1"/>
  <rect x="2" y="20" width="23" height="1"/>
  <rect x="2" y="21" width="22" height="1"/>
  <rect x="1" y="22" width="22" height="1"/>
  <rect x="1" y="23" width="22" height="1"/>
  <rect x="0" y="24" width="22" height="1"/>
  </svg>
);

Bandcamp.displayName = "Bandcamp";
