import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const GnuBash = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="14" y="0" width="4" height="1"/>
  <rect x="12" y="1" width="2" height="1"/>
  <rect x="18" y="1" width="2" height="1"/>
  <rect x="11" y="2" width="1" height="1"/>
  <rect x="20" y="2" width="1" height="1"/>
  <rect x="9" y="3" width="1" height="1"/>
  <rect x="22" y="3" width="1" height="1"/>
  <rect x="7" y="4" width="2" height="1"/>
  <rect x="23" y="4" width="2" height="1"/>
  <rect x="6" y="5" width="1" height="1"/>
  <rect x="25" y="5" width="1" height="1"/>
  <rect x="4" y="6" width="1" height="1"/>
  <rect x="27" y="6" width="1" height="1"/>
  <rect x="3" y="7" width="1" height="1"/>
  <rect x="28" y="7" width="1" height="1"/>
  <rect x="2" y="8" width="1" height="1"/>
  <rect x="29" y="8" width="1" height="1"/>
  <rect x="2" y="9" width="1" height="1"/>
  <rect x="27" y="9" width="3" height="1"/>
  <rect x="2" y="10" width="1" height="1"/>
  <rect x="25" y="10" width="5" height="1"/>
  <rect x="2" y="11" width="1" height="1"/>
  <rect x="23" y="11" width="7" height="1"/>
  <rect x="2" y="12" width="1" height="1"/>
  <rect x="22" y="12" width="8" height="1"/>
  <rect x="2" y="13" width="1" height="1"/>
  <rect x="20" y="13" width="10" height="1"/>
  <rect x="2" y="14" width="1" height="1"/>
  <rect x="18" y="14" width="12" height="1"/>
  <rect x="2" y="15" width="1" height="1"/>
  <rect x="17" y="15" width="13" height="1"/>
  <rect x="2" y="16" width="1" height="1"/>
  <rect x="16" y="16" width="14" height="1"/>
  <rect x="2" y="17" width="1" height="1"/>
  <rect x="16" y="17" width="14" height="1"/>
  <rect x="2" y="18" width="1" height="1"/>
  <rect x="16" y="18" width="3" height="1"/>
  <rect x="21" y="18" width="9" height="1"/>
  <rect x="2" y="19" width="1" height="1"/>
  <rect x="16" y="19" width="3" height="1"/>
  <rect x="21" y="19" width="9" height="1"/>
  <rect x="2" y="20" width="1" height="1"/>
  <rect x="16" y="20" width="2" height="1"/>
  <rect x="19" y="20" width="11" height="1"/>
  <rect x="2" y="21" width="1" height="1"/>
  <rect x="16" y="21" width="2" height="1"/>
  <rect x="21" y="21" width="9" height="1"/>
  <rect x="2" y="22" width="1" height="1"/>
  <rect x="16" y="22" width="3" height="1"/>
  <rect x="21" y="22" width="9" height="1"/>
  <rect x="2" y="23" width="1" height="1"/>
  <rect x="16" y="23" width="4" height="1"/>
  <rect x="21" y="23" width="9" height="1"/>
  <rect x="3" y="24" width="1" height="1"/>
  <rect x="16" y="24" width="4" height="1"/>
  <rect x="21" y="24" width="2" height="1"/>
  <rect x="25" y="24" width="4" height="1"/>
  <rect x="4" y="25" width="1" height="1"/>
  <rect x="16" y="25" width="2" height="1"/>
  <rect x="20" y="25" width="8" height="1"/>
  <rect x="6" y="26" width="1" height="1"/>
  <rect x="16" y="26" width="10" height="1"/>
  <rect x="7" y="27" width="2" height="1"/>
  <rect x="16" y="27" width="9" height="1"/>
  <rect x="9" y="28" width="1" height="1"/>
  <rect x="16" y="28" width="7" height="1"/>
  <rect x="11" y="29" width="1" height="1"/>
  <rect x="16" y="29" width="5" height="1"/>
  <rect x="12" y="30" width="2" height="1"/>
  <rect x="16" y="30" width="4" height="1"/>
  <rect x="14" y="31" width="4" height="1"/>
  </svg>
);

GnuBash.displayName = "GnuBash";
