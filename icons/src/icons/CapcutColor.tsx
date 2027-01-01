import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const CapcutColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="1" y="3" width="24" height="1" fill="#000000"/>
  <rect x="31" y="3" width="1" height="1" fill="#000000"/>
  <rect x="0" y="4" width="26" height="1" fill="#000000"/>
  <rect x="29" y="4" width="3" height="1" fill="#000000"/>
  <rect x="0" y="5" width="26" height="1" fill="#000000"/>
  <rect x="27" y="5" width="5" height="1" fill="#000000"/>
  <rect x="0" y="6" width="32" height="1" fill="#000000"/>
  <rect x="0" y="7" width="32" height="1" fill="#000000"/>
  <rect x="0" y="8" width="32" height="1" fill="#000000"/>
  <rect x="0" y="9" width="7" height="1" fill="#000000"/>
  <rect x="19" y="9" width="13" height="1" fill="#000000"/>
  <rect x="0" y="10" width="9" height="1" fill="#000000"/>
  <rect x="18" y="10" width="12" height="1" fill="#000000"/>
  <rect x="0" y="11" width="11" height="1" fill="#000000"/>
  <rect x="16" y="11" width="12" height="1" fill="#000000"/>
  <rect x="0" y="12" width="13" height="1" fill="#000000"/>
  <rect x="14" y="12" width="12" height="1" fill="#000000"/>
  <rect x="2" y="13" width="22" height="1" fill="#000000"/>
  <rect x="4" y="14" width="18" height="1" fill="#000000"/>
  <rect x="6" y="15" width="14" height="1" fill="#000000"/>
  <rect x="6" y="16" width="14" height="1" fill="#000000"/>
  <rect x="4" y="17" width="18" height="1" fill="#000000"/>
  <rect x="2" y="18" width="22" height="1" fill="#000000"/>
  <rect x="0" y="19" width="13" height="1" fill="#000000"/>
  <rect x="14" y="19" width="12" height="1" fill="#000000"/>
  <rect x="0" y="20" width="11" height="1" fill="#000000"/>
  <rect x="16" y="20" width="12" height="1" fill="#000000"/>
  <rect x="0" y="21" width="9" height="1" fill="#000000"/>
  <rect x="18" y="21" width="12" height="1" fill="#000000"/>
  <rect x="0" y="22" width="7" height="1" fill="#000000"/>
  <rect x="19" y="22" width="13" height="1" fill="#000000"/>
  <rect x="0" y="23" width="32" height="1" fill="#000000"/>
  <rect x="0" y="24" width="32" height="1" fill="#000000"/>
  <rect x="0" y="25" width="32" height="1" fill="#000000"/>
  <rect x="0" y="26" width="26" height="1" fill="#000000"/>
  <rect x="27" y="26" width="5" height="1" fill="#000000"/>
  <rect x="0" y="27" width="26" height="1" fill="#000000"/>
  <rect x="29" y="27" width="3" height="1" fill="#000000"/>
  <rect x="1" y="28" width="24" height="1" fill="#000000"/>
  <rect x="31" y="28" width="1" height="1" fill="#000000"/>
  </svg>
);

CapcutColor.displayName = "CapcutColor";
