import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Parcel = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="13" width="4" height="1"/>
  <rect x="7" y="13" width="1" height="1"/>
  <rect x="11" y="13" width="5" height="1"/>
  <rect x="17" y="13" width="4" height="1"/>
  <rect x="23" y="13" width="4" height="1"/>
  <rect x="28" y="13" width="1" height="1"/>
  <rect x="0" y="14" width="1" height="1"/>
  <rect x="3" y="14" width="2" height="1"/>
  <rect x="6" y="14" width="3" height="1"/>
  <rect x="11" y="14" width="1" height="1"/>
  <rect x="14" y="14" width="2" height="1"/>
  <rect x="17" y="14" width="1" height="1"/>
  <rect x="20" y="14" width="1" height="1"/>
  <rect x="23" y="14" width="1" height="1"/>
  <rect x="28" y="14" width="1" height="1"/>
  <rect x="0" y="15" width="1" height="1"/>
  <rect x="3" y="15" width="2" height="1"/>
  <rect x="6" y="15" width="1" height="1"/>
  <rect x="8" y="15" width="1" height="1"/>
  <rect x="11" y="15" width="2" height="1"/>
  <rect x="14" y="15" width="2" height="1"/>
  <rect x="17" y="15" width="1" height="1"/>
  <rect x="23" y="15" width="3" height="1"/>
  <rect x="28" y="15" width="1" height="1"/>
  <rect x="0" y="16" width="4" height="1"/>
  <rect x="6" y="16" width="1" height="1"/>
  <rect x="8" y="16" width="1" height="1"/>
  <rect x="11" y="16" width="4" height="1"/>
  <rect x="17" y="16" width="1" height="1"/>
  <rect x="23" y="16" width="3" height="1"/>
  <rect x="28" y="16" width="1" height="1"/>
  <rect x="0" y="17" width="1" height="1"/>
  <rect x="5" y="17" width="5" height="1"/>
  <rect x="11" y="17" width="1" height="1"/>
  <rect x="14" y="17" width="1" height="1"/>
  <rect x="17" y="17" width="1" height="1"/>
  <rect x="20" y="17" width="1" height="1"/>
  <rect x="23" y="17" width="1" height="1"/>
  <rect x="28" y="17" width="1" height="1"/>
  <rect x="0" y="18" width="1" height="1"/>
  <rect x="5" y="18" width="1" height="1"/>
  <rect x="9" y="18" width="1" height="1"/>
  <rect x="11" y="18" width="1" height="1"/>
  <rect x="14" y="18" width="2" height="1"/>
  <rect x="17" y="18" width="4" height="1"/>
  <rect x="23" y="18" width="4" height="1"/>
  <rect x="28" y="18" width="4" height="1"/>
  </svg>
);

Parcel.displayName = "Parcel";
