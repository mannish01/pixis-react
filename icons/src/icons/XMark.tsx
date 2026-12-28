import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const XMark = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="4" y="4" width="2" height="1"/>
  <rect x="10" y="4" width="2" height="1"/>
  <rect x="4" y="5" width="3" height="1"/>
  <rect x="9" y="5" width="3" height="1"/>
  <rect x="5" y="6" width="6" height="1"/>
  <rect x="6" y="7" width="4" height="1"/>
  <rect x="6" y="8" width="4" height="1"/>
  <rect x="5" y="9" width="6" height="1"/>
  <rect x="4" y="10" width="3" height="1"/>
  <rect x="9" y="10" width="3" height="1"/>
  <rect x="4" y="11" width="2" height="1"/>
  <rect x="10" y="11" width="2" height="1"/>
  </svg>
);

XMark.displayName = "XMark";
