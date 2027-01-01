import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Cordova = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="7" y="1" width="18" height="1"/>
  <rect x="6" y="2" width="20" height="1"/>
  <rect x="6" y="3" width="20" height="1"/>
  <rect x="5" y="4" width="22" height="1"/>
  <rect x="4" y="5" width="24" height="1"/>
  <rect x="4" y="6" width="24" height="1"/>
  <rect x="3" y="7" width="5" height="1"/>
  <rect x="13" y="7" width="6" height="1"/>
  <rect x="24" y="7" width="5" height="1"/>
  <rect x="2" y="8" width="6" height="1"/>
  <rect x="13" y="8" width="6" height="1"/>
  <rect x="24" y="8" width="6" height="1"/>
  <rect x="2" y="9" width="5" height="1"/>
  <rect x="25" y="9" width="5" height="1"/>
  <rect x="1" y="10" width="6" height="1"/>
  <rect x="25" y="10" width="6" height="1"/>
  <rect x="1" y="11" width="5" height="1"/>
  <rect x="26" y="11" width="5" height="1"/>
  <rect x="0" y="12" width="6" height="1"/>
  <rect x="26" y="12" width="6" height="1"/>
  <rect x="0" y="13" width="6" height="1"/>
  <rect x="26" y="13" width="6" height="1"/>
  <rect x="0" y="14" width="6" height="1"/>
  <rect x="26" y="14" width="6" height="1"/>
  <rect x="0" y="15" width="6" height="1"/>
  <rect x="11" y="15" width="1" height="1"/>
  <rect x="20" y="15" width="1" height="1"/>
  <rect x="26" y="15" width="6" height="1"/>
  <rect x="1" y="16" width="5" height="1"/>
  <rect x="11" y="16" width="1" height="1"/>
  <rect x="20" y="16" width="1" height="1"/>
  <rect x="26" y="16" width="5" height="1"/>
  <rect x="1" y="17" width="5" height="1"/>
  <rect x="11" y="17" width="1" height="1"/>
  <rect x="20" y="17" width="1" height="1"/>
  <rect x="26" y="17" width="5" height="1"/>
  <rect x="1" y="18" width="6" height="1"/>
  <rect x="11" y="18" width="1" height="1"/>
  <rect x="20" y="18" width="1" height="1"/>
  <rect x="25" y="18" width="6" height="1"/>
  <rect x="1" y="19" width="6" height="1"/>
  <rect x="11" y="19" width="1" height="1"/>
  <rect x="20" y="19" width="1" height="1"/>
  <rect x="25" y="19" width="6" height="1"/>
  <rect x="1" y="20" width="6" height="1"/>
  <rect x="25" y="20" width="6" height="1"/>
  <rect x="1" y="21" width="6" height="1"/>
  <rect x="25" y="21" width="6" height="1"/>
  <rect x="2" y="22" width="5" height="1"/>
  <rect x="25" y="22" width="5" height="1"/>
  <rect x="2" y="23" width="5" height="1"/>
  <rect x="25" y="23" width="5" height="1"/>
  <rect x="2" y="24" width="28" height="1"/>
  <rect x="2" y="25" width="28" height="1"/>
  <rect x="2" y="26" width="28" height="1"/>
  <rect x="2" y="27" width="6" height="1"/>
  <rect x="10" y="27" width="12" height="1"/>
  <rect x="24" y="27" width="6" height="1"/>
  <rect x="2" y="28" width="6" height="1"/>
  <rect x="10" y="28" width="12" height="1"/>
  <rect x="24" y="28" width="6" height="1"/>
  <rect x="3" y="29" width="5" height="1"/>
  <rect x="10" y="29" width="12" height="1"/>
  <rect x="24" y="29" width="5" height="1"/>
  <rect x="3" y="30" width="5" height="1"/>
  <rect x="11" y="30" width="10" height="1"/>
  <rect x="24" y="30" width="5" height="1"/>
  </svg>
);

Cordova.displayName = "Cordova";
