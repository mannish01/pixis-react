import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const V0Color = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="19" y="8" width="11" height="1" fill="#000000"/>
  <rect x="19" y="9" width="12" height="1" fill="#000000"/>
  <rect x="0" y="10" width="5" height="1" fill="#000000"/>
  <rect x="11" y="10" width="3" height="1" fill="#000000"/>
  <rect x="19" y="10" width="13" height="1" fill="#000000"/>
  <rect x="0" y="11" width="6" height="1" fill="#000000"/>
  <rect x="11" y="11" width="3" height="1" fill="#000000"/>
  <rect x="16" y="11" width="3" height="1" fill="#000000"/>
  <rect x="25" y="11" width="7" height="1" fill="#000000"/>
  <rect x="1" y="12" width="6" height="1" fill="#000000"/>
  <rect x="11" y="12" width="3" height="1" fill="#000000"/>
  <rect x="16" y="12" width="3" height="1" fill="#000000"/>
  <rect x="24" y="12" width="8" height="1" fill="#000000"/>
  <rect x="2" y="13" width="5" height="1" fill="#000000"/>
  <rect x="11" y="13" width="3" height="1" fill="#000000"/>
  <rect x="16" y="13" width="3" height="1" fill="#000000"/>
  <rect x="23" y="13" width="9" height="1" fill="#000000"/>
  <rect x="3" y="14" width="5" height="1" fill="#000000"/>
  <rect x="11" y="14" width="3" height="1" fill="#000000"/>
  <rect x="16" y="14" width="3" height="1" fill="#000000"/>
  <rect x="22" y="14" width="10" height="1" fill="#000000"/>
  <rect x="3" y="15" width="6" height="1" fill="#000000"/>
  <rect x="11" y="15" width="3" height="1" fill="#000000"/>
  <rect x="16" y="15" width="3" height="1" fill="#000000"/>
  <rect x="21" y="15" width="7" height="1" fill="#000000"/>
  <rect x="29" y="15" width="3" height="1" fill="#000000"/>
  <rect x="4" y="16" width="6" height="1" fill="#000000"/>
  <rect x="11" y="16" width="3" height="1" fill="#000000"/>
  <rect x="16" y="16" width="3" height="1" fill="#000000"/>
  <rect x="20" y="16" width="7" height="1" fill="#000000"/>
  <rect x="29" y="16" width="3" height="1" fill="#000000"/>
  <rect x="5" y="17" width="9" height="1" fill="#000000"/>
  <rect x="16" y="17" width="10" height="1" fill="#000000"/>
  <rect x="29" y="17" width="3" height="1" fill="#000000"/>
  <rect x="6" y="18" width="8" height="1" fill="#000000"/>
  <rect x="16" y="18" width="9" height="1" fill="#000000"/>
  <rect x="29" y="18" width="3" height="1" fill="#000000"/>
  <rect x="7" y="19" width="7" height="1" fill="#000000"/>
  <rect x="16" y="19" width="8" height="1" fill="#000000"/>
  <rect x="29" y="19" width="3" height="1" fill="#000000"/>
  <rect x="7" y="20" width="7" height="1" fill="#000000"/>
  <rect x="16" y="20" width="7" height="1" fill="#000000"/>
  <rect x="29" y="20" width="3" height="1" fill="#000000"/>
  <rect x="8" y="21" width="6" height="1" fill="#000000"/>
  <rect x="16" y="21" width="13" height="1" fill="#000000"/>
  <rect x="9" y="22" width="5" height="1" fill="#000000"/>
  <rect x="17" y="22" width="12" height="1" fill="#000000"/>
  <rect x="10" y="23" width="4" height="1" fill="#000000"/>
  <rect x="18" y="23" width="11" height="1" fill="#000000"/>
  </svg>
);

V0Color.displayName = "V0Color";
