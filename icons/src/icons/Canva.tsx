import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Canva = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
  <rect x="2" y="7" width="28" height="1"/>
  <rect x="2" y="8" width="28" height="1"/>
  <rect x="1" y="9" width="30" height="1"/>
  <rect x="1" y="10" width="7" height="1"/>
  <rect x="10" y="10" width="21" height="1"/>
  <rect x="1" y="11" width="6" height="1"/>
  <rect x="8" y="11" width="2" height="1"/>
  <rect x="11" y="11" width="20" height="1"/>
  <rect x="0" y="12" width="6" height="1"/>
  <rect x="7" y="12" width="3" height="1"/>
  <rect x="11" y="12" width="21" height="1"/>
  <rect x="0" y="13" width="5" height="1"/>
  <rect x="7" y="13" width="25" height="1"/>
  <rect x="0" y="14" width="5" height="1"/>
  <rect x="6" y="14" width="16" height="1"/>
  <rect x="23" y="14" width="9" height="1"/>
  <rect x="0" y="15" width="5" height="1"/>
  <rect x="6" y="15" width="7" height="1"/>
  <rect x="14" y="15" width="2" height="1"/>
  <rect x="19" y="15" width="1" height="1"/>
  <rect x="21" y="15" width="1" height="1"/>
  <rect x="23" y="15" width="2" height="1"/>
  <rect x="27" y="15" width="5" height="1"/>
  <rect x="0" y="16" width="5" height="1"/>
  <rect x="6" y="16" width="5" height="1"/>
  <rect x="12" y="16" width="1" height="1"/>
  <rect x="14" y="16" width="1" height="1"/>
  <rect x="17" y="16" width="1" height="1"/>
  <rect x="19" y="16" width="1" height="1"/>
  <rect x="21" y="16" width="1" height="1"/>
  <rect x="25" y="16" width="1" height="1"/>
  <rect x="27" y="16" width="5" height="1"/>
  <rect x="0" y="17" width="5" height="1"/>
  <rect x="6" y="17" width="5" height="1"/>
  <rect x="12" y="17" width="1" height="1"/>
  <rect x="14" y="17" width="1" height="1"/>
  <rect x="16" y="17" width="1" height="1"/>
  <rect x="18" y="17" width="2" height="1"/>
  <rect x="21" y="17" width="3" height="1"/>
  <rect x="25" y="17" width="1" height="1"/>
  <rect x="27" y="17" width="5" height="1"/>
  <rect x="0" y="18" width="5" height="1"/>
  <rect x="7" y="18" width="4" height="1"/>
  <rect x="16" y="18" width="1" height="1"/>
  <rect x="19" y="18" width="1" height="1"/>
  <rect x="21" y="18" width="3" height="1"/>
  <rect x="27" y="18" width="5" height="1"/>
  <rect x="0" y="19" width="6" height="1"/>
  <rect x="9" y="19" width="23" height="1"/>
  <rect x="1" y="20" width="30" height="1"/>
  <rect x="1" y="21" width="30" height="1"/>
  <rect x="1" y="22" width="30" height="1"/>
  <rect x="2" y="23" width="28" height="1"/>
  <rect x="2" y="24" width="28" height="1"/>
  <rect x="3" y="25" width="26" height="1"/>
  <rect x="4" y="26" width="24" height="1"/>
  <rect x="5" y="27" width="22" height="1"/>
  <rect x="6" y="28" width="20" height="1"/>
  <rect x="7" y="29" width="18" height="1"/>
  <rect x="9" y="30" width="14" height="1"/>
  <rect x="12" y="31" width="8" height="1"/>
  </svg>
);

Canva.displayName = "Canva";
