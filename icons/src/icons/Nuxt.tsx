import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Nuxt = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="10" y="6" width="4" height="1"/>
  <rect x="10" y="7" width="4" height="1"/>
  <rect x="9" y="8" width="6" height="1"/>
  <rect x="9" y="9" width="7" height="1"/>
  <rect x="20" y="9" width="3" height="1"/>
  <rect x="8" y="10" width="8" height="1"/>
  <rect x="20" y="10" width="4" height="1"/>
  <rect x="7" y="11" width="4" height="1"/>
  <rect x="13" y="11" width="4" height="1"/>
  <rect x="19" y="11" width="6" height="1"/>
  <rect x="7" y="12" width="4" height="1"/>
  <rect x="14" y="12" width="3" height="1"/>
  <rect x="18" y="12" width="7" height="1"/>
  <rect x="6" y="13" width="4" height="1"/>
  <rect x="14" y="13" width="12" height="1"/>
  <rect x="6" y="14" width="3" height="1"/>
  <rect x="15" y="14" width="6" height="1"/>
  <rect x="23" y="14" width="3" height="1"/>
  <rect x="5" y="15" width="4" height="1"/>
  <rect x="15" y="15" width="6" height="1"/>
  <rect x="23" y="15" width="4" height="1"/>
  <rect x="4" y="16" width="4" height="1"/>
  <rect x="16" y="16" width="4" height="1"/>
  <rect x="24" y="16" width="4" height="1"/>
  <rect x="4" y="17" width="4" height="1"/>
  <rect x="15" y="17" width="4" height="1"/>
  <rect x="24" y="17" width="4" height="1"/>
  <rect x="3" y="18" width="4" height="1"/>
  <rect x="15" y="18" width="4" height="1"/>
  <rect x="25" y="18" width="4" height="1"/>
  <rect x="3" y="19" width="3" height="1"/>
  <rect x="14" y="19" width="4" height="1"/>
  <rect x="26" y="19" width="3" height="1"/>
  <rect x="2" y="20" width="4" height="1"/>
  <rect x="14" y="20" width="4" height="1"/>
  <rect x="26" y="20" width="4" height="1"/>
  <rect x="1" y="21" width="4" height="1"/>
  <rect x="13" y="21" width="4" height="1"/>
  <rect x="27" y="21" width="4" height="1"/>
  <rect x="1" y="22" width="4" height="1"/>
  <rect x="12" y="22" width="4" height="1"/>
  <rect x="27" y="22" width="4" height="1"/>
  <rect x="0" y="23" width="16" height="1"/>
  <rect x="20" y="23" width="12" height="1"/>
  <rect x="0" y="24" width="15" height="1"/>
  <rect x="19" y="24" width="13" height="1"/>
  <rect x="0" y="25" width="13" height="1"/>
  <rect x="19" y="25" width="13" height="1"/>
  </svg>
);

Nuxt.displayName = "Nuxt";
