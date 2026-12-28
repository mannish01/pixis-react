import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Npm = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="1" y="0" width="30" height="1"/>
  <rect x="0" y="1" width="32" height="1"/>
  <rect x="0" y="2" width="32" height="1"/>
  <rect x="0" y="3" width="32" height="1"/>
  <rect x="0" y="4" width="32" height="1"/>
  <rect x="0" y="5" width="32" height="1"/>
  <rect x="0" y="6" width="32" height="1"/>
  <rect x="0" y="7" width="7" height="1"/>
  <rect x="25" y="7" width="7" height="1"/>
  <rect x="0" y="8" width="7" height="1"/>
  <rect x="25" y="8" width="7" height="1"/>
  <rect x="0" y="9" width="7" height="1"/>
  <rect x="25" y="9" width="7" height="1"/>
  <rect x="0" y="10" width="7" height="1"/>
  <rect x="25" y="10" width="7" height="1"/>
  <rect x="0" y="11" width="7" height="1"/>
  <rect x="25" y="11" width="7" height="1"/>
  <rect x="0" y="12" width="7" height="1"/>
  <rect x="16" y="12" width="5" height="1"/>
  <rect x="25" y="12" width="7" height="1"/>
  <rect x="0" y="13" width="7" height="1"/>
  <rect x="16" y="13" width="5" height="1"/>
  <rect x="25" y="13" width="7" height="1"/>
  <rect x="0" y="14" width="7" height="1"/>
  <rect x="16" y="14" width="5" height="1"/>
  <rect x="25" y="14" width="7" height="1"/>
  <rect x="0" y="15" width="7" height="1"/>
  <rect x="16" y="15" width="5" height="1"/>
  <rect x="25" y="15" width="7" height="1"/>
  <rect x="0" y="16" width="7" height="1"/>
  <rect x="16" y="16" width="5" height="1"/>
  <rect x="25" y="16" width="7" height="1"/>
  <rect x="0" y="17" width="7" height="1"/>
  <rect x="16" y="17" width="5" height="1"/>
  <rect x="25" y="17" width="7" height="1"/>
  <rect x="0" y="18" width="7" height="1"/>
  <rect x="16" y="18" width="5" height="1"/>
  <rect x="25" y="18" width="7" height="1"/>
  <rect x="0" y="19" width="7" height="1"/>
  <rect x="16" y="19" width="5" height="1"/>
  <rect x="25" y="19" width="7" height="1"/>
  <rect x="0" y="20" width="7" height="1"/>
  <rect x="16" y="20" width="5" height="1"/>
  <rect x="25" y="20" width="7" height="1"/>
  <rect x="0" y="21" width="7" height="1"/>
  <rect x="16" y="21" width="5" height="1"/>
  <rect x="25" y="21" width="7" height="1"/>
  <rect x="0" y="22" width="7" height="1"/>
  <rect x="16" y="22" width="5" height="1"/>
  <rect x="25" y="22" width="7" height="1"/>
  <rect x="0" y="23" width="7" height="1"/>
  <rect x="16" y="23" width="5" height="1"/>
  <rect x="25" y="23" width="7" height="1"/>
  <rect x="0" y="24" width="7" height="1"/>
  <rect x="16" y="24" width="5" height="1"/>
  <rect x="25" y="24" width="7" height="1"/>
  <rect x="0" y="25" width="7" height="1"/>
  <rect x="16" y="25" width="5" height="1"/>
  <rect x="25" y="25" width="7" height="1"/>
  <rect x="0" y="26" width="32" height="1"/>
  <rect x="0" y="27" width="32" height="1"/>
  <rect x="0" y="28" width="32" height="1"/>
  <rect x="0" y="29" width="32" height="1"/>
  <rect x="0" y="30" width="32" height="1"/>
  <rect x="1" y="31" width="30" height="1"/>
  </svg>
);

Npm.displayName = "Npm";
