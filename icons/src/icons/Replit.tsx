import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Replit = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="3" y="0" width="12" height="1"/>
  <rect x="3" y="1" width="13" height="1"/>
  <rect x="3" y="2" width="13" height="1"/>
  <rect x="3" y="3" width="13" height="1"/>
  <rect x="3" y="4" width="13" height="1"/>
  <rect x="3" y="5" width="13" height="1"/>
  <rect x="3" y="6" width="13" height="1"/>
  <rect x="3" y="7" width="13" height="1"/>
  <rect x="3" y="8" width="13" height="1"/>
  <rect x="3" y="9" width="13" height="1"/>
  <rect x="4" y="10" width="12" height="1"/>
  <rect x="16" y="11" width="13" height="1"/>
  <rect x="16" y="12" width="13" height="1"/>
  <rect x="16" y="13" width="13" height="1"/>
  <rect x="16" y="14" width="13" height="1"/>
  <rect x="16" y="15" width="13" height="1"/>
  <rect x="16" y="16" width="13" height="1"/>
  <rect x="16" y="17" width="13" height="1"/>
  <rect x="16" y="18" width="13" height="1"/>
  <rect x="16" y="19" width="13" height="1"/>
  <rect x="16" y="20" width="13" height="1"/>
  <rect x="4" y="21" width="12" height="1"/>
  <rect x="3" y="22" width="13" height="1"/>
  <rect x="3" y="23" width="13" height="1"/>
  <rect x="3" y="24" width="13" height="1"/>
  <rect x="3" y="25" width="13" height="1"/>
  <rect x="3" y="26" width="13" height="1"/>
  <rect x="3" y="27" width="13" height="1"/>
  <rect x="3" y="28" width="13" height="1"/>
  <rect x="3" y="29" width="13" height="1"/>
  <rect x="3" y="30" width="13" height="1"/>
  <rect x="3" y="31" width="12" height="1"/>
  </svg>
);

Replit.displayName = "Replit";
