import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Datagrip = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="0" width="2" height="1"/>
  <rect x="18" y="0" width="2" height="1"/>
  <rect x="0" y="1" width="8" height="1"/>
  <rect x="17" y="1" width="5" height="1"/>
  <rect x="0" y="2" width="14" height="1"/>
  <rect x="15" y="2" width="9" height="1"/>
  <rect x="0" y="3" width="27" height="1"/>
  <rect x="0" y="4" width="29" height="1"/>
  <rect x="0" y="5" width="30" height="1"/>
  <rect x="0" y="6" width="6" height="1"/>
  <rect x="26" y="6" width="4" height="1"/>
  <rect x="0" y="7" width="6" height="1"/>
  <rect x="26" y="7" width="4" height="1"/>
  <rect x="0" y="8" width="6" height="1"/>
  <rect x="19" y="8" width="2" height="1"/>
  <rect x="26" y="8" width="5" height="1"/>
  <rect x="0" y="9" width="6" height="1"/>
  <rect x="8" y="9" width="6" height="1"/>
  <rect x="17" y="9" width="6" height="1"/>
  <rect x="26" y="9" width="5" height="1"/>
  <rect x="0" y="10" width="6" height="1"/>
  <rect x="8" y="10" width="2" height="1"/>
  <rect x="12" y="10" width="3" height="1"/>
  <rect x="17" y="10" width="2" height="1"/>
  <rect x="22" y="10" width="1" height="1"/>
  <rect x="26" y="10" width="5" height="1"/>
  <rect x="0" y="11" width="6" height="1"/>
  <rect x="8" y="11" width="2" height="1"/>
  <rect x="13" y="11" width="2" height="1"/>
  <rect x="16" y="11" width="2" height="1"/>
  <rect x="26" y="11" width="5" height="1"/>
  <rect x="0" y="12" width="6" height="1"/>
  <rect x="8" y="12" width="2" height="1"/>
  <rect x="14" y="12" width="4" height="1"/>
  <rect x="20" y="12" width="4" height="1"/>
  <rect x="26" y="12" width="5" height="1"/>
  <rect x="0" y="13" width="6" height="1"/>
  <rect x="8" y="13" width="2" height="1"/>
  <rect x="14" y="13" width="4" height="1"/>
  <rect x="21" y="13" width="3" height="1"/>
  <rect x="26" y="13" width="5" height="1"/>
  <rect x="0" y="14" width="6" height="1"/>
  <rect x="8" y="14" width="2" height="1"/>
  <rect x="13" y="14" width="2" height="1"/>
  <rect x="16" y="14" width="3" height="1"/>
  <rect x="22" y="14" width="2" height="1"/>
  <rect x="26" y="14" width="5" height="1"/>
  <rect x="1" y="15" width="5" height="1"/>
  <rect x="8" y="15" width="7" height="1"/>
  <rect x="17" y="15" width="7" height="1"/>
  <rect x="26" y="15" width="6" height="1"/>
  <rect x="2" y="16" width="4" height="1"/>
  <rect x="8" y="16" width="5" height="1"/>
  <rect x="18" y="16" width="5" height="1"/>
  <rect x="26" y="16" width="6" height="1"/>
  <rect x="3" y="17" width="3" height="1"/>
  <rect x="26" y="17" width="6" height="1"/>
  <rect x="4" y="18" width="2" height="1"/>
  <rect x="26" y="18" width="5" height="1"/>
  <rect x="3" y="19" width="3" height="1"/>
  <rect x="26" y="19" width="4" height="1"/>
  <rect x="3" y="20" width="3" height="1"/>
  <rect x="26" y="20" width="2" height="1"/>
  <rect x="3" y="21" width="3" height="1"/>
  <rect x="26" y="21" width="2" height="1"/>
  <rect x="2" y="22" width="4" height="1"/>
  <rect x="8" y="22" width="7" height="1"/>
  <rect x="26" y="22" width="2" height="1"/>
  <rect x="2" y="23" width="4" height="1"/>
  <rect x="26" y="23" width="2" height="1"/>
  <rect x="2" y="24" width="4" height="1"/>
  <rect x="1" y="25" width="5" height="1"/>
  <rect x="1" y="26" width="22" height="1"/>
  <rect x="1" y="27" width="22" height="1"/>
  <rect x="1" y="28" width="22" height="1"/>
  <rect x="6" y="29" width="16" height="1"/>
  <rect x="12" y="30" width="10" height="1"/>
  <rect x="19" y="31" width="3" height="1"/>
  </svg>
);

Datagrip.displayName = "Datagrip";
