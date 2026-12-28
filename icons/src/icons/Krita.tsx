import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Krita = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="1" width="2" height="1"/>
  <rect x="0" y="2" width="4" height="1"/>
  <rect x="12" y="2" width="11" height="1"/>
  <rect x="1" y="3" width="4" height="1"/>
  <rect x="10" y="3" width="15" height="1"/>
  <rect x="2" y="4" width="5" height="1"/>
  <rect x="8" y="4" width="18" height="1"/>
  <rect x="3" y="5" width="4" height="1"/>
  <rect x="8" y="5" width="19" height="1"/>
  <rect x="4" y="6" width="2" height="1"/>
  <rect x="10" y="6" width="18" height="1"/>
  <rect x="12" y="7" width="17" height="1"/>
  <rect x="5" y="8" width="1" height="1"/>
  <rect x="13" y="8" width="17" height="1"/>
  <rect x="4" y="9" width="3" height="1"/>
  <rect x="15" y="9" width="15" height="1"/>
  <rect x="4" y="10" width="4" height="1"/>
  <rect x="16" y="10" width="15" height="1"/>
  <rect x="3" y="11" width="6" height="1"/>
  <rect x="17" y="11" width="14" height="1"/>
  <rect x="3" y="12" width="7" height="1"/>
  <rect x="18" y="12" width="14" height="1"/>
  <rect x="3" y="13" width="8" height="1"/>
  <rect x="19" y="13" width="13" height="1"/>
  <rect x="3" y="14" width="9" height="1"/>
  <rect x="19" y="14" width="13" height="1"/>
  <rect x="3" y="15" width="10" height="1"/>
  <rect x="19" y="15" width="13" height="1"/>
  <rect x="3" y="16" width="11" height="1"/>
  <rect x="18" y="16" width="14" height="1"/>
  <rect x="3" y="17" width="29" height="1"/>
  <rect x="3" y="18" width="19" height="1"/>
  <rect x="25" y="18" width="7" height="1"/>
  <rect x="3" y="19" width="1" height="1"/>
  <rect x="5" y="19" width="16" height="1"/>
  <rect x="26" y="19" width="6" height="1"/>
  <rect x="3" y="20" width="2" height="1"/>
  <rect x="6" y="20" width="15" height="1"/>
  <rect x="26" y="20" width="5" height="1"/>
  <rect x="4" y="21" width="1" height="1"/>
  <rect x="8" y="21" width="11" height="1"/>
  <rect x="20" y="21" width="2" height="1"/>
  <rect x="26" y="21" width="5" height="1"/>
  <rect x="4" y="22" width="2" height="1"/>
  <rect x="10" y="22" width="7" height="1"/>
  <rect x="20" y="22" width="2" height="1"/>
  <rect x="26" y="22" width="5" height="1"/>
  <rect x="4" y="23" width="3" height="1"/>
  <rect x="21" y="23" width="2" height="1"/>
  <rect x="26" y="23" width="4" height="1"/>
  <rect x="5" y="24" width="2" height="1"/>
  <rect x="22" y="24" width="1" height="1"/>
  <rect x="25" y="24" width="4" height="1"/>
  <rect x="6" y="25" width="2" height="1"/>
  <rect x="22" y="25" width="7" height="1"/>
  <rect x="7" y="26" width="3" height="1"/>
  <rect x="22" y="26" width="6" height="1"/>
  <rect x="8" y="27" width="4" height="1"/>
  <rect x="21" y="27" width="6" height="1"/>
  <rect x="9" y="28" width="16" height="1"/>
  <rect x="11" y="29" width="13" height="1"/>
  <rect x="14" y="30" width="7" height="1"/>
  </svg>
);

Krita.displayName = "Krita";
