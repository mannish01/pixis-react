import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const WireColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="10" width="1" height="1" fill="#000000"/>
  <rect x="5" y="10" width="3" height="1" fill="#000000"/>
  <rect x="12" y="10" width="2" height="1" fill="#000000"/>
  <rect x="15" y="10" width="2" height="1" fill="#000000"/>
  <rect x="18" y="10" width="2" height="1" fill="#000000"/>
  <rect x="21" y="10" width="3" height="1" fill="#000000"/>
  <rect x="0" y="11" width="1" height="1" fill="#000000"/>
  <rect x="5" y="11" width="4" height="1" fill="#000000"/>
  <rect x="12" y="11" width="2" height="1" fill="#000000"/>
  <rect x="15" y="11" width="2" height="1" fill="#000000"/>
  <rect x="18" y="11" width="6" height="1" fill="#000000"/>
  <rect x="25" y="11" width="7" height="1" fill="#000000"/>
  <rect x="0" y="12" width="1" height="1" fill="#000000"/>
  <rect x="5" y="12" width="1" height="1" fill="#000000"/>
  <rect x="7" y="12" width="2" height="1" fill="#000000"/>
  <rect x="12" y="12" width="2" height="1" fill="#000000"/>
  <rect x="15" y="12" width="2" height="1" fill="#000000"/>
  <rect x="18" y="12" width="4" height="1" fill="#000000"/>
  <rect x="24" y="12" width="2" height="1" fill="#000000"/>
  <rect x="30" y="12" width="2" height="1" fill="#000000"/>
  <rect x="0" y="13" width="1" height="1" fill="#000000"/>
  <rect x="5" y="13" width="1" height="1" fill="#000000"/>
  <rect x="7" y="13" width="2" height="1" fill="#000000"/>
  <rect x="12" y="13" width="2" height="1" fill="#000000"/>
  <rect x="15" y="13" width="2" height="1" fill="#000000"/>
  <rect x="18" y="13" width="3" height="1" fill="#000000"/>
  <rect x="23" y="13" width="2" height="1" fill="#000000"/>
  <rect x="29" y="13" width="3" height="1" fill="#000000"/>
  <rect x="0" y="14" width="1" height="1" fill="#000000"/>
  <rect x="5" y="14" width="1" height="1" fill="#000000"/>
  <rect x="7" y="14" width="2" height="1" fill="#000000"/>
  <rect x="12" y="14" width="2" height="1" fill="#000000"/>
  <rect x="15" y="14" width="2" height="1" fill="#000000"/>
  <rect x="18" y="14" width="2" height="1" fill="#000000"/>
  <rect x="23" y="14" width="1" height="1" fill="#000000"/>
  <rect x="28" y="14" width="3" height="1" fill="#000000"/>
  <rect x="0" y="15" width="1" height="1" fill="#000000"/>
  <rect x="5" y="15" width="1" height="1" fill="#000000"/>
  <rect x="7" y="15" width="2" height="1" fill="#000000"/>
  <rect x="12" y="15" width="2" height="1" fill="#000000"/>
  <rect x="15" y="15" width="2" height="1" fill="#000000"/>
  <rect x="18" y="15" width="2" height="1" fill="#000000"/>
  <rect x="22" y="15" width="2" height="1" fill="#000000"/>
  <rect x="27" y="15" width="3" height="1" fill="#000000"/>
  <rect x="0" y="16" width="1" height="1" fill="#000000"/>
  <rect x="5" y="16" width="1" height="1" fill="#000000"/>
  <rect x="7" y="16" width="2" height="1" fill="#000000"/>
  <rect x="12" y="16" width="2" height="1" fill="#000000"/>
  <rect x="15" y="16" width="2" height="1" fill="#000000"/>
  <rect x="18" y="16" width="2" height="1" fill="#000000"/>
  <rect x="22" y="16" width="2" height="1" fill="#000000"/>
  <rect x="26" y="16" width="3" height="1" fill="#000000"/>
  <rect x="0" y="17" width="1" height="1" fill="#000000"/>
  <rect x="5" y="17" width="1" height="1" fill="#000000"/>
  <rect x="7" y="17" width="2" height="1" fill="#000000"/>
  <rect x="12" y="17" width="2" height="1" fill="#000000"/>
  <rect x="15" y="17" width="2" height="1" fill="#000000"/>
  <rect x="18" y="17" width="2" height="1" fill="#000000"/>
  <rect x="22" y="17" width="2" height="1" fill="#000000"/>
  <rect x="25" y="17" width="3" height="1" fill="#000000"/>
  <rect x="0" y="18" width="2" height="1" fill="#000000"/>
  <rect x="5" y="18" width="4" height="1" fill="#000000"/>
  <rect x="11" y="18" width="3" height="1" fill="#000000"/>
  <rect x="15" y="18" width="2" height="1" fill="#000000"/>
  <rect x="18" y="18" width="2" height="1" fill="#000000"/>
  <rect x="23" y="18" width="4" height="1" fill="#000000"/>
  <rect x="0" y="19" width="3" height="1" fill="#000000"/>
  <rect x="5" y="19" width="3" height="1" fill="#000000"/>
  <rect x="11" y="19" width="2" height="1" fill="#000000"/>
  <rect x="15" y="19" width="2" height="1" fill="#000000"/>
  <rect x="18" y="19" width="2" height="1" fill="#000000"/>
  <rect x="23" y="19" width="3" height="1" fill="#000000"/>
  <rect x="30" y="19" width="2" height="1" fill="#000000"/>
  <rect x="1" y="20" width="12" height="1" fill="#000000"/>
  <rect x="15" y="20" width="2" height="1" fill="#000000"/>
  <rect x="18" y="20" width="2" height="1" fill="#000000"/>
  <rect x="24" y="20" width="8" height="1" fill="#000000"/>
  <rect x="2" y="21" width="4" height="1" fill="#000000"/>
  <rect x="7" y="21" width="4" height="1" fill="#000000"/>
  <rect x="15" y="21" width="2" height="1" fill="#000000"/>
  <rect x="18" y="21" width="2" height="1" fill="#000000"/>
  <rect x="25" y="21" width="5" height="1" fill="#000000"/>
  </svg>
);

WireColor.displayName = "WireColor";
