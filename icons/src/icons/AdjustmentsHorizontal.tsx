import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const AdjustmentsHorizontal = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="5" y="2" width="1" height="1"/>
  <rect x="2" y="3" width="2" height="1"/>
  <rect x="5" y="3" width="9" height="1"/>
  <rect x="5" y="4" width="2" height="1"/>
  <rect x="5" y="5" width="1" height="1"/>
  <rect x="10" y="6" width="1" height="1"/>
  <rect x="2" y="7" width="6" height="1"/>
  <rect x="10" y="7" width="4" height="1"/>
  <rect x="2" y="8" width="6" height="1"/>
  <rect x="10" y="8" width="4" height="1"/>
  <rect x="10" y="9" width="1" height="1"/>
  <rect x="5" y="10" width="1" height="1"/>
  <rect x="5" y="11" width="2" height="1"/>
  <rect x="2" y="12" width="2" height="1"/>
  <rect x="5" y="12" width="9" height="1"/>
  <rect x="5" y="13" width="1" height="1"/>
  </svg>
);

AdjustmentsHorizontal.displayName = "AdjustmentsHorizontal";
