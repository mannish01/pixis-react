import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Swimm = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="14" y="11" width="2" height="1"/>
  <rect x="14" y="12" width="2" height="1"/>
  <rect x="1" y="14" width="3" height="1"/>
  <rect x="6" y="14" width="1" height="1"/>
  <rect x="10" y="14" width="1" height="1"/>
  <rect x="14" y="14" width="2" height="1"/>
  <rect x="19" y="14" width="1" height="1"/>
  <rect x="21" y="14" width="2" height="1"/>
  <rect x="25" y="14" width="2" height="1"/>
  <rect x="29" y="14" width="2" height="1"/>
  <rect x="0" y="15" width="4" height="1"/>
  <rect x="6" y="15" width="2" height="1"/>
  <rect x="10" y="15" width="2" height="1"/>
  <rect x="14" y="15" width="2" height="1"/>
  <rect x="19" y="15" width="13" height="1"/>
  <rect x="0" y="16" width="2" height="1"/>
  <rect x="6" y="16" width="2" height="1"/>
  <rect x="9" y="16" width="3" height="1"/>
  <rect x="15" y="16" width="1" height="1"/>
  <rect x="19" y="16" width="2" height="1"/>
  <rect x="22" y="16" width="3" height="1"/>
  <rect x="26" y="16" width="2" height="1"/>
  <rect x="30" y="16" width="2" height="1"/>
  <rect x="1" y="17" width="3" height="1"/>
  <rect x="7" y="17" width="1" height="1"/>
  <rect x="9" y="17" width="3" height="1"/>
  <rect x="15" y="17" width="2" height="1"/>
  <rect x="19" y="17" width="2" height="1"/>
  <rect x="23" y="17" width="1" height="1"/>
  <rect x="26" y="17" width="2" height="1"/>
  <rect x="30" y="17" width="2" height="1"/>
  <rect x="3" y="18" width="2" height="1"/>
  <rect x="7" y="18" width="3" height="1"/>
  <rect x="11" y="18" width="2" height="1"/>
  <rect x="15" y="18" width="2" height="1"/>
  <rect x="19" y="18" width="2" height="1"/>
  <rect x="23" y="18" width="1" height="1"/>
  <rect x="26" y="18" width="2" height="1"/>
  <rect x="30" y="18" width="2" height="1"/>
  <rect x="0" y="19" width="5" height="1"/>
  <rect x="7" y="19" width="3" height="1"/>
  <rect x="11" y="19" width="2" height="1"/>
  <rect x="16" y="19" width="1" height="1"/>
  <rect x="19" y="19" width="2" height="1"/>
  <rect x="23" y="19" width="1" height="1"/>
  <rect x="26" y="19" width="2" height="1"/>
  <rect x="30" y="19" width="2" height="1"/>
  <rect x="1" y="20" width="3" height="1"/>
  <rect x="8" y="20" width="2" height="1"/>
  <rect x="16" y="20" width="1" height="1"/>
  <rect x="19" y="20" width="1" height="1"/>
  <rect x="23" y="20" width="1" height="1"/>
  <rect x="27" y="20" width="1" height="1"/>
  <rect x="30" y="20" width="2" height="1"/>
  </svg>
);

Swimm.displayName = "Swimm";
