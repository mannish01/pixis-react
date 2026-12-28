import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const ArrowLongRight = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="10" y="5" width="2" height="1"/>
  <rect x="11" y="6" width="2" height="1"/>
  <rect x="2" y="7" width="12" height="1"/>
  <rect x="2" y="8" width="12" height="1"/>
  <rect x="11" y="9" width="2" height="1"/>
  <rect x="10" y="10" width="2" height="1"/>
  </svg>
);

ArrowLongRight.displayName = "ArrowLongRight";
