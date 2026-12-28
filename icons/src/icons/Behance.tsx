import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Behance = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="5" width="10" height="1"/>
  <rect x="0" y="6" width="14" height="1"/>
  <rect x="0" y="7" width="15" height="1"/>
  <rect x="21" y="7" width="8" height="1"/>
  <rect x="0" y="8" width="15" height="1"/>
  <rect x="21" y="8" width="8" height="1"/>
  <rect x="0" y="9" width="4" height="1"/>
  <rect x="10" y="9" width="5" height="1"/>
  <rect x="0" y="10" width="4" height="1"/>
  <rect x="11" y="10" width="5" height="1"/>
  <rect x="0" y="11" width="4" height="1"/>
  <rect x="11" y="11" width="4" height="1"/>
  <rect x="22" y="11" width="6" height="1"/>
  <rect x="0" y="12" width="4" height="1"/>
  <rect x="11" y="12" width="4" height="1"/>
  <rect x="20" y="12" width="10" height="1"/>
  <rect x="0" y="13" width="4" height="1"/>
  <rect x="10" y="13" width="5" height="1"/>
  <rect x="19" y="13" width="11" height="1"/>
  <rect x="0" y="14" width="14" height="1"/>
  <rect x="19" y="14" width="4" height="1"/>
  <rect x="27" y="14" width="4" height="1"/>
  <rect x="0" y="15" width="14" height="1"/>
  <rect x="18" y="15" width="4" height="1"/>
  <rect x="28" y="15" width="3" height="1"/>
  <rect x="0" y="16" width="15" height="1"/>
  <rect x="18" y="16" width="4" height="1"/>
  <rect x="28" y="16" width="4" height="1"/>
  <rect x="0" y="17" width="4" height="1"/>
  <rect x="11" y="17" width="5" height="1"/>
  <rect x="18" y="17" width="14" height="1"/>
  <rect x="0" y="18" width="4" height="1"/>
  <rect x="12" y="18" width="4" height="1"/>
  <rect x="18" y="18" width="14" height="1"/>
  <rect x="0" y="19" width="4" height="1"/>
  <rect x="12" y="19" width="4" height="1"/>
  <rect x="18" y="19" width="14" height="1"/>
  <rect x="0" y="20" width="4" height="1"/>
  <rect x="12" y="20" width="4" height="1"/>
  <rect x="18" y="20" width="4" height="1"/>
  <rect x="0" y="21" width="4" height="1"/>
  <rect x="12" y="21" width="4" height="1"/>
  <rect x="18" y="21" width="4" height="1"/>
  <rect x="0" y="22" width="5" height="1"/>
  <rect x="10" y="22" width="6" height="1"/>
  <rect x="19" y="22" width="4" height="1"/>
  <rect x="28" y="22" width="3" height="1"/>
  <rect x="0" y="23" width="16" height="1"/>
  <rect x="19" y="23" width="12" height="1"/>
  <rect x="0" y="24" width="15" height="1"/>
  <rect x="20" y="24" width="10" height="1"/>
  <rect x="0" y="25" width="13" height="1"/>
  <rect x="21" y="25" width="8" height="1"/>
  <rect x="24" y="26" width="2" height="1"/>
  </svg>
);

Behance.displayName = "Behance";
