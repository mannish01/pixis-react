import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Cassandra = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="13" y="9" width="9" height="1"/>
  <rect x="10" y="10" width="3" height="1"/>
  <rect x="14" y="10" width="13" height="1"/>
  <rect x="8" y="11" width="1" height="1"/>
  <rect x="10" y="11" width="3" height="1"/>
  <rect x="14" y="11" width="6" height="1"/>
  <rect x="22" y="11" width="7" height="1"/>
  <rect x="6" y="12" width="2" height="1"/>
  <rect x="10" y="12" width="2" height="1"/>
  <rect x="13" y="12" width="1" height="1"/>
  <rect x="17" y="12" width="1" height="1"/>
  <rect x="19" y="12" width="1" height="1"/>
  <rect x="22" y="12" width="7" height="1"/>
  <rect x="4" y="13" width="5" height="1"/>
  <rect x="10" y="13" width="2" height="1"/>
  <rect x="19" y="13" width="1" height="1"/>
  <rect x="22" y="13" width="5" height="1"/>
  <rect x="3" y="14" width="1" height="1"/>
  <rect x="5" y="14" width="4" height="1"/>
  <rect x="10" y="14" width="3" height="1"/>
  <rect x="18" y="14" width="2" height="1"/>
  <rect x="21" y="14" width="7" height="1"/>
  <rect x="2" y="15" width="1" height="1"/>
  <rect x="6" y="15" width="3" height="1"/>
  <rect x="13" y="15" width="1" height="1"/>
  <rect x="18" y="15" width="1" height="1"/>
  <rect x="21" y="15" width="6" height="1"/>
  <rect x="6" y="16" width="4" height="1"/>
  <rect x="14" y="16" width="1" height="1"/>
  <rect x="16" y="16" width="3" height="1"/>
  <rect x="20" y="16" width="5" height="1"/>
  <rect x="7" y="17" width="4" height="1"/>
  <rect x="14" y="17" width="3" height="1"/>
  <rect x="19" y="17" width="6" height="1"/>
  <rect x="6" y="18" width="7" height="1"/>
  <rect x="17" y="18" width="6" height="1"/>
  <rect x="11" y="19" width="9" height="1"/>
  <rect x="13" y="20" width="1" height="1"/>
  <rect x="17" y="20" width="1" height="1"/>
  </svg>
);

Cassandra.displayName = "Cassandra";
