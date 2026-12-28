import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Brave = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="11" y="0" width="10" height="1"/>
  <rect x="10" y="1" width="12" height="1"/>
  <rect x="9" y="2" width="14" height="1"/>
  <rect x="5" y="3" width="22" height="1"/>
  <rect x="4" y="4" width="24" height="1"/>
  <rect x="3" y="5" width="6" height="1"/>
  <rect x="11" y="5" width="3" height="1"/>
  <rect x="18" y="5" width="3" height="1"/>
  <rect x="23" y="5" width="6" height="1"/>
  <rect x="3" y="6" width="5" height="1"/>
  <rect x="24" y="6" width="5" height="1"/>
  <rect x="3" y="7" width="4" height="1"/>
  <rect x="25" y="7" width="4" height="1"/>
  <rect x="3" y="8" width="4" height="1"/>
  <rect x="9" y="8" width="4" height="1"/>
  <rect x="19" y="8" width="4" height="1"/>
  <rect x="25" y="8" width="4" height="1"/>
  <rect x="3" y="9" width="3" height="1"/>
  <rect x="11" y="9" width="4" height="1"/>
  <rect x="17" y="9" width="4" height="1"/>
  <rect x="26" y="9" width="3" height="1"/>
  <rect x="2" y="10" width="4" height="1"/>
  <rect x="13" y="10" width="1" height="1"/>
  <rect x="18" y="10" width="1" height="1"/>
  <rect x="26" y="10" width="4" height="1"/>
  <rect x="3" y="11" width="3" height="1"/>
  <rect x="13" y="11" width="1" height="1"/>
  <rect x="18" y="11" width="1" height="1"/>
  <rect x="26" y="11" width="3" height="1"/>
  <rect x="3" y="12" width="4" height="1"/>
  <rect x="13" y="12" width="1" height="1"/>
  <rect x="18" y="12" width="1" height="1"/>
  <rect x="25" y="12" width="4" height="1"/>
  <rect x="3" y="13" width="5" height="1"/>
  <rect x="12" y="13" width="2" height="1"/>
  <rect x="18" y="13" width="2" height="1"/>
  <rect x="24" y="13" width="5" height="1"/>
  <rect x="3" y="14" width="6" height="1"/>
  <rect x="12" y="14" width="2" height="1"/>
  <rect x="18" y="14" width="2" height="1"/>
  <rect x="23" y="14" width="6" height="1"/>
  <rect x="4" y="15" width="5" height="1"/>
  <rect x="13" y="15" width="6" height="1"/>
  <rect x="23" y="15" width="5" height="1"/>
  <rect x="4" y="16" width="6" height="1"/>
  <rect x="15" y="16" width="2" height="1"/>
  <rect x="22" y="16" width="6" height="1"/>
  <rect x="4" y="17" width="5" height="1"/>
  <rect x="23" y="17" width="5" height="1"/>
  <rect x="5" y="18" width="4" height="1"/>
  <rect x="15" y="18" width="2" height="1"/>
  <rect x="23" y="18" width="4" height="1"/>
  <rect x="5" y="19" width="5" height="1"/>
  <rect x="13" y="19" width="6" height="1"/>
  <rect x="22" y="19" width="5" height="1"/>
  <rect x="5" y="20" width="9" height="1"/>
  <rect x="18" y="20" width="9" height="1"/>
  <rect x="5" y="21" width="7" height="1"/>
  <rect x="20" y="21" width="7" height="1"/>
  <rect x="6" y="22" width="6" height="1"/>
  <rect x="20" y="22" width="6" height="1"/>
  <rect x="6" y="23" width="7" height="1"/>
  <rect x="19" y="23" width="7" height="1"/>
  <rect x="6" y="24" width="9" height="1"/>
  <rect x="17" y="24" width="9" height="1"/>
  <rect x="7" y="25" width="18" height="1"/>
  <rect x="8" y="26" width="16" height="1"/>
  <rect x="9" y="27" width="14" height="1"/>
  <rect x="10" y="28" width="12" height="1"/>
  <rect x="12" y="29" width="8" height="1"/>
  <rect x="13" y="30" width="6" height="1"/>
  <rect x="15" y="31" width="2" height="1"/>
  </svg>
);

Brave.displayName = "Brave";
