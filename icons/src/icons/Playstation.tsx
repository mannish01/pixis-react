import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Playstation = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="12" y="4" width="4" height="1"/>
  <rect x="12" y="5" width="7" height="1"/>
  <rect x="12" y="6" width="10" height="1"/>
  <rect x="12" y="7" width="11" height="1"/>
  <rect x="12" y="8" width="5" height="1"/>
  <rect x="19" y="8" width="5" height="1"/>
  <rect x="12" y="9" width="5" height="1"/>
  <rect x="19" y="9" width="5" height="1"/>
  <rect x="12" y="10" width="5" height="1"/>
  <rect x="19" y="10" width="6" height="1"/>
  <rect x="12" y="11" width="5" height="1"/>
  <rect x="19" y="11" width="6" height="1"/>
  <rect x="12" y="12" width="5" height="1"/>
  <rect x="19" y="12" width="6" height="1"/>
  <rect x="12" y="13" width="5" height="1"/>
  <rect x="19" y="13" width="6" height="1"/>
  <rect x="12" y="14" width="5" height="1"/>
  <rect x="19" y="14" width="6" height="1"/>
  <rect x="12" y="15" width="5" height="1"/>
  <rect x="19" y="15" width="6" height="1"/>
  <rect x="12" y="16" width="5" height="1"/>
  <rect x="19" y="16" width="5" height="1"/>
  <rect x="12" y="17" width="5" height="1"/>
  <rect x="20" y="17" width="3" height="1"/>
  <rect x="9" y="18" width="2" height="1"/>
  <rect x="12" y="18" width="5" height="1"/>
  <rect x="6" y="19" width="5" height="1"/>
  <rect x="12" y="19" width="5" height="1"/>
  <rect x="20" y="19" width="8" height="1"/>
  <rect x="3" y="20" width="8" height="1"/>
  <rect x="12" y="20" width="5" height="1"/>
  <rect x="18" y="20" width="13" height="1"/>
  <rect x="1" y="21" width="8" height="1"/>
  <rect x="12" y="21" width="5" height="1"/>
  <rect x="18" y="21" width="5" height="1"/>
  <rect x="27" y="21" width="5" height="1"/>
  <rect x="0" y="22" width="6" height="1"/>
  <rect x="12" y="22" width="5" height="1"/>
  <rect x="18" y="22" width="2" height="1"/>
  <rect x="25" y="22" width="7" height="1"/>
  <rect x="0" y="23" width="5" height="1"/>
  <rect x="9" y="23" width="2" height="1"/>
  <rect x="12" y="23" width="5" height="1"/>
  <rect x="23" y="23" width="8" height="1"/>
  <rect x="2" y="24" width="9" height="1"/>
  <rect x="12" y="24" width="5" height="1"/>
  <rect x="20" y="24" width="8" height="1"/>
  <rect x="5" y="25" width="6" height="1"/>
  <rect x="12" y="25" width="5" height="1"/>
  <rect x="18" y="25" width="8" height="1"/>
  <rect x="12" y="26" width="5" height="1"/>
  <rect x="18" y="26" width="5" height="1"/>
  <rect x="14" y="27" width="3" height="1"/>
  <rect x="18" y="27" width="2" height="1"/>
  </svg>
);

Playstation.displayName = "Playstation";
