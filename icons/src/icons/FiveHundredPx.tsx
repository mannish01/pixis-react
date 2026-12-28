import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const FiveHundredPx = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="12" width="5" height="1"/>
  <rect x="8" y="12" width="4" height="1"/>
  <rect x="17" y="12" width="3" height="1"/>
  <rect x="24" y="12" width="3" height="1"/>
  <rect x="28" y="12" width="1" height="1"/>
  <rect x="31" y="12" width="1" height="1"/>
  <rect x="0" y="13" width="1" height="1"/>
  <rect x="7" y="13" width="1" height="1"/>
  <rect x="12" y="13" width="1" height="1"/>
  <rect x="15" y="13" width="2" height="1"/>
  <rect x="20" y="13" width="2" height="1"/>
  <rect x="23" y="13" width="1" height="1"/>
  <rect x="29" y="13" width="2" height="1"/>
  <rect x="0" y="14" width="1" height="1"/>
  <rect x="2" y="14" width="1" height="1"/>
  <rect x="6" y="14" width="1" height="1"/>
  <rect x="13" y="14" width="1" height="1"/>
  <rect x="15" y="14" width="1" height="1"/>
  <rect x="21" y="14" width="1" height="1"/>
  <rect x="23" y="14" width="1" height="1"/>
  <rect x="29" y="14" width="2" height="1"/>
  <rect x="0" y="15" width="2" height="1"/>
  <rect x="4" y="15" width="1" height="1"/>
  <rect x="6" y="15" width="1" height="1"/>
  <rect x="13" y="15" width="1" height="1"/>
  <rect x="23" y="15" width="1" height="1"/>
  <rect x="25" y="15" width="2" height="1"/>
  <rect x="28" y="15" width="1" height="1"/>
  <rect x="31" y="15" width="1" height="1"/>
  <rect x="6" y="16" width="1" height="1"/>
  <rect x="13" y="16" width="1" height="1"/>
  <rect x="23" y="16" width="1" height="1"/>
  <rect x="6" y="17" width="1" height="1"/>
  <rect x="13" y="17" width="1" height="1"/>
  <rect x="15" y="17" width="1" height="1"/>
  <rect x="21" y="17" width="1" height="1"/>
  <rect x="23" y="17" width="1" height="1"/>
  <rect x="0" y="18" width="1" height="1"/>
  <rect x="4" y="18" width="1" height="1"/>
  <rect x="7" y="18" width="1" height="1"/>
  <rect x="12" y="18" width="1" height="1"/>
  <rect x="15" y="18" width="2" height="1"/>
  <rect x="20" y="18" width="2" height="1"/>
  <rect x="1" y="19" width="3" height="1"/>
  <rect x="8" y="19" width="4" height="1"/>
  <rect x="17" y="19" width="3" height="1"/>
  </svg>
);

FiveHundredPx.displayName = "FiveHundredPx";
