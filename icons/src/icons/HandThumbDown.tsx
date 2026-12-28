import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const HandThumbDown = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="3" y="2" width="5" height="1"/>
  <rect x="13" y="2" width="2" height="1"/>
  <rect x="2" y="3" width="10" height="1"/>
  <rect x="13" y="3" width="2" height="1"/>
  <rect x="2" y="4" width="10" height="1"/>
  <rect x="13" y="4" width="2" height="1"/>
  <rect x="2" y="5" width="10" height="1"/>
  <rect x="13" y="5" width="2" height="1"/>
  <rect x="1" y="6" width="11" height="1"/>
  <rect x="13" y="6" width="2" height="1"/>
  <rect x="1" y="7" width="11" height="1"/>
  <rect x="13" y="7" width="2" height="1"/>
  <rect x="1" y="8" width="10" height="1"/>
  <rect x="13" y="8" width="2" height="1"/>
  <rect x="2" y="9" width="8" height="1"/>
  <rect x="13" y="9" width="2" height="1"/>
  <rect x="5" y="10" width="4" height="1"/>
  <rect x="5" y="11" width="3" height="1"/>
  <rect x="5" y="12" width="3" height="1"/>
  <rect x="5" y="13" width="3" height="1"/>
  <rect x="6" y="14" width="2" height="1"/>
  </svg>
);

HandThumbDown.displayName = "HandThumbDown";
