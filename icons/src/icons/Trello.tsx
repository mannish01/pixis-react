import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Trello = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="0" width="28" height="1"/>
  <rect x="1" y="1" width="30" height="1"/>
  <rect x="0" y="2" width="32" height="1"/>
  <rect x="0" y="3" width="32" height="1"/>
  <rect x="0" y="4" width="32" height="1"/>
  <rect x="0" y="5" width="32" height="1"/>
  <rect x="0" y="6" width="6" height="1"/>
  <rect x="14" y="6" width="4" height="1"/>
  <rect x="26" y="6" width="6" height="1"/>
  <rect x="0" y="7" width="6" height="1"/>
  <rect x="14" y="7" width="4" height="1"/>
  <rect x="26" y="7" width="6" height="1"/>
  <rect x="0" y="8" width="6" height="1"/>
  <rect x="14" y="8" width="4" height="1"/>
  <rect x="26" y="8" width="6" height="1"/>
  <rect x="0" y="9" width="6" height="1"/>
  <rect x="14" y="9" width="4" height="1"/>
  <rect x="26" y="9" width="6" height="1"/>
  <rect x="0" y="10" width="6" height="1"/>
  <rect x="14" y="10" width="4" height="1"/>
  <rect x="26" y="10" width="6" height="1"/>
  <rect x="0" y="11" width="6" height="1"/>
  <rect x="14" y="11" width="4" height="1"/>
  <rect x="26" y="11" width="6" height="1"/>
  <rect x="0" y="12" width="6" height="1"/>
  <rect x="14" y="12" width="4" height="1"/>
  <rect x="26" y="12" width="6" height="1"/>
  <rect x="0" y="13" width="6" height="1"/>
  <rect x="14" y="13" width="4" height="1"/>
  <rect x="26" y="13" width="6" height="1"/>
  <rect x="0" y="14" width="6" height="1"/>
  <rect x="14" y="14" width="4" height="1"/>
  <rect x="26" y="14" width="6" height="1"/>
  <rect x="0" y="15" width="6" height="1"/>
  <rect x="14" y="15" width="4" height="1"/>
  <rect x="26" y="15" width="6" height="1"/>
  <rect x="0" y="16" width="6" height="1"/>
  <rect x="14" y="16" width="5" height="1"/>
  <rect x="26" y="16" width="6" height="1"/>
  <rect x="0" y="17" width="6" height="1"/>
  <rect x="14" y="17" width="18" height="1"/>
  <rect x="0" y="18" width="6" height="1"/>
  <rect x="14" y="18" width="18" height="1"/>
  <rect x="0" y="19" width="6" height="1"/>
  <rect x="14" y="19" width="18" height="1"/>
  <rect x="0" y="20" width="6" height="1"/>
  <rect x="14" y="20" width="18" height="1"/>
  <rect x="0" y="21" width="6" height="1"/>
  <rect x="14" y="21" width="18" height="1"/>
  <rect x="0" y="22" width="6" height="1"/>
  <rect x="14" y="22" width="18" height="1"/>
  <rect x="0" y="23" width="6" height="1"/>
  <rect x="14" y="23" width="18" height="1"/>
  <rect x="0" y="24" width="32" height="1"/>
  <rect x="0" y="25" width="32" height="1"/>
  <rect x="0" y="26" width="32" height="1"/>
  <rect x="0" y="27" width="32" height="1"/>
  <rect x="0" y="28" width="32" height="1"/>
  <rect x="0" y="29" width="32" height="1"/>
  <rect x="1" y="30" width="30" height="1"/>
  <rect x="2" y="31" width="28" height="1"/>
  </svg>
);

Trello.displayName = "Trello";
