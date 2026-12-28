import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Binance = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="15" y="1" width="2" height="1"/>
  <rect x="14" y="2" width="4" height="1"/>
  <rect x="13" y="3" width="6" height="1"/>
  <rect x="12" y="4" width="8" height="1"/>
  <rect x="11" y="5" width="10" height="1"/>
  <rect x="10" y="6" width="12" height="1"/>
  <rect x="9" y="7" width="14" height="1"/>
  <rect x="8" y="8" width="7" height="1"/>
  <rect x="17" y="8" width="7" height="1"/>
  <rect x="7" y="9" width="7" height="1"/>
  <rect x="18" y="9" width="7" height="1"/>
  <rect x="7" y="10" width="6" height="1"/>
  <rect x="19" y="10" width="6" height="1"/>
  <rect x="8" y="11" width="4" height="1"/>
  <rect x="20" y="11" width="4" height="1"/>
  <rect x="9" y="12" width="2" height="1"/>
  <rect x="21" y="12" width="2" height="1"/>
  <rect x="3" y="13" width="2" height="1"/>
  <rect x="15" y="13" width="2" height="1"/>
  <rect x="27" y="13" width="2" height="1"/>
  <rect x="2" y="14" width="4" height="1"/>
  <rect x="14" y="14" width="4" height="1"/>
  <rect x="26" y="14" width="4" height="1"/>
  <rect x="1" y="15" width="6" height="1"/>
  <rect x="13" y="15" width="6" height="1"/>
  <rect x="25" y="15" width="6" height="1"/>
  <rect x="1" y="16" width="6" height="1"/>
  <rect x="13" y="16" width="6" height="1"/>
  <rect x="25" y="16" width="6" height="1"/>
  <rect x="2" y="17" width="4" height="1"/>
  <rect x="14" y="17" width="4" height="1"/>
  <rect x="26" y="17" width="4" height="1"/>
  <rect x="3" y="18" width="2" height="1"/>
  <rect x="15" y="18" width="2" height="1"/>
  <rect x="27" y="18" width="2" height="1"/>
  <rect x="9" y="19" width="2" height="1"/>
  <rect x="21" y="19" width="2" height="1"/>
  <rect x="8" y="20" width="4" height="1"/>
  <rect x="20" y="20" width="4" height="1"/>
  <rect x="7" y="21" width="6" height="1"/>
  <rect x="19" y="21" width="6" height="1"/>
  <rect x="7" y="22" width="7" height="1"/>
  <rect x="18" y="22" width="7" height="1"/>
  <rect x="8" y="23" width="7" height="1"/>
  <rect x="17" y="23" width="7" height="1"/>
  <rect x="9" y="24" width="14" height="1"/>
  <rect x="10" y="25" width="12" height="1"/>
  <rect x="11" y="26" width="10" height="1"/>
  <rect x="12" y="27" width="8" height="1"/>
  <rect x="13" y="28" width="6" height="1"/>
  <rect x="14" y="29" width="4" height="1"/>
  <rect x="15" y="30" width="2" height="1"/>
  </svg>
);

Binance.displayName = "Binance";
