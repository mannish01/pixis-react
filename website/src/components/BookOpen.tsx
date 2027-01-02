import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const BookOpen = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="3" width="5" height="1"/>
  <rect x="9" y="3" width="5" height="1"/>
  <rect x="2" y="4" width="5" height="1"/>
  <rect x="9" y="4" width="5" height="1"/>
  <rect x="2" y="5" width="5" height="1"/>
  <rect x="9" y="5" width="5" height="1"/>
  <rect x="2" y="6" width="5" height="1"/>
  <rect x="9" y="6" width="5" height="1"/>
  <rect x="2" y="7" width="5" height="1"/>
  <rect x="9" y="7" width="5" height="1"/>
  <rect x="2" y="8" width="5" height="1"/>
  <rect x="9" y="8" width="5" height="1"/>
  <rect x="2" y="9" width="5" height="1"/>
  <rect x="9" y="9" width="5" height="1"/>
  <rect x="2" y="10" width="5" height="1"/>
  <rect x="9" y="10" width="5" height="1"/>
  <rect x="2" y="11" width="5" height="1"/>
  <rect x="9" y="11" width="5" height="1"/>
  <rect x="6" y="12" width="1" height="1"/>
  <rect x="9" y="12" width="1" height="1"/>
  </svg>
);

BookOpen.displayName = "BookOpen";
