import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Plex = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="10" y="9" width="3" height="1"/>
  <rect x="10" y="10" width="3" height="1"/>
  <rect x="0" y="11" width="2" height="1"/>
  <rect x="4" y="11" width="3" height="1"/>
  <rect x="10" y="11" width="3" height="1"/>
  <rect x="17" y="11" width="3" height="1"/>
  <rect x="23" y="11" width="2" height="1"/>
  <rect x="29" y="11" width="2" height="1"/>
  <rect x="0" y="12" width="8" height="1"/>
  <rect x="10" y="12" width="3" height="1"/>
  <rect x="15" y="12" width="7" height="1"/>
  <rect x="23" y="12" width="3" height="1"/>
  <rect x="28" y="12" width="3" height="1"/>
  <rect x="0" y="13" width="9" height="1"/>
  <rect x="10" y="13" width="3" height="1"/>
  <rect x="15" y="13" width="3" height="1"/>
  <rect x="19" y="13" width="4" height="1"/>
  <rect x="24" y="13" width="3" height="1"/>
  <rect x="28" y="13" width="3" height="1"/>
  <rect x="0" y="14" width="3" height="1"/>
  <rect x="6" y="14" width="3" height="1"/>
  <rect x="10" y="14" width="3" height="1"/>
  <rect x="14" y="14" width="3" height="1"/>
  <rect x="20" y="14" width="3" height="1"/>
  <rect x="24" y="14" width="4" height="1"/>
  <rect x="29" y="14" width="1" height="1"/>
  <rect x="0" y="15" width="3" height="1"/>
  <rect x="7" y="15" width="6" height="1"/>
  <rect x="14" y="15" width="9" height="1"/>
  <rect x="25" y="15" width="3" height="1"/>
  <rect x="0" y="16" width="3" height="1"/>
  <rect x="7" y="16" width="6" height="1"/>
  <rect x="14" y="16" width="9" height="1"/>
  <rect x="25" y="16" width="3" height="1"/>
  <rect x="0" y="17" width="3" height="1"/>
  <rect x="6" y="17" width="3" height="1"/>
  <rect x="10" y="17" width="3" height="1"/>
  <rect x="14" y="17" width="3" height="1"/>
  <rect x="24" y="17" width="3" height="1"/>
  <rect x="28" y="17" width="2" height="1"/>
  <rect x="0" y="18" width="9" height="1"/>
  <rect x="11" y="18" width="3" height="1"/>
  <rect x="15" y="18" width="8" height="1"/>
  <rect x="24" y="18" width="3" height="1"/>
  <rect x="28" y="18" width="3" height="1"/>
  <rect x="0" y="19" width="8" height="1"/>
  <rect x="11" y="19" width="3" height="1"/>
  <rect x="16" y="19" width="6" height="1"/>
  <rect x="23" y="19" width="3" height="1"/>
  <rect x="28" y="19" width="4" height="1"/>
  <rect x="0" y="20" width="3" height="1"/>
  <rect x="4" y="20" width="2" height="1"/>
  <rect x="12" y="20" width="1" height="1"/>
  <rect x="18" y="20" width="2" height="1"/>
  <rect x="29" y="20" width="2" height="1"/>
  <rect x="0" y="21" width="3" height="1"/>
  <rect x="0" y="22" width="2" height="1"/>
  </svg>
);

Plex.displayName = "Plex";
