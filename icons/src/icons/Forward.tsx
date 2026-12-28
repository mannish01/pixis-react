import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Forward = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    width={size}
    height={size}
    fill="currentColor"
    color={color}
    shapeRendering="crispEdges"
    {...props}
  >
    <rect x="1" y="4" width="2" height="1"/>
  <rect x="8" y="4" width="2" height="1"/>
  <rect x="1" y="5" width="4" height="1"/>
  <rect x="8" y="5" width="4" height="1"/>
  <rect x="1" y="6" width="6" height="1"/>
  <rect x="8" y="6" width="6" height="1"/>
  <rect x="1" y="7" width="14" height="1"/>
  <rect x="1" y="8" width="14" height="1"/>
  <rect x="1" y="9" width="6" height="1"/>
  <rect x="8" y="9" width="6" height="1"/>
  <rect x="1" y="10" width="4" height="1"/>
  <rect x="8" y="10" width="4" height="1"/>
  <rect x="1" y="11" width="2" height="1"/>
  <rect x="8" y="11" width="2" height="1"/>
  </svg>
);

Forward.displayName = "Forward";
