import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Tag = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="3" y="2" width="6" height="1"/>
  <rect x="2" y="3" width="8" height="1"/>
  <rect x="2" y="4" width="2" height="1"/>
  <rect x="6" y="4" width="5" height="1"/>
  <rect x="2" y="5" width="2" height="1"/>
  <rect x="6" y="5" width="6" height="1"/>
  <rect x="2" y="6" width="11" height="1"/>
  <rect x="2" y="7" width="12" height="1"/>
  <rect x="2" y="8" width="12" height="1"/>
  <rect x="3" y="9" width="11" height="1"/>
  <rect x="4" y="10" width="10" height="1"/>
  <rect x="5" y="11" width="8" height="1"/>
  <rect x="6" y="12" width="6" height="1"/>
  <rect x="7" y="13" width="4" height="1"/>
  </svg>
);

Tag.displayName = "Tag";
