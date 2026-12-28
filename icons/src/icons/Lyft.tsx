import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Lyft = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="5" width="4" height="1"/>
  <rect x="22" y="5" width="4" height="1"/>
  <rect x="0" y="6" width="5" height="1"/>
  <rect x="20" y="6" width="8" height="1"/>
  <rect x="0" y="7" width="5" height="1"/>
  <rect x="19" y="7" width="10" height="1"/>
  <rect x="0" y="8" width="5" height="1"/>
  <rect x="19" y="8" width="11" height="1"/>
  <rect x="0" y="9" width="5" height="1"/>
  <rect x="18" y="9" width="12" height="1"/>
  <rect x="0" y="10" width="5" height="1"/>
  <rect x="6" y="10" width="4" height="1"/>
  <rect x="12" y="10" width="5" height="1"/>
  <rect x="18" y="10" width="5" height="1"/>
  <rect x="25" y="10" width="7" height="1"/>
  <rect x="0" y="11" width="5" height="1"/>
  <rect x="6" y="11" width="5" height="1"/>
  <rect x="12" y="11" width="5" height="1"/>
  <rect x="18" y="11" width="5" height="1"/>
  <rect x="26" y="11" width="6" height="1"/>
  <rect x="0" y="12" width="5" height="1"/>
  <rect x="6" y="12" width="5" height="1"/>
  <rect x="12" y="12" width="5" height="1"/>
  <rect x="18" y="12" width="6" height="1"/>
  <rect x="26" y="12" width="6" height="1"/>
  <rect x="0" y="13" width="5" height="1"/>
  <rect x="6" y="13" width="5" height="1"/>
  <rect x="12" y="13" width="5" height="1"/>
  <rect x="18" y="13" width="7" height="1"/>
  <rect x="26" y="13" width="6" height="1"/>
  <rect x="0" y="14" width="5" height="1"/>
  <rect x="6" y="14" width="5" height="1"/>
  <rect x="12" y="14" width="5" height="1"/>
  <rect x="18" y="14" width="7" height="1"/>
  <rect x="26" y="14" width="6" height="1"/>
  <rect x="0" y="15" width="5" height="1"/>
  <rect x="6" y="15" width="5" height="1"/>
  <rect x="12" y="15" width="5" height="1"/>
  <rect x="18" y="15" width="7" height="1"/>
  <rect x="26" y="15" width="4" height="1"/>
  <rect x="0" y="16" width="5" height="1"/>
  <rect x="6" y="16" width="5" height="1"/>
  <rect x="12" y="16" width="5" height="1"/>
  <rect x="18" y="16" width="7" height="1"/>
  <rect x="26" y="16" width="5" height="1"/>
  <rect x="0" y="17" width="5" height="1"/>
  <rect x="6" y="17" width="11" height="1"/>
  <rect x="18" y="17" width="5" height="1"/>
  <rect x="26" y="17" width="6" height="1"/>
  <rect x="0" y="18" width="5" height="1"/>
  <rect x="6" y="18" width="11" height="1"/>
  <rect x="18" y="18" width="4" height="1"/>
  <rect x="26" y="18" width="6" height="1"/>
  <rect x="0" y="19" width="5" height="1"/>
  <rect x="6" y="19" width="11" height="1"/>
  <rect x="18" y="19" width="4" height="1"/>
  <rect x="27" y="19" width="5" height="1"/>
  <rect x="1" y="20" width="4" height="1"/>
  <rect x="7" y="20" width="10" height="1"/>
  <rect x="18" y="20" width="3" height="1"/>
  <rect x="28" y="20" width="4" height="1"/>
  <rect x="2" y="21" width="4" height="1"/>
  <rect x="8" y="21" width="3" height="1"/>
  <rect x="12" y="21" width="5" height="1"/>
  <rect x="18" y="21" width="2" height="1"/>
  <rect x="30" y="21" width="2" height="1"/>
  <rect x="7" y="22" width="1" height="1"/>
  <rect x="11" y="22" width="6" height="1"/>
  <rect x="7" y="23" width="9" height="1"/>
  <rect x="7" y="24" width="9" height="1"/>
  <rect x="7" y="25" width="8" height="1"/>
  <rect x="8" y="26" width="5" height="1"/>
  </svg>
);

Lyft.displayName = "Lyft";
