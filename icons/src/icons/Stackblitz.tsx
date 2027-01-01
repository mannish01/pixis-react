import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Stackblitz = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="21" y="1" width="1" height="1"/>
  <rect x="20" y="2" width="1" height="1"/>
  <rect x="19" y="3" width="2" height="1"/>
  <rect x="18" y="4" width="3" height="1"/>
  <rect x="17" y="5" width="3" height="1"/>
  <rect x="16" y="6" width="4" height="1"/>
  <rect x="15" y="7" width="5" height="1"/>
  <rect x="14" y="8" width="5" height="1"/>
  <rect x="14" y="9" width="5" height="1"/>
  <rect x="13" y="10" width="6" height="1"/>
  <rect x="12" y="11" width="6" height="1"/>
  <rect x="11" y="12" width="7" height="1"/>
  <rect x="10" y="13" width="17" height="1"/>
  <rect x="9" y="14" width="17" height="1"/>
  <rect x="8" y="15" width="17" height="1"/>
  <rect x="7" y="16" width="17" height="1"/>
  <rect x="6" y="17" width="17" height="1"/>
  <rect x="5" y="18" width="17" height="1"/>
  <rect x="14" y="19" width="7" height="1"/>
  <rect x="14" y="20" width="6" height="1"/>
  <rect x="13" y="21" width="6" height="1"/>
  <rect x="13" y="22" width="5" height="1"/>
  <rect x="13" y="23" width="5" height="1"/>
  <rect x="12" y="24" width="5" height="1"/>
  <rect x="12" y="25" width="4" height="1"/>
  <rect x="12" y="26" width="3" height="1"/>
  <rect x="11" y="27" width="3" height="1"/>
  <rect x="11" y="28" width="2" height="1"/>
  <rect x="11" y="29" width="1" height="1"/>
  <rect x="10" y="30" width="1" height="1"/>
  </svg>
);

Stackblitz.displayName = "Stackblitz";
