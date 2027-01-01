import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Codesee = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="9" y="14" width="2" height="1"/>
  <rect x="13" y="14" width="1" height="1"/>
  <rect x="16" y="14" width="3" height="1"/>
  <rect x="20" y="14" width="1" height="1"/>
  <rect x="23" y="14" width="1" height="1"/>
  <rect x="26" y="14" width="2" height="1"/>
  <rect x="30" y="14" width="1" height="1"/>
  <rect x="1" y="15" width="2" height="1"/>
  <rect x="5" y="15" width="1" height="1"/>
  <rect x="9" y="15" width="1" height="1"/>
  <rect x="12" y="15" width="1" height="1"/>
  <rect x="14" y="15" width="1" height="1"/>
  <rect x="16" y="15" width="1" height="1"/>
  <rect x="18" y="15" width="2" height="1"/>
  <rect x="21" y="15" width="1" height="1"/>
  <rect x="23" y="15" width="1" height="1"/>
  <rect x="26" y="15" width="1" height="1"/>
  <rect x="29" y="15" width="1" height="1"/>
  <rect x="31" y="15" width="1" height="1"/>
  <rect x="0" y="16" width="2" height="1"/>
  <rect x="3" y="16" width="1" height="1"/>
  <rect x="6" y="16" width="1" height="1"/>
  <rect x="9" y="16" width="1" height="1"/>
  <rect x="12" y="16" width="1" height="1"/>
  <rect x="14" y="16" width="2" height="1"/>
  <rect x="18" y="16" width="4" height="1"/>
  <rect x="24" y="16" width="4" height="1"/>
  <rect x="29" y="16" width="3" height="1"/>
  <rect x="1" y="17" width="2" height="1"/>
  <rect x="5" y="17" width="1" height="1"/>
  <rect x="9" y="17" width="1" height="1"/>
  <rect x="12" y="17" width="1" height="1"/>
  <rect x="14" y="17" width="1" height="1"/>
  <rect x="16" y="17" width="1" height="1"/>
  <rect x="18" y="17" width="2" height="1"/>
  <rect x="24" y="17" width="1" height="1"/>
  <rect x="26" y="17" width="1" height="1"/>
  <rect x="29" y="17" width="1" height="1"/>
  <rect x="10" y="18" width="1" height="1"/>
  <rect x="13" y="18" width="1" height="1"/>
  <rect x="17" y="18" width="1" height="1"/>
  <rect x="20" y="18" width="1" height="1"/>
  <rect x="23" y="18" width="1" height="1"/>
  <rect x="27" y="18" width="1" height="1"/>
  <rect x="30" y="18" width="1" height="1"/>
  </svg>
);

Codesee.displayName = "Codesee";
