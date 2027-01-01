import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Hoppscotch = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="14" y="5" width="4" height="1"/>
  <rect x="11" y="6" width="10" height="1"/>
  <rect x="9" y="7" width="14" height="1"/>
  <rect x="2" y="8" width="10" height="1"/>
  <rect x="20" y="8" width="4" height="1"/>
  <rect x="1" y="9" width="9" height="1"/>
  <rect x="20" y="9" width="5" height="1"/>
  <rect x="0" y="10" width="3" height="1"/>
  <rect x="8" y="10" width="1" height="1"/>
  <rect x="17" y="10" width="9" height="1"/>
  <rect x="0" y="11" width="2" height="1"/>
  <rect x="17" y="11" width="9" height="1"/>
  <rect x="0" y="12" width="3" height="1"/>
  <rect x="17" y="12" width="10" height="1"/>
  <rect x="1" y="13" width="2" height="1"/>
  <rect x="7" y="13" width="3" height="1"/>
  <rect x="17" y="13" width="10" height="1"/>
  <rect x="1" y="14" width="3" height="1"/>
  <rect x="7" y="14" width="4" height="1"/>
  <rect x="19" y="14" width="9" height="1"/>
  <rect x="2" y="15" width="3" height="1"/>
  <rect x="8" y="15" width="2" height="1"/>
  <rect x="21" y="15" width="7" height="1"/>
  <rect x="3" y="16" width="4" height="1"/>
  <rect x="23" y="16" width="5" height="1"/>
  <rect x="4" y="17" width="4" height="1"/>
  <rect x="14" y="17" width="3" height="1"/>
  <rect x="25" y="17" width="4" height="1"/>
  <rect x="5" y="18" width="5" height="1"/>
  <rect x="14" y="18" width="3" height="1"/>
  <rect x="26" y="18" width="4" height="1"/>
  <rect x="7" y="19" width="5" height="1"/>
  <rect x="22" y="19" width="2" height="1"/>
  <rect x="27" y="19" width="4" height="1"/>
  <rect x="7" y="20" width="7" height="1"/>
  <rect x="21" y="20" width="4" height="1"/>
  <rect x="28" y="20" width="3" height="1"/>
  <rect x="8" y="21" width="8" height="1"/>
  <rect x="22" y="21" width="2" height="1"/>
  <rect x="29" y="21" width="3" height="1"/>
  <rect x="8" y="22" width="11" height="1"/>
  <rect x="30" y="22" width="2" height="1"/>
  <rect x="9" y="23" width="13" height="1"/>
  <rect x="29" y="23" width="3" height="1"/>
  <rect x="10" y="24" width="22" height="1"/>
  <rect x="11" y="25" width="20" height="1"/>
  <rect x="14" y="26" width="4" height="1"/>
  <rect x="26" y="26" width="1" height="1"/>
  </svg>
);

Hoppscotch.displayName = "Hoppscotch";
