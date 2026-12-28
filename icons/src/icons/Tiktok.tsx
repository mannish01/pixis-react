import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Tiktok = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="17" y="0" width="5" height="1"/>
  <rect x="17" y="1" width="5" height="1"/>
  <rect x="17" y="2" width="5" height="1"/>
  <rect x="17" y="3" width="6" height="1"/>
  <rect x="17" y="4" width="6" height="1"/>
  <rect x="17" y="5" width="7" height="1"/>
  <rect x="17" y="6" width="8" height="1"/>
  <rect x="17" y="7" width="11" height="1"/>
  <rect x="17" y="8" width="13" height="1"/>
  <rect x="17" y="9" width="13" height="1"/>
  <rect x="17" y="10" width="13" height="1"/>
  <rect x="17" y="11" width="5" height="1"/>
  <rect x="23" y="11" width="7" height="1"/>
  <rect x="9" y="12" width="5" height="1"/>
  <rect x="17" y="12" width="5" height="1"/>
  <rect x="25" y="12" width="5" height="1"/>
  <rect x="7" y="13" width="7" height="1"/>
  <rect x="17" y="13" width="5" height="1"/>
  <rect x="5" y="14" width="9" height="1"/>
  <rect x="17" y="14" width="5" height="1"/>
  <rect x="4" y="15" width="10" height="1"/>
  <rect x="17" y="15" width="5" height="1"/>
  <rect x="4" y="16" width="10" height="1"/>
  <rect x="17" y="16" width="5" height="1"/>
  <rect x="3" y="17" width="11" height="1"/>
  <rect x="17" y="17" width="5" height="1"/>
  <rect x="3" y="18" width="7" height="1"/>
  <rect x="17" y="18" width="5" height="1"/>
  <rect x="2" y="19" width="7" height="1"/>
  <rect x="17" y="19" width="5" height="1"/>
  <rect x="2" y="20" width="6" height="1"/>
  <rect x="17" y="20" width="5" height="1"/>
  <rect x="2" y="21" width="6" height="1"/>
  <rect x="17" y="21" width="5" height="1"/>
  <rect x="2" y="22" width="6" height="1"/>
  <rect x="17" y="22" width="5" height="1"/>
  <rect x="2" y="23" width="6" height="1"/>
  <rect x="17" y="23" width="5" height="1"/>
  <rect x="2" y="24" width="6" height="1"/>
  <rect x="16" y="24" width="6" height="1"/>
  <rect x="3" y="25" width="6" height="1"/>
  <rect x="15" y="25" width="6" height="1"/>
  <rect x="3" y="26" width="7" height="1"/>
  <rect x="14" y="26" width="7" height="1"/>
  <rect x="4" y="27" width="16" height="1"/>
  <rect x="5" y="28" width="15" height="1"/>
  <rect x="5" y="29" width="14" height="1"/>
  <rect x="7" y="30" width="10" height="1"/>
  <rect x="9" y="31" width="6" height="1"/>
  </svg>
);

Tiktok.displayName = "Tiktok";
