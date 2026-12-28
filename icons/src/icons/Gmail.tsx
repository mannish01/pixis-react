import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Gmail = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="4" width="3" height="1"/>
  <rect x="27" y="4" width="3" height="1"/>
  <rect x="1" y="5" width="5" height="1"/>
  <rect x="26" y="5" width="5" height="1"/>
  <rect x="0" y="6" width="8" height="1"/>
  <rect x="24" y="6" width="8" height="1"/>
  <rect x="0" y="7" width="9" height="1"/>
  <rect x="23" y="7" width="9" height="1"/>
  <rect x="0" y="8" width="10" height="1"/>
  <rect x="22" y="8" width="10" height="1"/>
  <rect x="0" y="9" width="12" height="1"/>
  <rect x="20" y="9" width="12" height="1"/>
  <rect x="0" y="10" width="13" height="1"/>
  <rect x="19" y="10" width="13" height="1"/>
  <rect x="0" y="11" width="14" height="1"/>
  <rect x="18" y="11" width="14" height="1"/>
  <rect x="0" y="12" width="32" height="1"/>
  <rect x="0" y="13" width="32" height="1"/>
  <rect x="0" y="14" width="32" height="1"/>
  <rect x="0" y="15" width="32" height="1"/>
  <rect x="0" y="16" width="7" height="1"/>
  <rect x="8" y="16" width="16" height="1"/>
  <rect x="25" y="16" width="7" height="1"/>
  <rect x="0" y="17" width="7" height="1"/>
  <rect x="10" y="17" width="12" height="1"/>
  <rect x="25" y="17" width="7" height="1"/>
  <rect x="0" y="18" width="7" height="1"/>
  <rect x="11" y="18" width="10" height="1"/>
  <rect x="25" y="18" width="7" height="1"/>
  <rect x="0" y="19" width="7" height="1"/>
  <rect x="12" y="19" width="8" height="1"/>
  <rect x="25" y="19" width="7" height="1"/>
  <rect x="0" y="20" width="7" height="1"/>
  <rect x="14" y="20" width="4" height="1"/>
  <rect x="25" y="20" width="7" height="1"/>
  <rect x="0" y="21" width="7" height="1"/>
  <rect x="15" y="21" width="2" height="1"/>
  <rect x="25" y="21" width="7" height="1"/>
  <rect x="0" y="22" width="7" height="1"/>
  <rect x="25" y="22" width="7" height="1"/>
  <rect x="0" y="23" width="7" height="1"/>
  <rect x="25" y="23" width="7" height="1"/>
  <rect x="0" y="24" width="7" height="1"/>
  <rect x="25" y="24" width="7" height="1"/>
  <rect x="0" y="25" width="7" height="1"/>
  <rect x="25" y="25" width="7" height="1"/>
  <rect x="0" y="26" width="7" height="1"/>
  <rect x="25" y="26" width="7" height="1"/>
  <rect x="1" y="27" width="6" height="1"/>
  <rect x="25" y="27" width="6" height="1"/>
  </svg>
);

Gmail.displayName = "Gmail";
