import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Terser = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="1" y="11" width="1" height="1"/>
  <rect x="0" y="12" width="2" height="1"/>
  <rect x="0" y="13" width="2" height="1"/>
  <rect x="0" y="14" width="2" height="1"/>
  <rect x="0" y="15" width="3" height="1"/>
  <rect x="5" y="15" width="4" height="1"/>
  <rect x="11" y="15" width="3" height="1"/>
  <rect x="16" y="15" width="4" height="1"/>
  <rect x="22" y="15" width="4" height="1"/>
  <rect x="28" y="15" width="4" height="1"/>
  <rect x="0" y="16" width="3" height="1"/>
  <rect x="4" y="16" width="6" height="1"/>
  <rect x="11" y="16" width="2" height="1"/>
  <rect x="15" y="16" width="3" height="1"/>
  <rect x="21" y="16" width="6" height="1"/>
  <rect x="28" y="16" width="2" height="1"/>
  <rect x="0" y="17" width="2" height="1"/>
  <rect x="4" y="17" width="6" height="1"/>
  <rect x="11" y="17" width="2" height="1"/>
  <rect x="16" y="17" width="4" height="1"/>
  <rect x="21" y="17" width="6" height="1"/>
  <rect x="28" y="17" width="2" height="1"/>
  <rect x="0" y="18" width="2" height="1"/>
  <rect x="4" y="18" width="3" height="1"/>
  <rect x="11" y="18" width="2" height="1"/>
  <rect x="17" y="18" width="3" height="1"/>
  <rect x="21" y="18" width="4" height="1"/>
  <rect x="28" y="18" width="2" height="1"/>
  <rect x="1" y="19" width="2" height="1"/>
  <rect x="4" y="19" width="5" height="1"/>
  <rect x="11" y="19" width="2" height="1"/>
  <rect x="16" y="19" width="4" height="1"/>
  <rect x="22" y="19" width="4" height="1"/>
  <rect x="28" y="19" width="2" height="1"/>
  <rect x="1" y="20" width="2" height="1"/>
  <rect x="5" y="20" width="3" height="1"/>
  <rect x="11" y="20" width="1" height="1"/>
  <rect x="16" y="20" width="3" height="1"/>
  <rect x="23" y="20" width="3" height="1"/>
  <rect x="28" y="20" width="2" height="1"/>
  </svg>
);

Terser.displayName = "Terser";
