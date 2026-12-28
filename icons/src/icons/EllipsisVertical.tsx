import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const EllipsisVertical = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="7" y="2" width="2" height="1"/>
  <rect x="7" y="3" width="2" height="1"/>
  <rect x="7" y="4" width="2" height="1"/>
  <rect x="7" y="7" width="2" height="1"/>
  <rect x="7" y="8" width="2" height="1"/>
  <rect x="7" y="11" width="2" height="1"/>
  <rect x="7" y="12" width="2" height="1"/>
  <rect x="7" y="13" width="2" height="1"/>
  </svg>
);

EllipsisVertical.displayName = "EllipsisVertical";
