import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const BuildingOffice = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="3" y="2" width="10" height="1"/>
  <rect x="4" y="3" width="8" height="1"/>
  <rect x="4" y="4" width="2" height="1"/>
  <rect x="7" y="4" width="2" height="1"/>
  <rect x="10" y="4" width="2" height="1"/>
  <rect x="4" y="5" width="8" height="1"/>
  <rect x="4" y="6" width="8" height="1"/>
  <rect x="4" y="7" width="2" height="1"/>
  <rect x="7" y="7" width="2" height="1"/>
  <rect x="10" y="7" width="2" height="1"/>
  <rect x="4" y="8" width="8" height="1"/>
  <rect x="4" y="9" width="8" height="1"/>
  <rect x="4" y="10" width="3" height="1"/>
  <rect x="9" y="10" width="3" height="1"/>
  <rect x="4" y="11" width="2" height="1"/>
  <rect x="10" y="11" width="2" height="1"/>
  <rect x="4" y="12" width="2" height="1"/>
  <rect x="10" y="12" width="2" height="1"/>
  <rect x="3" y="13" width="3" height="1"/>
  <rect x="10" y="13" width="3" height="1"/>
  </svg>
);

BuildingOffice.displayName = "BuildingOffice";
