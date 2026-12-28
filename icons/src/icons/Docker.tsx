import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Docker = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="7" width="12" height="1"/>
  <rect x="16" y="7" width="7" height="1"/>
  <rect x="25" y="7" width="7" height="1"/>
  <rect x="1" y="8" width="13" height="1"/>
  <rect x="16" y="8" width="16" height="1"/>
  <rect x="1" y="9" width="13" height="1"/>
  <rect x="16" y="9" width="16" height="1"/>
  <rect x="0" y="10" width="14" height="1"/>
  <rect x="16" y="10" width="16" height="1"/>
  <rect x="0" y="11" width="14" height="1"/>
  <rect x="17" y="11" width="14" height="1"/>
  <rect x="0" y="12" width="15" height="1"/>
  <rect x="18" y="12" width="12" height="1"/>
  <rect x="0" y="13" width="16" height="1"/>
  <rect x="22" y="13" width="4" height="1"/>
  <rect x="0" y="14" width="17" height="1"/>
  <rect x="22" y="14" width="3" height="1"/>
  <rect x="0" y="15" width="25" height="1"/>
  <rect x="0" y="16" width="25" height="1"/>
  <rect x="0" y="17" width="25" height="1"/>
  <rect x="0" y="18" width="25" height="1"/>
  <rect x="0" y="19" width="25" height="1"/>
  <rect x="0" y="20" width="25" height="1"/>
  <rect x="0" y="21" width="25" height="1"/>
  <rect x="1" y="22" width="24" height="1"/>
  <rect x="1" y="23" width="23" height="1"/>
  <rect x="2" y="24" width="21" height="1"/>
  </svg>
);

Docker.displayName = "Docker";
