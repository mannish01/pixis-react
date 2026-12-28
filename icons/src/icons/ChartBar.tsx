import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const ChartBar = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="11" y="2" width="3" height="1"/>
  <rect x="11" y="3" width="3" height="1"/>
  <rect x="11" y="4" width="3" height="1"/>
  <rect x="7" y="5" width="2" height="1"/>
  <rect x="11" y="5" width="3" height="1"/>
  <rect x="7" y="6" width="2" height="1"/>
  <rect x="11" y="6" width="3" height="1"/>
  <rect x="7" y="7" width="2" height="1"/>
  <rect x="11" y="7" width="3" height="1"/>
  <rect x="2" y="8" width="3" height="1"/>
  <rect x="7" y="8" width="2" height="1"/>
  <rect x="11" y="8" width="3" height="1"/>
  <rect x="2" y="9" width="3" height="1"/>
  <rect x="7" y="9" width="2" height="1"/>
  <rect x="11" y="9" width="3" height="1"/>
  <rect x="2" y="10" width="3" height="1"/>
  <rect x="7" y="10" width="2" height="1"/>
  <rect x="11" y="10" width="3" height="1"/>
  <rect x="2" y="11" width="3" height="1"/>
  <rect x="7" y="11" width="2" height="1"/>
  <rect x="11" y="11" width="3" height="1"/>
  <rect x="2" y="12" width="3" height="1"/>
  <rect x="7" y="12" width="2" height="1"/>
  <rect x="11" y="12" width="3" height="1"/>
  <rect x="2" y="13" width="3" height="1"/>
  <rect x="7" y="13" width="2" height="1"/>
  <rect x="11" y="13" width="3" height="1"/>
  </svg>
);

ChartBar.displayName = "ChartBar";
