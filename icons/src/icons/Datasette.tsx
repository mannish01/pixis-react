import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Datasette = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="14" width="4" height="1"/>
  <rect x="5" y="14" width="4" height="1"/>
  <rect x="13" y="14" width="1" height="1"/>
  <rect x="27" y="14" width="1" height="1"/>
  <rect x="0" y="15" width="1" height="1"/>
  <rect x="5" y="15" width="1" height="1"/>
  <rect x="8" y="15" width="13" height="1"/>
  <rect x="22" y="15" width="6" height="1"/>
  <rect x="29" y="15" width="3" height="1"/>
  <rect x="0" y="16" width="1" height="1"/>
  <rect x="5" y="16" width="1" height="1"/>
  <rect x="8" y="16" width="2" height="1"/>
  <rect x="12" y="16" width="2" height="1"/>
  <rect x="15" y="16" width="1" height="1"/>
  <rect x="17" y="16" width="1" height="1"/>
  <rect x="19" y="16" width="6" height="1"/>
  <rect x="27" y="16" width="1" height="1"/>
  <rect x="29" y="16" width="3" height="1"/>
  <rect x="5" y="17" width="4" height="1"/>
  <rect x="10" y="17" width="4" height="1"/>
  <rect x="15" y="17" width="10" height="1"/>
  <rect x="27" y="17" width="1" height="1"/>
  <rect x="29" y="17" width="3" height="1"/>
  </svg>
);

Datasette.displayName = "Datasette";
