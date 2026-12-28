import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Newspaper = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="2" width="8" height="1"/>
  <rect x="2" y="3" width="8" height="1"/>
  <rect x="2" y="4" width="2" height="1"/>
  <rect x="8" y="4" width="2" height="1"/>
  <rect x="2" y="5" width="2" height="1"/>
  <rect x="8" y="5" width="2" height="1"/>
  <rect x="12" y="5" width="2" height="1"/>
  <rect x="2" y="6" width="8" height="1"/>
  <rect x="12" y="6" width="2" height="1"/>
  <rect x="2" y="7" width="2" height="1"/>
  <rect x="8" y="7" width="2" height="1"/>
  <rect x="12" y="7" width="2" height="1"/>
  <rect x="2" y="8" width="2" height="1"/>
  <rect x="8" y="8" width="2" height="1"/>
  <rect x="12" y="8" width="2" height="1"/>
  <rect x="2" y="9" width="8" height="1"/>
  <rect x="12" y="9" width="2" height="1"/>
  <rect x="2" y="10" width="2" height="1"/>
  <rect x="8" y="10" width="2" height="1"/>
  <rect x="12" y="10" width="2" height="1"/>
  <rect x="2" y="11" width="2" height="1"/>
  <rect x="8" y="11" width="2" height="1"/>
  <rect x="12" y="11" width="2" height="1"/>
  <rect x="2" y="12" width="8" height="1"/>
  <rect x="3" y="13" width="8" height="1"/>
  </svg>
);

Newspaper.displayName = "Newspaper";
