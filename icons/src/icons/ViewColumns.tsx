import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const ViewColumns = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="1" y="3" width="4" height="1"/>
  <rect x="6" y="3" width="4" height="1"/>
  <rect x="11" y="3" width="4" height="1"/>
  <rect x="1" y="4" width="4" height="1"/>
  <rect x="6" y="4" width="4" height="1"/>
  <rect x="11" y="4" width="4" height="1"/>
  <rect x="1" y="5" width="4" height="1"/>
  <rect x="6" y="5" width="4" height="1"/>
  <rect x="11" y="5" width="4" height="1"/>
  <rect x="1" y="6" width="4" height="1"/>
  <rect x="6" y="6" width="4" height="1"/>
  <rect x="11" y="6" width="4" height="1"/>
  <rect x="1" y="7" width="4" height="1"/>
  <rect x="6" y="7" width="4" height="1"/>
  <rect x="11" y="7" width="4" height="1"/>
  <rect x="1" y="8" width="4" height="1"/>
  <rect x="6" y="8" width="4" height="1"/>
  <rect x="11" y="8" width="4" height="1"/>
  <rect x="1" y="9" width="4" height="1"/>
  <rect x="6" y="9" width="4" height="1"/>
  <rect x="11" y="9" width="4" height="1"/>
  <rect x="1" y="10" width="4" height="1"/>
  <rect x="6" y="10" width="4" height="1"/>
  <rect x="11" y="10" width="4" height="1"/>
  <rect x="1" y="11" width="4" height="1"/>
  <rect x="6" y="11" width="4" height="1"/>
  <rect x="11" y="11" width="4" height="1"/>
  <rect x="1" y="12" width="4" height="1"/>
  <rect x="6" y="12" width="4" height="1"/>
  <rect x="11" y="12" width="4" height="1"/>
  </svg>
);

ViewColumns.displayName = "ViewColumns";
