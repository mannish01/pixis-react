import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Bars4 = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="2" width="12" height="1"/>
  <rect x="2" y="6" width="12" height="1"/>
  <rect x="2" y="9" width="12" height="1"/>
  <rect x="2" y="13" width="12" height="1"/>
  </svg>
);

Bars4.displayName = "Bars4";
