import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Backward = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="7" y="4" width="1" height="1"/>
  <rect x="13" y="4" width="2" height="1"/>
  <rect x="5" y="5" width="3" height="1"/>
  <rect x="11" y="5" width="4" height="1"/>
  <rect x="3" y="6" width="12" height="1"/>
  <rect x="1" y="7" width="14" height="1"/>
  <rect x="1" y="8" width="14" height="1"/>
  <rect x="3" y="9" width="12" height="1"/>
  <rect x="5" y="10" width="3" height="1"/>
  <rect x="11" y="10" width="4" height="1"/>
  <rect x="7" y="11" width="1" height="1"/>
  <rect x="13" y="11" width="2" height="1"/>
  </svg>
);

Backward.displayName = "Backward";
