import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Vivaldi = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="7" y="0" width="18" height="1"/>
  <rect x="4" y="1" width="24" height="1"/>
  <rect x="3" y="2" width="26" height="1"/>
  <rect x="2" y="3" width="28" height="1"/>
  <rect x="1" y="4" width="11" height="1"/>
  <rect x="19" y="4" width="12" height="1"/>
  <rect x="1" y="5" width="9" height="1"/>
  <rect x="22" y="5" width="9" height="1"/>
  <rect x="1" y="6" width="8" height="1"/>
  <rect x="23" y="6" width="8" height="1"/>
  <rect x="0" y="7" width="7" height="1"/>
  <rect x="24" y="7" width="8" height="1"/>
  <rect x="0" y="8" width="7" height="1"/>
  <rect x="25" y="8" width="7" height="1"/>
  <rect x="0" y="9" width="6" height="1"/>
  <rect x="26" y="9" width="6" height="1"/>
  <rect x="0" y="10" width="5" height="1"/>
  <rect x="9" y="10" width="2" height="1"/>
  <rect x="21" y="10" width="2" height="1"/>
  <rect x="27" y="10" width="5" height="1"/>
  <rect x="0" y="11" width="5" height="1"/>
  <rect x="8" y="11" width="4" height="1"/>
  <rect x="20" y="11" width="4" height="1"/>
  <rect x="27" y="11" width="5" height="1"/>
  <rect x="0" y="12" width="4" height="1"/>
  <rect x="8" y="12" width="5" height="1"/>
  <rect x="20" y="12" width="4" height="1"/>
  <rect x="27" y="12" width="5" height="1"/>
  <rect x="0" y="13" width="4" height="1"/>
  <rect x="9" y="13" width="4" height="1"/>
  <rect x="20" y="13" width="3" height="1"/>
  <rect x="28" y="13" width="4" height="1"/>
  <rect x="0" y="14" width="4" height="1"/>
  <rect x="9" y="14" width="5" height="1"/>
  <rect x="21" y="14" width="2" height="1"/>
  <rect x="28" y="14" width="4" height="1"/>
  <rect x="0" y="15" width="4" height="1"/>
  <rect x="10" y="15" width="4" height="1"/>
  <rect x="20" y="15" width="2" height="1"/>
  <rect x="28" y="15" width="4" height="1"/>
  <rect x="0" y="16" width="4" height="1"/>
  <rect x="10" y="16" width="5" height="1"/>
  <rect x="20" y="16" width="2" height="1"/>
  <rect x="28" y="16" width="4" height="1"/>
  <rect x="0" y="17" width="4" height="1"/>
  <rect x="11" y="17" width="6" height="1"/>
  <rect x="18" y="17" width="3" height="1"/>
  <rect x="28" y="17" width="4" height="1"/>
  <rect x="0" y="18" width="4" height="1"/>
  <rect x="11" y="18" width="10" height="1"/>
  <rect x="28" y="18" width="4" height="1"/>
  <rect x="0" y="19" width="4" height="1"/>
  <rect x="12" y="19" width="8" height="1"/>
  <rect x="27" y="19" width="5" height="1"/>
  <rect x="0" y="20" width="5" height="1"/>
  <rect x="13" y="20" width="6" height="1"/>
  <rect x="27" y="20" width="5" height="1"/>
  <rect x="0" y="21" width="5" height="1"/>
  <rect x="13" y="21" width="6" height="1"/>
  <rect x="27" y="21" width="5" height="1"/>
  <rect x="0" y="22" width="6" height="1"/>
  <rect x="14" y="22" width="4" height="1"/>
  <rect x="26" y="22" width="6" height="1"/>
  <rect x="0" y="23" width="7" height="1"/>
  <rect x="14" y="23" width="4" height="1"/>
  <rect x="25" y="23" width="7" height="1"/>
  <rect x="0" y="24" width="7" height="1"/>
  <rect x="24" y="24" width="8" height="1"/>
  <rect x="1" y="25" width="8" height="1"/>
  <rect x="23" y="25" width="8" height="1"/>
  <rect x="1" y="26" width="9" height="1"/>
  <rect x="22" y="26" width="9" height="1"/>
  <rect x="1" y="27" width="12" height="1"/>
  <rect x="19" y="27" width="12" height="1"/>
  <rect x="2" y="28" width="28" height="1"/>
  <rect x="3" y="29" width="26" height="1"/>
  <rect x="4" y="30" width="24" height="1"/>
  <rect x="7" y="31" width="18" height="1"/>
  </svg>
);

Vivaldi.displayName = "Vivaldi";
