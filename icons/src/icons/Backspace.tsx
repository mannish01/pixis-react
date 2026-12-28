import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Backspace = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    width={size}
    height={size}
    fill="currentColor"
    color={color}
    shapeRendering="crispEdges"
    {...props}
  >
    <rect x="5" y="3" width="9" height="1"/>
  <rect x="4" y="4" width="11" height="1"/>
  <rect x="3" y="5" width="12" height="1"/>
  <rect x="2" y="6" width="5" height="1"/>
  <rect x="9" y="6" width="1" height="1"/>
  <rect x="12" y="6" width="3" height="1"/>
  <rect x="1" y="7" width="7" height="1"/>
  <rect x="11" y="7" width="4" height="1"/>
  <rect x="1" y="8" width="7" height="1"/>
  <rect x="11" y="8" width="4" height="1"/>
  <rect x="2" y="9" width="5" height="1"/>
  <rect x="9" y="9" width="1" height="1"/>
  <rect x="12" y="9" width="3" height="1"/>
  <rect x="3" y="10" width="12" height="1"/>
  <rect x="4" y="11" width="11" height="1"/>
  <rect x="5" y="12" width="9" height="1"/>
  </svg>
);

Backspace.displayName = "Backspace";
