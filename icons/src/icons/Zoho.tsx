import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Zoho = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="11" y="9" width="2" height="1"/>
  <rect x="5" y="10" width="3" height="1"/>
  <rect x="10" y="10" width="1" height="1"/>
  <rect x="13" y="10" width="2" height="1"/>
  <rect x="21" y="10" width="3" height="1"/>
  <rect x="1" y="11" width="4" height="1"/>
  <rect x="8" y="11" width="2" height="1"/>
  <rect x="15" y="11" width="6" height="1"/>
  <rect x="23" y="11" width="8" height="1"/>
  <rect x="0" y="12" width="1" height="1"/>
  <rect x="8" y="12" width="2" height="1"/>
  <rect x="16" y="12" width="2" height="1"/>
  <rect x="23" y="12" width="2" height="1"/>
  <rect x="31" y="12" width="1" height="1"/>
  <rect x="0" y="13" width="1" height="1"/>
  <rect x="8" y="13" width="2" height="1"/>
  <rect x="16" y="13" width="2" height="1"/>
  <rect x="23" y="13" width="2" height="1"/>
  <rect x="31" y="13" width="1" height="1"/>
  <rect x="0" y="14" width="1" height="1"/>
  <rect x="8" y="14" width="1" height="1"/>
  <rect x="16" y="14" width="2" height="1"/>
  <rect x="23" y="14" width="2" height="1"/>
  <rect x="31" y="14" width="1" height="1"/>
  <rect x="0" y="15" width="1" height="1"/>
  <rect x="8" y="15" width="2" height="1"/>
  <rect x="16" y="15" width="2" height="1"/>
  <rect x="23" y="15" width="2" height="1"/>
  <rect x="31" y="15" width="1" height="1"/>
  <rect x="1" y="16" width="1" height="1"/>
  <rect x="8" y="16" width="2" height="1"/>
  <rect x="16" y="16" width="1" height="1"/>
  <rect x="23" y="16" width="2" height="1"/>
  <rect x="31" y="16" width="1" height="1"/>
  <rect x="1" y="17" width="1" height="1"/>
  <rect x="8" y="17" width="2" height="1"/>
  <rect x="16" y="17" width="1" height="1"/>
  <rect x="23" y="17" width="2" height="1"/>
  <rect x="31" y="17" width="1" height="1"/>
  <rect x="1" y="18" width="1" height="1"/>
  <rect x="7" y="18" width="6" height="1"/>
  <rect x="15" y="18" width="2" height="1"/>
  <rect x="23" y="18" width="2" height="1"/>
  <rect x="31" y="18" width="1" height="1"/>
  <rect x="1" y="19" width="5" height="1"/>
  <rect x="13" y="19" width="3" height="1"/>
  <rect x="17" y="19" width="15" height="1"/>
  </svg>
);

Zoho.displayName = "Zoho";
