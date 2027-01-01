import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Sublimetext = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="15" width="2" height="1"/>
  <rect x="5" y="15" width="1" height="1"/>
  <rect x="10" y="15" width="1" height="1"/>
  <rect x="0" y="16" width="3" height="1"/>
  <rect x="6" y="16" width="1" height="1"/>
  <rect x="9" y="16" width="1" height="1"/>
  <rect x="12" y="16" width="1" height="1"/>
  <rect x="18" y="16" width="2" height="1"/>
  <rect x="0" y="17" width="1" height="1"/>
  </svg>
);

Sublimetext.displayName = "Sublimetext";
