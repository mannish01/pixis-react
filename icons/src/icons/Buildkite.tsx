import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Buildkite = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="5" y="13" width="1" height="1"/>
  <rect x="10" y="13" width="2" height="1"/>
  <rect x="18" y="13" width="1" height="1"/>
  <rect x="26" y="13" width="1" height="1"/>
  <rect x="0" y="14" width="2" height="1"/>
  <rect x="3" y="14" width="5" height="1"/>
  <rect x="10" y="14" width="1" height="1"/>
  <rect x="12" y="14" width="1" height="1"/>
  <rect x="18" y="14" width="1" height="1"/>
  <rect x="21" y="14" width="1" height="1"/>
  <rect x="23" y="14" width="1" height="1"/>
  <rect x="27" y="14" width="2" height="1"/>
  <rect x="0" y="15" width="8" height="1"/>
  <rect x="10" y="15" width="4" height="1"/>
  <rect x="15" y="15" width="1" height="1"/>
  <rect x="18" y="15" width="2" height="1"/>
  <rect x="21" y="15" width="1" height="1"/>
  <rect x="23" y="15" width="2" height="1"/>
  <rect x="26" y="15" width="4" height="1"/>
  <rect x="31" y="15" width="1" height="1"/>
  <rect x="1" y="16" width="7" height="1"/>
  <rect x="10" y="16" width="1" height="1"/>
  <rect x="12" y="16" width="2" height="1"/>
  <rect x="15" y="16" width="1" height="1"/>
  <rect x="18" y="16" width="2" height="1"/>
  <rect x="21" y="16" width="1" height="1"/>
  <rect x="23" y="16" width="2" height="1"/>
  <rect x="26" y="16" width="1" height="1"/>
  <rect x="29" y="16" width="1" height="1"/>
  <rect x="31" y="16" width="1" height="1"/>
  <rect x="6" y="17" width="2" height="1"/>
  <rect x="11" y="17" width="1" height="1"/>
  <rect x="14" y="17" width="1" height="1"/>
  <rect x="20" y="17" width="1" height="1"/>
  <rect x="30" y="17" width="1" height="1"/>
  </svg>
);

Buildkite.displayName = "Buildkite";
