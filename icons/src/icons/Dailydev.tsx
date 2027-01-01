import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Dailydev = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="8" y="7" width="2" height="1"/>
  <rect x="22" y="7" width="2" height="1"/>
  <rect x="7" y="8" width="4" height="1"/>
  <rect x="21" y="8" width="4" height="1"/>
  <rect x="6" y="9" width="6" height="1"/>
  <rect x="20" y="9" width="6" height="1"/>
  <rect x="5" y="10" width="8" height="1"/>
  <rect x="19" y="10" width="5" height="1"/>
  <rect x="25" y="10" width="2" height="1"/>
  <rect x="4" y="11" width="10" height="1"/>
  <rect x="18" y="11" width="5" height="1"/>
  <rect x="24" y="11" width="4" height="1"/>
  <rect x="3" y="12" width="5" height="1"/>
  <rect x="10" y="12" width="5" height="1"/>
  <rect x="17" y="12" width="5" height="1"/>
  <rect x="24" y="12" width="5" height="1"/>
  <rect x="2" y="13" width="5" height="1"/>
  <rect x="11" y="13" width="3" height="1"/>
  <rect x="16" y="13" width="5" height="1"/>
  <rect x="25" y="13" width="5" height="1"/>
  <rect x="1" y="14" width="5" height="1"/>
  <rect x="12" y="14" width="1" height="1"/>
  <rect x="15" y="14" width="5" height="1"/>
  <rect x="26" y="14" width="5" height="1"/>
  <rect x="0" y="15" width="5" height="1"/>
  <rect x="14" y="15" width="5" height="1"/>
  <rect x="27" y="15" width="5" height="1"/>
  <rect x="0" y="16" width="5" height="1"/>
  <rect x="13" y="16" width="5" height="1"/>
  <rect x="27" y="16" width="5" height="1"/>
  <rect x="1" y="17" width="5" height="1"/>
  <rect x="12" y="17" width="5" height="1"/>
  <rect x="26" y="17" width="5" height="1"/>
  <rect x="2" y="18" width="5" height="1"/>
  <rect x="11" y="18" width="5" height="1"/>
  <rect x="25" y="18" width="5" height="1"/>
  <rect x="3" y="19" width="5" height="1"/>
  <rect x="10" y="19" width="5" height="1"/>
  <rect x="24" y="19" width="5" height="1"/>
  <rect x="4" y="20" width="4" height="1"/>
  <rect x="9" y="20" width="5" height="1"/>
  <rect x="23" y="20" width="5" height="1"/>
  <rect x="5" y="21" width="2" height="1"/>
  <rect x="8" y="21" width="5" height="1"/>
  <rect x="22" y="21" width="5" height="1"/>
  <rect x="6" y="22" width="6" height="1"/>
  <rect x="21" y="22" width="5" height="1"/>
  <rect x="7" y="23" width="4" height="1"/>
  <rect x="21" y="23" width="4" height="1"/>
  <rect x="8" y="24" width="2" height="1"/>
  <rect x="22" y="24" width="2" height="1"/>
  </svg>
);

Dailydev.displayName = "Dailydev";
