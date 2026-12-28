import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Sqlite = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="26" y="0" width="3" height="1"/>
  <rect x="4" y="1" width="19" height="1"/>
  <rect x="24" y="1" width="6" height="1"/>
  <rect x="2" y="2" width="20" height="1"/>
  <rect x="23" y="2" width="7" height="1"/>
  <rect x="2" y="3" width="28" height="1"/>
  <rect x="2" y="4" width="19" height="1"/>
  <rect x="22" y="4" width="8" height="1"/>
  <rect x="2" y="5" width="18" height="1"/>
  <rect x="21" y="5" width="4" height="1"/>
  <rect x="26" y="5" width="4" height="1"/>
  <rect x="2" y="6" width="28" height="1"/>
  <rect x="2" y="7" width="17" height="1"/>
  <rect x="20" y="7" width="4" height="1"/>
  <rect x="25" y="7" width="5" height="1"/>
  <rect x="2" y="8" width="21" height="1"/>
  <rect x="24" y="8" width="5" height="1"/>
  <rect x="2" y="9" width="16" height="1"/>
  <rect x="19" y="9" width="4" height="1"/>
  <rect x="24" y="9" width="5" height="1"/>
  <rect x="2" y="10" width="16" height="1"/>
  <rect x="19" y="10" width="3" height="1"/>
  <rect x="23" y="10" width="6" height="1"/>
  <rect x="2" y="11" width="15" height="1"/>
  <rect x="18" y="11" width="4" height="1"/>
  <rect x="23" y="11" width="5" height="1"/>
  <rect x="2" y="12" width="15" height="1"/>
  <rect x="18" y="12" width="3" height="1"/>
  <rect x="22" y="12" width="6" height="1"/>
  <rect x="2" y="13" width="15" height="1"/>
  <rect x="18" y="13" width="3" height="1"/>
  <rect x="22" y="13" width="5" height="1"/>
  <rect x="2" y="14" width="18" height="1"/>
  <rect x="21" y="14" width="5" height="1"/>
  <rect x="2" y="15" width="14" height="1"/>
  <rect x="17" y="15" width="3" height="1"/>
  <rect x="21" y="15" width="4" height="1"/>
  <rect x="2" y="16" width="14" height="1"/>
  <rect x="17" y="16" width="3" height="1"/>
  <rect x="21" y="16" width="3" height="1"/>
  <rect x="2" y="17" width="14" height="1"/>
  <rect x="17" y="17" width="2" height="1"/>
  <rect x="20" y="17" width="4" height="1"/>
  <rect x="2" y="18" width="13" height="1"/>
  <rect x="16" y="18" width="3" height="1"/>
  <rect x="20" y="18" width="4" height="1"/>
  <rect x="2" y="19" width="13" height="1"/>
  <rect x="16" y="19" width="3" height="1"/>
  <rect x="20" y="19" width="3" height="1"/>
  <rect x="2" y="20" width="20" height="1"/>
  <rect x="2" y="21" width="14" height="1"/>
  <rect x="17" y="21" width="1" height="1"/>
  <rect x="19" y="21" width="2" height="1"/>
  <rect x="2" y="22" width="14" height="1"/>
  <rect x="17" y="22" width="1" height="1"/>
  <rect x="19" y="22" width="1" height="1"/>
  <rect x="2" y="23" width="14" height="1"/>
  <rect x="17" y="23" width="1" height="1"/>
  <rect x="2" y="24" width="16" height="1"/>
  <rect x="2" y="25" width="15" height="1"/>
  <rect x="2" y="26" width="15" height="1"/>
  <rect x="2" y="27" width="15" height="1"/>
  </svg>
);

Sqlite.displayName = "Sqlite";
