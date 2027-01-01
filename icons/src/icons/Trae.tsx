import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Trae = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="5" width="32" height="1"/>
  <rect x="0" y="6" width="32" height="1"/>
  <rect x="0" y="7" width="32" height="1"/>
  <rect x="0" y="8" width="32" height="1"/>
  <rect x="0" y="9" width="5" height="1"/>
  <rect x="27" y="9" width="5" height="1"/>
  <rect x="0" y="10" width="5" height="1"/>
  <rect x="27" y="10" width="5" height="1"/>
  <rect x="0" y="11" width="5" height="1"/>
  <rect x="27" y="11" width="5" height="1"/>
  <rect x="0" y="12" width="5" height="1"/>
  <rect x="27" y="12" width="5" height="1"/>
  <rect x="0" y="13" width="5" height="1"/>
  <rect x="12" y="13" width="2" height="1"/>
  <rect x="21" y="13" width="2" height="1"/>
  <rect x="27" y="13" width="5" height="1"/>
  <rect x="0" y="14" width="5" height="1"/>
  <rect x="11" y="14" width="4" height="1"/>
  <rect x="20" y="14" width="4" height="1"/>
  <rect x="27" y="14" width="5" height="1"/>
  <rect x="0" y="15" width="5" height="1"/>
  <rect x="10" y="15" width="6" height="1"/>
  <rect x="19" y="15" width="6" height="1"/>
  <rect x="27" y="15" width="5" height="1"/>
  <rect x="0" y="16" width="5" height="1"/>
  <rect x="10" y="16" width="5" height="1"/>
  <rect x="19" y="16" width="6" height="1"/>
  <rect x="27" y="16" width="5" height="1"/>
  <rect x="0" y="17" width="5" height="1"/>
  <rect x="11" y="17" width="3" height="1"/>
  <rect x="20" y="17" width="4" height="1"/>
  <rect x="27" y="17" width="5" height="1"/>
  <rect x="0" y="18" width="5" height="1"/>
  <rect x="12" y="18" width="1" height="1"/>
  <rect x="21" y="18" width="2" height="1"/>
  <rect x="27" y="18" width="5" height="1"/>
  <rect x="0" y="19" width="5" height="1"/>
  <rect x="27" y="19" width="5" height="1"/>
  <rect x="0" y="20" width="5" height="1"/>
  <rect x="27" y="20" width="5" height="1"/>
  <rect x="0" y="21" width="5" height="1"/>
  <rect x="27" y="21" width="5" height="1"/>
  <rect x="0" y="22" width="5" height="1"/>
  <rect x="27" y="22" width="5" height="1"/>
  <rect x="5" y="23" width="27" height="1"/>
  <rect x="5" y="24" width="27" height="1"/>
  <rect x="5" y="25" width="27" height="1"/>
  <rect x="5" y="26" width="27" height="1"/>
  </svg>
);

Trae.displayName = "Trae";
