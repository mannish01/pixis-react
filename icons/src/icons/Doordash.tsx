import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Doordash = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="7" width="27" height="1"/>
  <rect x="0" y="8" width="28" height="1"/>
  <rect x="1" y="9" width="29" height="1"/>
  <rect x="2" y="10" width="28" height="1"/>
  <rect x="3" y="11" width="28" height="1"/>
  <rect x="4" y="12" width="27" height="1"/>
  <rect x="6" y="13" width="26" height="1"/>
  <rect x="24" y="14" width="8" height="1"/>
  <rect x="25" y="15" width="7" height="1"/>
  <rect x="25" y="16" width="7" height="1"/>
  <rect x="24" y="17" width="8" height="1"/>
  <rect x="11" y="18" width="21" height="1"/>
  <rect x="11" y="19" width="20" height="1"/>
  <rect x="12" y="20" width="19" height="1"/>
  <rect x="13" y="21" width="17" height="1"/>
  <rect x="14" y="22" width="15" height="1"/>
  <rect x="15" y="23" width="13" height="1"/>
  <rect x="16" y="24" width="10" height="1"/>
  </svg>
);

Doordash.displayName = "Doordash";
