import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Discord = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="8" y="4" width="4" height="1"/>
  <rect x="20" y="4" width="4" height="1"/>
  <rect x="6" y="5" width="20" height="1"/>
  <rect x="4" y="6" width="24" height="1"/>
  <rect x="4" y="7" width="24" height="1"/>
  <rect x="3" y="8" width="26" height="1"/>
  <rect x="3" y="9" width="26" height="1"/>
  <rect x="2" y="10" width="28" height="1"/>
  <rect x="2" y="11" width="28" height="1"/>
  <rect x="1" y="12" width="30" height="1"/>
  <rect x="1" y="13" width="30" height="1"/>
  <rect x="1" y="14" width="8" height="1"/>
  <rect x="12" y="14" width="8" height="1"/>
  <rect x="23" y="14" width="8" height="1"/>
  <rect x="1" y="15" width="7" height="1"/>
  <rect x="13" y="15" width="6" height="1"/>
  <rect x="24" y="15" width="7" height="1"/>
  <rect x="0" y="16" width="8" height="1"/>
  <rect x="13" y="16" width="6" height="1"/>
  <rect x="24" y="16" width="8" height="1"/>
  <rect x="0" y="17" width="8" height="1"/>
  <rect x="14" y="17" width="4" height="1"/>
  <rect x="24" y="17" width="8" height="1"/>
  <rect x="0" y="18" width="8" height="1"/>
  <rect x="13" y="18" width="6" height="1"/>
  <rect x="24" y="18" width="8" height="1"/>
  <rect x="0" y="19" width="9" height="1"/>
  <rect x="13" y="19" width="6" height="1"/>
  <rect x="23" y="19" width="9" height="1"/>
  <rect x="0" y="20" width="32" height="1"/>
  <rect x="0" y="21" width="32" height="1"/>
  <rect x="0" y="22" width="32" height="1"/>
  <rect x="0" y="23" width="32" height="1"/>
  <rect x="1" y="24" width="7" height="1"/>
  <rect x="10" y="24" width="12" height="1"/>
  <rect x="24" y="24" width="7" height="1"/>
  <rect x="2" y="25" width="8" height="1"/>
  <rect x="22" y="25" width="8" height="1"/>
  <rect x="4" y="26" width="5" height="1"/>
  <rect x="23" y="26" width="5" height="1"/>
  <rect x="6" y="27" width="3" height="1"/>
  <rect x="23" y="27" width="3" height="1"/>
  </svg>
);

Discord.displayName = "Discord";
