import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Edgedb = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="20" y="9" width="1" height="1"/>
  <rect x="20" y="10" width="1" height="1"/>
  <rect x="20" y="11" width="1" height="1"/>
  <rect x="20" y="12" width="1" height="1"/>
  <rect x="0" y="13" width="3" height="1"/>
  <rect x="5" y="13" width="2" height="1"/>
  <rect x="11" y="13" width="2" height="1"/>
  <rect x="15" y="13" width="3" height="1"/>
  <rect x="20" y="13" width="1" height="1"/>
  <rect x="23" y="13" width="3" height="1"/>
  <rect x="28" y="13" width="3" height="1"/>
  <rect x="0" y="14" width="1" height="1"/>
  <rect x="5" y="14" width="1" height="1"/>
  <rect x="7" y="14" width="1" height="1"/>
  <rect x="10" y="14" width="1" height="1"/>
  <rect x="12" y="14" width="1" height="1"/>
  <rect x="15" y="14" width="1" height="1"/>
  <rect x="20" y="14" width="1" height="1"/>
  <rect x="23" y="14" width="1" height="1"/>
  <rect x="26" y="14" width="1" height="1"/>
  <rect x="28" y="14" width="4" height="1"/>
  <rect x="0" y="15" width="2" height="1"/>
  <rect x="5" y="15" width="1" height="1"/>
  <rect x="7" y="15" width="2" height="1"/>
  <rect x="10" y="15" width="1" height="1"/>
  <rect x="15" y="15" width="2" height="1"/>
  <rect x="20" y="15" width="1" height="1"/>
  <rect x="23" y="15" width="1" height="1"/>
  <rect x="26" y="15" width="1" height="1"/>
  <rect x="28" y="15" width="4" height="1"/>
  <rect x="0" y="16" width="1" height="1"/>
  <rect x="5" y="16" width="1" height="1"/>
  <rect x="7" y="16" width="2" height="1"/>
  <rect x="10" y="16" width="1" height="1"/>
  <rect x="12" y="16" width="2" height="1"/>
  <rect x="15" y="16" width="1" height="1"/>
  <rect x="20" y="16" width="1" height="1"/>
  <rect x="23" y="16" width="1" height="1"/>
  <rect x="26" y="16" width="1" height="1"/>
  <rect x="28" y="16" width="1" height="1"/>
  <rect x="31" y="16" width="1" height="1"/>
  <rect x="0" y="17" width="2" height="1"/>
  <rect x="5" y="17" width="1" height="1"/>
  <rect x="7" y="17" width="1" height="1"/>
  <rect x="10" y="17" width="1" height="1"/>
  <rect x="12" y="17" width="2" height="1"/>
  <rect x="15" y="17" width="1" height="1"/>
  <rect x="20" y="17" width="1" height="1"/>
  <rect x="23" y="17" width="4" height="1"/>
  <rect x="28" y="17" width="4" height="1"/>
  <rect x="0" y="18" width="3" height="1"/>
  <rect x="5" y="18" width="2" height="1"/>
  <rect x="11" y="18" width="1" height="1"/>
  <rect x="15" y="18" width="3" height="1"/>
  <rect x="20" y="18" width="1" height="1"/>
  <rect x="24" y="18" width="2" height="1"/>
  <rect x="29" y="18" width="2" height="1"/>
  <rect x="20" y="19" width="1" height="1"/>
  <rect x="20" y="20" width="1" height="1"/>
  <rect x="20" y="21" width="1" height="1"/>
  <rect x="20" y="22" width="1" height="1"/>
  </svg>
);

Edgedb.displayName = "Edgedb";
