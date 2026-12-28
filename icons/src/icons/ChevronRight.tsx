import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const ChevronRight = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="6" y="4" width="2" height="1"/>
  <rect x="6" y="5" width="3" height="1"/>
  <rect x="7" y="6" width="3" height="1"/>
  <rect x="8" y="7" width="2" height="1"/>
  <rect x="8" y="8" width="2" height="1"/>
  <rect x="7" y="9" width="3" height="1"/>
  <rect x="6" y="10" width="3" height="1"/>
  <rect x="6" y="11" width="2" height="1"/>
  </svg>
);

ChevronRight.displayName = "ChevronRight";
