import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const CircleStack = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="5" y="1" width="6" height="1"/>
  <rect x="3" y="2" width="10" height="1"/>
  <rect x="2" y="3" width="12" height="1"/>
  <rect x="2" y="4" width="12" height="1"/>
  <rect x="3" y="5" width="10" height="1"/>
  <rect x="5" y="6" width="6" height="1"/>
  <rect x="2" y="7" width="1" height="1"/>
  <rect x="13" y="7" width="1" height="1"/>
  <rect x="2" y="8" width="12" height="1"/>
  <rect x="3" y="9" width="10" height="1"/>
  <rect x="5" y="10" width="6" height="1"/>
  <rect x="2" y="11" width="1" height="1"/>
  <rect x="13" y="11" width="1" height="1"/>
  <rect x="2" y="12" width="12" height="1"/>
  <rect x="3" y="13" width="10" height="1"/>
  <rect x="5" y="14" width="6" height="1"/>
  </svg>
);

CircleStack.displayName = "CircleStack";
