import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Maildeveloper = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="6" width="6" height="1"/>
  <rect x="16" y="6" width="8" height="1"/>
  <rect x="0" y="7" width="7" height="1"/>
  <rect x="15" y="7" width="12" height="1"/>
  <rect x="0" y="8" width="8" height="1"/>
  <rect x="14" y="8" width="15" height="1"/>
  <rect x="0" y="9" width="9" height="1"/>
  <rect x="13" y="9" width="17" height="1"/>
  <rect x="0" y="10" width="10" height="1"/>
  <rect x="12" y="10" width="18" height="1"/>
  <rect x="0" y="11" width="31" height="1"/>
  <rect x="0" y="12" width="21" height="1"/>
  <rect x="25" y="12" width="6" height="1"/>
  <rect x="0" y="13" width="5" height="1"/>
  <rect x="6" y="13" width="9" height="1"/>
  <rect x="16" y="13" width="5" height="1"/>
  <rect x="26" y="13" width="6" height="1"/>
  <rect x="0" y="14" width="5" height="1"/>
  <rect x="7" y="14" width="7" height="1"/>
  <rect x="16" y="14" width="5" height="1"/>
  <rect x="26" y="14" width="6" height="1"/>
  <rect x="0" y="15" width="5" height="1"/>
  <rect x="8" y="15" width="5" height="1"/>
  <rect x="16" y="15" width="5" height="1"/>
  <rect x="27" y="15" width="5" height="1"/>
  <rect x="0" y="16" width="5" height="1"/>
  <rect x="9" y="16" width="3" height="1"/>
  <rect x="16" y="16" width="5" height="1"/>
  <rect x="27" y="16" width="5" height="1"/>
  <rect x="0" y="17" width="5" height="1"/>
  <rect x="10" y="17" width="1" height="1"/>
  <rect x="16" y="17" width="5" height="1"/>
  <rect x="26" y="17" width="6" height="1"/>
  <rect x="0" y="18" width="5" height="1"/>
  <rect x="16" y="18" width="5" height="1"/>
  <rect x="26" y="18" width="6" height="1"/>
  <rect x="0" y="19" width="5" height="1"/>
  <rect x="16" y="19" width="5" height="1"/>
  <rect x="25" y="19" width="6" height="1"/>
  <rect x="0" y="20" width="6" height="1"/>
  <rect x="16" y="20" width="15" height="1"/>
  <rect x="0" y="21" width="30" height="1"/>
  <rect x="0" y="22" width="30" height="1"/>
  <rect x="0" y="23" width="29" height="1"/>
  <rect x="0" y="24" width="27" height="1"/>
  <rect x="0" y="25" width="24" height="1"/>
  </svg>
);

Maildeveloper.displayName = "Maildeveloper";
