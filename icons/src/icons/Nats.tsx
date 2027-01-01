import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Nats = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="12" width="7" height="1"/>
  <rect x="8" y="12" width="16" height="1"/>
  <rect x="25" y="12" width="7" height="1"/>
  <rect x="0" y="13" width="27" height="1"/>
  <rect x="29" y="13" width="3" height="1"/>
  <rect x="0" y="14" width="1" height="1"/>
  <rect x="4" y="14" width="1" height="1"/>
  <rect x="6" y="14" width="5" height="1"/>
  <rect x="13" y="14" width="6" height="1"/>
  <rect x="21" y="14" width="5" height="1"/>
  <rect x="27" y="14" width="5" height="1"/>
  <rect x="0" y="15" width="1" height="1"/>
  <rect x="2" y="15" width="1" height="1"/>
  <rect x="6" y="15" width="4" height="1"/>
  <rect x="14" y="15" width="6" height="1"/>
  <rect x="21" y="15" width="7" height="1"/>
  <rect x="30" y="15" width="2" height="1"/>
  <rect x="0" y="16" width="1" height="1"/>
  <rect x="2" y="16" width="3" height="1"/>
  <rect x="6" y="16" width="3" height="1"/>
  <rect x="10" y="16" width="16" height="1"/>
  <rect x="30" y="16" width="2" height="1"/>
  <rect x="0" y="17" width="32" height="1"/>
  <rect x="4" y="18" width="1" height="1"/>
  </svg>
);

Nats.displayName = "Nats";
