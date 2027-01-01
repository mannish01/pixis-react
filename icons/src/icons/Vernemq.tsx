import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Vernemq = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="3" y="1" width="2" height="1"/>
  <rect x="27" y="1" width="2" height="1"/>
  <rect x="1" y="2" width="6" height="1"/>
  <rect x="25" y="2" width="6" height="1"/>
  <rect x="0" y="3" width="8" height="1"/>
  <rect x="24" y="3" width="8" height="1"/>
  <rect x="0" y="4" width="3" height="1"/>
  <rect x="5" y="4" width="3" height="1"/>
  <rect x="24" y="4" width="3" height="1"/>
  <rect x="29" y="4" width="3" height="1"/>
  <rect x="0" y="5" width="3" height="1"/>
  <rect x="6" y="5" width="3" height="1"/>
  <rect x="23" y="5" width="3" height="1"/>
  <rect x="29" y="5" width="3" height="1"/>
  <rect x="0" y="6" width="3" height="1"/>
  <rect x="5" y="6" width="4" height="1"/>
  <rect x="23" y="6" width="4" height="1"/>
  <rect x="29" y="6" width="3" height="1"/>
  <rect x="0" y="7" width="10" height="1"/>
  <rect x="22" y="7" width="10" height="1"/>
  <rect x="1" y="8" width="10" height="1"/>
  <rect x="21" y="8" width="10" height="1"/>
  <rect x="1" y="9" width="10" height="1"/>
  <rect x="21" y="9" width="10" height="1"/>
  <rect x="2" y="10" width="10" height="1"/>
  <rect x="20" y="10" width="10" height="1"/>
  <rect x="3" y="11" width="9" height="1"/>
  <rect x="20" y="11" width="9" height="1"/>
  <rect x="3" y="12" width="10" height="1"/>
  <rect x="19" y="12" width="10" height="1"/>
  <rect x="4" y="13" width="9" height="1"/>
  <rect x="19" y="13" width="9" height="1"/>
  <rect x="4" y="14" width="10" height="1"/>
  <rect x="18" y="14" width="10" height="1"/>
  <rect x="5" y="15" width="10" height="1"/>
  <rect x="17" y="15" width="10" height="1"/>
  <rect x="6" y="16" width="9" height="1"/>
  <rect x="17" y="16" width="9" height="1"/>
  <rect x="6" y="17" width="20" height="1"/>
  <rect x="7" y="18" width="18" height="1"/>
  <rect x="7" y="19" width="8" height="1"/>
  <rect x="17" y="19" width="8" height="1"/>
  <rect x="8" y="20" width="7" height="1"/>
  <rect x="18" y="20" width="6" height="1"/>
  <rect x="8" y="21" width="6" height="1"/>
  <rect x="18" y="21" width="6" height="1"/>
  <rect x="9" y="22" width="4" height="1"/>
  <rect x="19" y="22" width="4" height="1"/>
  <rect x="10" y="23" width="3" height="1"/>
  <rect x="19" y="23" width="3" height="1"/>
  <rect x="10" y="24" width="2" height="1"/>
  <rect x="20" y="24" width="2" height="1"/>
  <rect x="11" y="25" width="1" height="1"/>
  <rect x="15" y="25" width="2" height="1"/>
  <rect x="20" y="25" width="1" height="1"/>
  <rect x="11" y="26" width="1" height="1"/>
  <rect x="15" y="26" width="3" height="1"/>
  <rect x="15" y="27" width="2" height="1"/>
  </svg>
);

Vernemq.displayName = "Vernemq";
