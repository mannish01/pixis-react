import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Traackr = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="12" width="1" height="1"/>
  <rect x="3" y="12" width="1" height="1"/>
  <rect x="5" y="12" width="1" height="1"/>
  <rect x="8" y="12" width="1" height="1"/>
  <rect x="0" y="13" width="2" height="1"/>
  <rect x="3" y="13" width="1" height="1"/>
  <rect x="5" y="13" width="4" height="1"/>
  <rect x="10" y="14" width="1" height="1"/>
  <rect x="26" y="14" width="1" height="1"/>
  <rect x="2" y="15" width="2" height="1"/>
  <rect x="5" y="15" width="2" height="1"/>
  <rect x="10" y="15" width="2" height="1"/>
  <rect x="13" y="15" width="1" height="1"/>
  <rect x="16" y="15" width="2" height="1"/>
  <rect x="19" y="15" width="3" height="1"/>
  <rect x="23" y="15" width="2" height="1"/>
  <rect x="26" y="15" width="1" height="1"/>
  <rect x="28" y="15" width="1" height="1"/>
  <rect x="30" y="15" width="2" height="1"/>
  <rect x="5" y="16" width="2" height="1"/>
  <rect x="10" y="16" width="1" height="1"/>
  <rect x="13" y="16" width="1" height="1"/>
  <rect x="15" y="16" width="3" height="1"/>
  <rect x="19" y="16" width="4" height="1"/>
  <rect x="26" y="16" width="2" height="1"/>
  <rect x="30" y="16" width="1" height="1"/>
  <rect x="3" y="17" width="1" height="1"/>
  <rect x="10" y="17" width="2" height="1"/>
  <rect x="13" y="17" width="1" height="1"/>
  <rect x="15" y="17" width="3" height="1"/>
  <rect x="19" y="17" width="3" height="1"/>
  <rect x="23" y="17" width="2" height="1"/>
  <rect x="26" y="17" width="1" height="1"/>
  <rect x="28" y="17" width="1" height="1"/>
  <rect x="30" y="17" width="1" height="1"/>
  <rect x="2" y="18" width="2" height="1"/>
  <rect x="3" y="19" width="1" height="1"/>
  </svg>
);

Traackr.displayName = "Traackr";
