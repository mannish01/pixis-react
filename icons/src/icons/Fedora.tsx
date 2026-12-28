import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Fedora = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="12" y="0" width="8" height="1"/>
  <rect x="9" y="1" width="14" height="1"/>
  <rect x="7" y="2" width="18" height="1"/>
  <rect x="6" y="3" width="20" height="1"/>
  <rect x="5" y="4" width="22" height="1"/>
  <rect x="4" y="5" width="24" height="1"/>
  <rect x="3" y="6" width="26" height="1"/>
  <rect x="2" y="7" width="14" height="1"/>
  <rect x="22" y="7" width="8" height="1"/>
  <rect x="2" y="8" width="13" height="1"/>
  <rect x="23" y="8" width="7" height="1"/>
  <rect x="1" y="9" width="14" height="1"/>
  <rect x="18" y="9" width="2" height="1"/>
  <rect x="24" y="9" width="7" height="1"/>
  <rect x="1" y="10" width="13" height="1"/>
  <rect x="17" y="10" width="5" height="1"/>
  <rect x="24" y="10" width="7" height="1"/>
  <rect x="1" y="11" width="13" height="1"/>
  <rect x="17" y="11" width="5" height="1"/>
  <rect x="24" y="11" width="7" height="1"/>
  <rect x="0" y="12" width="14" height="1"/>
  <rect x="17" y="12" width="5" height="1"/>
  <rect x="24" y="12" width="8" height="1"/>
  <rect x="0" y="13" width="14" height="1"/>
  <rect x="17" y="13" width="15" height="1"/>
  <rect x="0" y="14" width="14" height="1"/>
  <rect x="17" y="14" width="15" height="1"/>
  <rect x="0" y="15" width="14" height="1"/>
  <rect x="17" y="15" width="15" height="1"/>
  <rect x="0" y="16" width="8" height="1"/>
  <rect x="13" y="16" width="1" height="1"/>
  <rect x="20" y="16" width="12" height="1"/>
  <rect x="0" y="17" width="7" height="1"/>
  <rect x="13" y="17" width="1" height="1"/>
  <rect x="20" y="17" width="12" height="1"/>
  <rect x="0" y="18" width="6" height="1"/>
  <rect x="10" y="18" width="4" height="1"/>
  <rect x="17" y="18" width="15" height="1"/>
  <rect x="0" y="19" width="5" height="1"/>
  <rect x="8" y="19" width="6" height="1"/>
  <rect x="17" y="19" width="15" height="1"/>
  <rect x="0" y="20" width="5" height="1"/>
  <rect x="8" y="20" width="6" height="1"/>
  <rect x="17" y="20" width="14" height="1"/>
  <rect x="0" y="21" width="5" height="1"/>
  <rect x="8" y="21" width="6" height="1"/>
  <rect x="17" y="21" width="14" height="1"/>
  <rect x="0" y="22" width="5" height="1"/>
  <rect x="8" y="22" width="6" height="1"/>
  <rect x="17" y="22" width="14" height="1"/>
  <rect x="0" y="23" width="5" height="1"/>
  <rect x="8" y="23" width="6" height="1"/>
  <rect x="17" y="23" width="13" height="1"/>
  <rect x="0" y="24" width="6" height="1"/>
  <rect x="10" y="24" width="2" height="1"/>
  <rect x="16" y="24" width="14" height="1"/>
  <rect x="0" y="25" width="7" height="1"/>
  <rect x="15" y="25" width="14" height="1"/>
  <rect x="0" y="26" width="8" height="1"/>
  <rect x="14" y="26" width="14" height="1"/>
  <rect x="0" y="27" width="27" height="1"/>
  <rect x="0" y="28" width="26" height="1"/>
  <rect x="0" y="29" width="25" height="1"/>
  <rect x="1" y="30" width="22" height="1"/>
  <rect x="2" y="31" width="18" height="1"/>
  </svg>
);

Fedora.displayName = "Fedora";
