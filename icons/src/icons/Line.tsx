import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Line = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="11" y="1" width="10" height="1"/>
  <rect x="8" y="2" width="16" height="1"/>
  <rect x="6" y="3" width="20" height="1"/>
  <rect x="5" y="4" width="22" height="1"/>
  <rect x="4" y="5" width="24" height="1"/>
  <rect x="3" y="6" width="26" height="1"/>
  <rect x="2" y="7" width="28" height="1"/>
  <rect x="1" y="8" width="30" height="1"/>
  <rect x="1" y="9" width="30" height="1"/>
  <rect x="1" y="10" width="5" height="1"/>
  <rect x="7" y="10" width="4" height="1"/>
  <rect x="13" y="10" width="1" height="1"/>
  <rect x="16" y="10" width="3" height="1"/>
  <rect x="21" y="10" width="1" height="1"/>
  <rect x="27" y="10" width="4" height="1"/>
  <rect x="0" y="11" width="6" height="1"/>
  <rect x="7" y="11" width="4" height="1"/>
  <rect x="13" y="11" width="1" height="1"/>
  <rect x="17" y="11" width="2" height="1"/>
  <rect x="21" y="11" width="1" height="1"/>
  <rect x="26" y="11" width="6" height="1"/>
  <rect x="0" y="12" width="6" height="1"/>
  <rect x="7" y="12" width="4" height="1"/>
  <rect x="13" y="12" width="1" height="1"/>
  <rect x="17" y="12" width="2" height="1"/>
  <rect x="21" y="12" width="1" height="1"/>
  <rect x="23" y="12" width="9" height="1"/>
  <rect x="0" y="13" width="6" height="1"/>
  <rect x="7" y="13" width="4" height="1"/>
  <rect x="13" y="13" width="1" height="1"/>
  <rect x="18" y="13" width="1" height="1"/>
  <rect x="21" y="13" width="1" height="1"/>
  <rect x="26" y="13" width="6" height="1"/>
  <rect x="0" y="14" width="6" height="1"/>
  <rect x="7" y="14" width="4" height="1"/>
  <rect x="13" y="14" width="1" height="1"/>
  <rect x="16" y="14" width="1" height="1"/>
  <rect x="21" y="14" width="1" height="1"/>
  <rect x="26" y="14" width="6" height="1"/>
  <rect x="0" y="15" width="6" height="1"/>
  <rect x="7" y="15" width="4" height="1"/>
  <rect x="13" y="15" width="1" height="1"/>
  <rect x="16" y="15" width="2" height="1"/>
  <rect x="21" y="15" width="1" height="1"/>
  <rect x="23" y="15" width="9" height="1"/>
  <rect x="0" y="16" width="6" height="1"/>
  <rect x="10" y="16" width="1" height="1"/>
  <rect x="13" y="16" width="1" height="1"/>
  <rect x="16" y="16" width="2" height="1"/>
  <rect x="21" y="16" width="1" height="1"/>
  <rect x="26" y="16" width="6" height="1"/>
  <rect x="1" y="17" width="5" height="1"/>
  <rect x="10" y="17" width="1" height="1"/>
  <rect x="13" y="17" width="1" height="1"/>
  <rect x="16" y="17" width="3" height="1"/>
  <rect x="21" y="17" width="1" height="1"/>
  <rect x="27" y="17" width="4" height="1"/>
  <rect x="1" y="18" width="30" height="1"/>
  <rect x="2" y="19" width="28" height="1"/>
  <rect x="2" y="20" width="28" height="1"/>
  <rect x="3" y="21" width="26" height="1"/>
  <rect x="4" y="22" width="24" height="1"/>
  <rect x="5" y="23" width="22" height="1"/>
  <rect x="7" y="24" width="19" height="1"/>
  <rect x="9" y="25" width="15" height="1"/>
  <rect x="13" y="26" width="10" height="1"/>
  <rect x="15" y="27" width="7" height="1"/>
  <rect x="15" y="28" width="5" height="1"/>
  <rect x="15" y="29" width="4" height="1"/>
  <rect x="15" y="30" width="2" height="1"/>
  </svg>
);

Line.displayName = "Line";
