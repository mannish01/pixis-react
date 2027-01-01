import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Directus = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="0" width="32" height="1"/>
  <rect x="0" y="1" width="32" height="1"/>
  <rect x="0" y="2" width="32" height="1"/>
  <rect x="0" y="3" width="32" height="1"/>
  <rect x="0" y="4" width="32" height="1"/>
  <rect x="0" y="5" width="32" height="1"/>
  <rect x="0" y="6" width="32" height="1"/>
  <rect x="0" y="7" width="32" height="1"/>
  <rect x="0" y="8" width="15" height="1"/>
  <rect x="18" y="8" width="14" height="1"/>
  <rect x="0" y="9" width="15" height="1"/>
  <rect x="22" y="9" width="10" height="1"/>
  <rect x="0" y="10" width="14" height="1"/>
  <rect x="24" y="10" width="8" height="1"/>
  <rect x="0" y="11" width="15" height="1"/>
  <rect x="25" y="11" width="7" height="1"/>
  <rect x="0" y="12" width="8" height="1"/>
  <rect x="10" y="12" width="10" height="1"/>
  <rect x="26" y="12" width="6" height="1"/>
  <rect x="0" y="13" width="8" height="1"/>
  <rect x="14" y="13" width="6" height="1"/>
  <rect x="27" y="13" width="5" height="1"/>
  <rect x="0" y="14" width="9" height="1"/>
  <rect x="26" y="14" width="6" height="1"/>
  <rect x="0" y="15" width="9" height="1"/>
  <rect x="23" y="15" width="9" height="1"/>
  <rect x="0" y="16" width="9" height="1"/>
  <rect x="23" y="16" width="9" height="1"/>
  <rect x="0" y="17" width="8" height="1"/>
  <rect x="23" y="17" width="9" height="1"/>
  <rect x="0" y="18" width="7" height="1"/>
  <rect x="13" y="18" width="2" height="1"/>
  <rect x="26" y="18" width="6" height="1"/>
  <rect x="0" y="19" width="6" height="1"/>
  <rect x="12" y="19" width="5" height="1"/>
  <rect x="27" y="19" width="5" height="1"/>
  <rect x="0" y="20" width="5" height="1"/>
  <rect x="8" y="20" width="12" height="1"/>
  <rect x="24" y="20" width="2" height="1"/>
  <rect x="28" y="20" width="4" height="1"/>
  <rect x="0" y="21" width="5" height="1"/>
  <rect x="7" y="21" width="20" height="1"/>
  <rect x="28" y="21" width="4" height="1"/>
  <rect x="0" y="22" width="4" height="1"/>
  <rect x="6" y="22" width="26" height="1"/>
  <rect x="0" y="23" width="4" height="1"/>
  <rect x="5" y="23" width="27" height="1"/>
  <rect x="0" y="24" width="32" height="1"/>
  <rect x="0" y="25" width="32" height="1"/>
  <rect x="0" y="26" width="32" height="1"/>
  <rect x="0" y="27" width="32" height="1"/>
  <rect x="0" y="28" width="32" height="1"/>
  <rect x="0" y="29" width="32" height="1"/>
  <rect x="0" y="30" width="32" height="1"/>
  <rect x="0" y="31" width="32" height="1"/>
  </svg>
);

Directus.displayName = "Directus";
