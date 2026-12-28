import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Bars3BottomLeft = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="3" width="12" height="1"/>
  <rect x="2" y="7" width="12" height="1"/>
  <rect x="2" y="8" width="12" height="1"/>
  <rect x="2" y="12" width="6" height="1"/>
  </svg>
);

Bars3BottomLeft.displayName = "Bars3BottomLeft";
