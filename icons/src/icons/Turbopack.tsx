import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Turbopack = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="15" y="0" width="2" height="1"/>
  <rect x="13" y="1" width="6" height="1"/>
  <rect x="12" y="2" width="8" height="1"/>
  <rect x="10" y="3" width="12" height="1"/>
  <rect x="8" y="4" width="7" height="1"/>
  <rect x="17" y="4" width="7" height="1"/>
  <rect x="7" y="5" width="6" height="1"/>
  <rect x="19" y="5" width="7" height="1"/>
  <rect x="7" y="6" width="5" height="1"/>
  <rect x="15" y="6" width="2" height="1"/>
  <rect x="20" y="6" width="7" height="1"/>
  <rect x="3" y="7" width="2" height="1"/>
  <rect x="7" y="7" width="3" height="1"/>
  <rect x="13" y="7" width="6" height="1"/>
  <rect x="22" y="7" width="7" height="1"/>
  <rect x="2" y="8" width="3" height="1"/>
  <rect x="7" y="8" width="1" height="1"/>
  <rect x="11" y="8" width="10" height="1"/>
  <rect x="24" y="8" width="6" height="1"/>
  <rect x="2" y="9" width="3" height="1"/>
  <rect x="10" y="9" width="12" height="1"/>
  <rect x="26" y="9" width="4" height="1"/>
  <rect x="2" y="10" width="3" height="1"/>
  <rect x="8" y="10" width="16" height="1"/>
  <rect x="27" y="10" width="3" height="1"/>
  <rect x="2" y="11" width="3" height="1"/>
  <rect x="10" y="11" width="14" height="1"/>
  <rect x="29" y="11" width="1" height="1"/>
  <rect x="2" y="12" width="3" height="1"/>
  <rect x="7" y="12" width="1" height="1"/>
  <rect x="11" y="12" width="11" height="1"/>
  <rect x="27" y="12" width="1" height="1"/>
  <rect x="2" y="13" width="3" height="1"/>
  <rect x="7" y="13" width="3" height="1"/>
  <rect x="13" y="13" width="7" height="1"/>
  <rect x="27" y="13" width="2" height="1"/>
  <rect x="2" y="14" width="3" height="1"/>
  <rect x="7" y="14" width="5" height="1"/>
  <rect x="15" y="14" width="4" height="1"/>
  <rect x="27" y="14" width="3" height="1"/>
  <rect x="2" y="15" width="3" height="1"/>
  <rect x="7" y="15" width="6" height="1"/>
  <rect x="27" y="15" width="3" height="1"/>
  <rect x="2" y="16" width="3" height="1"/>
  <rect x="7" y="16" width="8" height="1"/>
  <rect x="27" y="16" width="3" height="1"/>
  <rect x="2" y="17" width="3" height="1"/>
  <rect x="7" y="17" width="9" height="1"/>
  <rect x="27" y="17" width="3" height="1"/>
  <rect x="2" y="18" width="3" height="1"/>
  <rect x="7" y="18" width="9" height="1"/>
  <rect x="27" y="18" width="3" height="1"/>
  <rect x="2" y="19" width="3" height="1"/>
  <rect x="7" y="19" width="9" height="1"/>
  <rect x="27" y="19" width="3" height="1"/>
  <rect x="2" y="20" width="3" height="1"/>
  <rect x="7" y="20" width="9" height="1"/>
  <rect x="27" y="20" width="3" height="1"/>
  <rect x="2" y="21" width="3" height="1"/>
  <rect x="8" y="21" width="8" height="1"/>
  <rect x="27" y="21" width="3" height="1"/>
  <rect x="2" y="22" width="4" height="1"/>
  <rect x="10" y="22" width="6" height="1"/>
  <rect x="26" y="22" width="4" height="1"/>
  <rect x="2" y="23" width="6" height="1"/>
  <rect x="11" y="23" width="5" height="1"/>
  <rect x="24" y="23" width="6" height="1"/>
  <rect x="3" y="24" width="7" height="1"/>
  <rect x="13" y="24" width="3" height="1"/>
  <rect x="22" y="24" width="7" height="1"/>
  <rect x="5" y="25" width="7" height="1"/>
  <rect x="15" y="25" width="1" height="1"/>
  <rect x="20" y="25" width="7" height="1"/>
  <rect x="6" y="26" width="7" height="1"/>
  <rect x="19" y="26" width="7" height="1"/>
  <rect x="8" y="27" width="6" height="1"/>
  <rect x="17" y="27" width="7" height="1"/>
  <rect x="10" y="28" width="2" height="1"/>
  <rect x="15" y="28" width="7" height="1"/>
  <rect x="13" y="29" width="7" height="1"/>
  <rect x="13" y="30" width="6" height="1"/>
  <rect x="15" y="31" width="2" height="1"/>
  </svg>
);

Turbopack.displayName = "Turbopack";
