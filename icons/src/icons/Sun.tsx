import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Sun = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="7" y="1" width="2" height="1"/>
  <rect x="7" y="2" width="2" height="1"/>
  <rect x="3" y="3" width="2" height="1"/>
  <rect x="7" y="3" width="2" height="1"/>
  <rect x="11" y="3" width="2" height="1"/>
  <rect x="3" y="4" width="2" height="1"/>
  <rect x="11" y="4" width="2" height="1"/>
  <rect x="6" y="6" width="4" height="1"/>
  <rect x="1" y="7" width="3" height="1"/>
  <rect x="6" y="7" width="4" height="1"/>
  <rect x="12" y="7" width="3" height="1"/>
  <rect x="1" y="8" width="3" height="1"/>
  <rect x="6" y="8" width="4" height="1"/>
  <rect x="12" y="8" width="3" height="1"/>
  <rect x="6" y="9" width="4" height="1"/>
  <rect x="3" y="11" width="2" height="1"/>
  <rect x="11" y="11" width="2" height="1"/>
  <rect x="3" y="12" width="2" height="1"/>
  <rect x="7" y="12" width="2" height="1"/>
  <rect x="11" y="12" width="2" height="1"/>
  <rect x="7" y="13" width="2" height="1"/>
  <rect x="7" y="14" width="2" height="1"/>
  </svg>
);

Sun.displayName = "Sun";
