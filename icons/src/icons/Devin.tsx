import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Devin = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="8" y="0" width="2" height="1"/>
  <rect x="6" y="1" width="5" height="1"/>
  <rect x="4" y="2" width="9" height="1"/>
  <rect x="2" y="3" width="13" height="1"/>
  <rect x="2" y="4" width="13" height="1"/>
  <rect x="2" y="5" width="13" height="1"/>
  <rect x="2" y="6" width="13" height="1"/>
  <rect x="2" y="7" width="13" height="1"/>
  <rect x="2" y="8" width="13" height="1"/>
  <rect x="2" y="9" width="14" height="1"/>
  <rect x="22" y="9" width="3" height="1"/>
  <rect x="2" y="10" width="15" height="1"/>
  <rect x="20" y="10" width="7" height="1"/>
  <rect x="3" y="11" width="26" height="1"/>
  <rect x="4" y="12" width="26" height="1"/>
  <rect x="6" y="13" width="5" height="1"/>
  <rect x="16" y="13" width="14" height="1"/>
  <rect x="8" y="14" width="1" height="1"/>
  <rect x="16" y="14" width="14" height="1"/>
  <rect x="17" y="15" width="13" height="1"/>
  <rect x="17" y="16" width="13" height="1"/>
  <rect x="8" y="17" width="1" height="1"/>
  <rect x="16" y="17" width="14" height="1"/>
  <rect x="6" y="18" width="5" height="1"/>
  <rect x="16" y="18" width="14" height="1"/>
  <rect x="4" y="19" width="26" height="1"/>
  <rect x="3" y="20" width="26" height="1"/>
  <rect x="2" y="21" width="15" height="1"/>
  <rect x="20" y="21" width="7" height="1"/>
  <rect x="2" y="22" width="14" height="1"/>
  <rect x="22" y="22" width="3" height="1"/>
  <rect x="2" y="23" width="13" height="1"/>
  <rect x="2" y="24" width="13" height="1"/>
  <rect x="2" y="25" width="13" height="1"/>
  <rect x="2" y="26" width="13" height="1"/>
  <rect x="2" y="27" width="13" height="1"/>
  <rect x="2" y="28" width="13" height="1"/>
  <rect x="4" y="29" width="9" height="1"/>
  <rect x="6" y="30" width="5" height="1"/>
  <rect x="8" y="31" width="2" height="1"/>
  </svg>
);

Devin.displayName = "Devin";
