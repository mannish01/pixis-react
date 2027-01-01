import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Ionic = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
  <rect x="7" y="2" width="16" height="1"/>
  <rect x="6" y="3" width="6" height="1"/>
  <rect x="20" y="3" width="2" height="1"/>
  <rect x="25" y="3" width="4" height="1"/>
  <rect x="5" y="4" width="5" height="1"/>
  <rect x="24" y="4" width="6" height="1"/>
  <rect x="4" y="5" width="4" height="1"/>
  <rect x="23" y="5" width="7" height="1"/>
  <rect x="3" y="6" width="4" height="1"/>
  <rect x="23" y="6" width="7" height="1"/>
  <rect x="2" y="7" width="4" height="1"/>
  <rect x="24" y="7" width="6" height="1"/>
  <rect x="2" y="8" width="3" height="1"/>
  <rect x="24" y="8" width="5" height="1"/>
  <rect x="1" y="9" width="4" height="1"/>
  <rect x="13" y="9" width="6" height="1"/>
  <rect x="1" y="10" width="3" height="1"/>
  <rect x="12" y="10" width="9" height="1"/>
  <rect x="29" y="10" width="2" height="1"/>
  <rect x="1" y="11" width="3" height="1"/>
  <rect x="11" y="11" width="11" height="1"/>
  <rect x="28" y="11" width="3" height="1"/>
  <rect x="0" y="12" width="3" height="1"/>
  <rect x="10" y="12" width="12" height="1"/>
  <rect x="29" y="12" width="3" height="1"/>
  <rect x="0" y="13" width="3" height="1"/>
  <rect x="10" y="13" width="13" height="1"/>
  <rect x="29" y="13" width="3" height="1"/>
  <rect x="0" y="14" width="3" height="1"/>
  <rect x="9" y="14" width="14" height="1"/>
  <rect x="29" y="14" width="3" height="1"/>
  <rect x="0" y="15" width="3" height="1"/>
  <rect x="9" y="15" width="14" height="1"/>
  <rect x="29" y="15" width="3" height="1"/>
  <rect x="0" y="16" width="3" height="1"/>
  <rect x="9" y="16" width="14" height="1"/>
  <rect x="29" y="16" width="3" height="1"/>
  <rect x="0" y="17" width="3" height="1"/>
  <rect x="9" y="17" width="14" height="1"/>
  <rect x="29" y="17" width="3" height="1"/>
  <rect x="0" y="18" width="3" height="1"/>
  <rect x="9" y="18" width="14" height="1"/>
  <rect x="29" y="18" width="3" height="1"/>
  <rect x="0" y="19" width="3" height="1"/>
  <rect x="10" y="19" width="12" height="1"/>
  <rect x="29" y="19" width="3" height="1"/>
  <rect x="1" y="20" width="3" height="1"/>
  <rect x="11" y="20" width="11" height="1"/>
  <rect x="28" y="20" width="3" height="1"/>
  <rect x="1" y="21" width="3" height="1"/>
  <rect x="12" y="21" width="9" height="1"/>
  <rect x="28" y="21" width="3" height="1"/>
  <rect x="1" y="22" width="4" height="1"/>
  <rect x="13" y="22" width="6" height="1"/>
  <rect x="27" y="22" width="4" height="1"/>
  <rect x="2" y="23" width="3" height="1"/>
  <rect x="27" y="23" width="3" height="1"/>
  <rect x="2" y="24" width="4" height="1"/>
  <rect x="26" y="24" width="4" height="1"/>
  <rect x="3" y="25" width="4" height="1"/>
  <rect x="25" y="25" width="4" height="1"/>
  <rect x="4" y="26" width="4" height="1"/>
  <rect x="24" y="26" width="4" height="1"/>
  <rect x="5" y="27" width="5" height="1"/>
  <rect x="22" y="27" width="5" height="1"/>
  <rect x="6" y="28" width="6" height="1"/>
  <rect x="20" y="28" width="6" height="1"/>
  <rect x="7" y="29" width="18" height="1"/>
  <rect x="9" y="30" width="14" height="1"/>
  <rect x="12" y="31" width="8" height="1"/>
  </svg>
);

Ionic.displayName = "Ionic";
