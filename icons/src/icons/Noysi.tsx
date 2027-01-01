import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Noysi = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="6" y="0" width="20" height="1"/>
  <rect x="4" y="1" width="24" height="1"/>
  <rect x="3" y="2" width="26" height="1"/>
  <rect x="2" y="3" width="28" height="1"/>
  <rect x="1" y="4" width="30" height="1"/>
  <rect x="1" y="5" width="30" height="1"/>
  <rect x="0" y="6" width="32" height="1"/>
  <rect x="0" y="7" width="7" height="1"/>
  <rect x="15" y="7" width="3" height="1"/>
  <rect x="25" y="7" width="7" height="1"/>
  <rect x="0" y="8" width="7" height="1"/>
  <rect x="16" y="8" width="2" height="1"/>
  <rect x="25" y="8" width="7" height="1"/>
  <rect x="0" y="9" width="7" height="1"/>
  <rect x="17" y="9" width="2" height="1"/>
  <rect x="25" y="9" width="7" height="1"/>
  <rect x="0" y="10" width="7" height="1"/>
  <rect x="18" y="10" width="2" height="1"/>
  <rect x="25" y="10" width="7" height="1"/>
  <rect x="0" y="11" width="7" height="1"/>
  <rect x="19" y="11" width="2" height="1"/>
  <rect x="25" y="11" width="7" height="1"/>
  <rect x="0" y="12" width="7" height="1"/>
  <rect x="20" y="12" width="2" height="1"/>
  <rect x="25" y="12" width="7" height="1"/>
  <rect x="0" y="13" width="7" height="1"/>
  <rect x="21" y="13" width="2" height="1"/>
  <rect x="25" y="13" width="7" height="1"/>
  <rect x="0" y="14" width="8" height="1"/>
  <rect x="22" y="14" width="2" height="1"/>
  <rect x="25" y="14" width="7" height="1"/>
  <rect x="0" y="15" width="9" height="1"/>
  <rect x="23" y="15" width="9" height="1"/>
  <rect x="0" y="16" width="10" height="1"/>
  <rect x="23" y="16" width="9" height="1"/>
  <rect x="0" y="17" width="7" height="1"/>
  <rect x="8" y="17" width="2" height="1"/>
  <rect x="24" y="17" width="8" height="1"/>
  <rect x="0" y="18" width="7" height="1"/>
  <rect x="9" y="18" width="2" height="1"/>
  <rect x="25" y="18" width="7" height="1"/>
  <rect x="0" y="19" width="7" height="1"/>
  <rect x="10" y="19" width="2" height="1"/>
  <rect x="25" y="19" width="7" height="1"/>
  <rect x="0" y="20" width="7" height="1"/>
  <rect x="11" y="20" width="2" height="1"/>
  <rect x="25" y="20" width="7" height="1"/>
  <rect x="0" y="21" width="7" height="1"/>
  <rect x="12" y="21" width="2" height="1"/>
  <rect x="25" y="21" width="7" height="1"/>
  <rect x="0" y="22" width="7" height="1"/>
  <rect x="13" y="22" width="2" height="1"/>
  <rect x="25" y="22" width="7" height="1"/>
  <rect x="0" y="23" width="7" height="1"/>
  <rect x="14" y="23" width="2" height="1"/>
  <rect x="25" y="23" width="7" height="1"/>
  <rect x="0" y="24" width="7" height="1"/>
  <rect x="14" y="24" width="3" height="1"/>
  <rect x="25" y="24" width="7" height="1"/>
  <rect x="0" y="25" width="32" height="1"/>
  <rect x="1" y="26" width="30" height="1"/>
  <rect x="1" y="27" width="30" height="1"/>
  <rect x="2" y="28" width="28" height="1"/>
  <rect x="3" y="29" width="26" height="1"/>
  <rect x="4" y="30" width="24" height="1"/>
  <rect x="6" y="31" width="20" height="1"/>
  </svg>
);

Noysi.displayName = "Noysi";
