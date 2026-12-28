import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const DocumentMagnifyingGlass = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="3" y="2" width="7" height="1"/>
  <rect x="3" y="3" width="8" height="1"/>
  <rect x="3" y="4" width="9" height="1"/>
  <rect x="3" y="5" width="2" height="1"/>
  <rect x="10" y="5" width="3" height="1"/>
  <rect x="3" y="6" width="2" height="1"/>
  <rect x="6" y="6" width="3" height="1"/>
  <rect x="10" y="6" width="3" height="1"/>
  <rect x="3" y="7" width="2" height="1"/>
  <rect x="6" y="7" width="3" height="1"/>
  <rect x="10" y="7" width="3" height="1"/>
  <rect x="3" y="8" width="2" height="1"/>
  <rect x="6" y="8" width="3" height="1"/>
  <rect x="10" y="8" width="3" height="1"/>
  <rect x="3" y="9" width="2" height="1"/>
  <rect x="11" y="9" width="2" height="1"/>
  <rect x="3" y="10" width="6" height="1"/>
  <rect x="11" y="10" width="2" height="1"/>
  <rect x="3" y="11" width="10" height="1"/>
  <rect x="3" y="12" width="10" height="1"/>
  <rect x="3" y="13" width="10" height="1"/>
  </svg>
);

DocumentMagnifyingGlass.displayName = "DocumentMagnifyingGlass";
