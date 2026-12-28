import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const GiftTop = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="2" width="5" height="1"/>
  <rect x="9" y="2" width="5" height="1"/>
  <rect x="2" y="3" width="2" height="1"/>
  <rect x="12" y="3" width="2" height="1"/>
  <rect x="2" y="4" width="1" height="1"/>
  <rect x="13" y="4" width="1" height="1"/>
  <rect x="2" y="5" width="1" height="1"/>
  <rect x="5" y="5" width="2" height="1"/>
  <rect x="9" y="5" width="2" height="1"/>
  <rect x="13" y="5" width="1" height="1"/>
  <rect x="2" y="6" width="1" height="1"/>
  <rect x="5" y="6" width="2" height="1"/>
  <rect x="9" y="6" width="2" height="1"/>
  <rect x="13" y="6" width="1" height="1"/>
  <rect x="2" y="9" width="4" height="1"/>
  <rect x="10" y="9" width="4" height="1"/>
  <rect x="2" y="10" width="4" height="1"/>
  <rect x="10" y="10" width="4" height="1"/>
  <rect x="2" y="11" width="1" height="1"/>
  <rect x="13" y="11" width="1" height="1"/>
  <rect x="2" y="12" width="1" height="1"/>
  <rect x="5" y="12" width="2" height="1"/>
  <rect x="9" y="12" width="2" height="1"/>
  <rect x="13" y="12" width="1" height="1"/>
  <rect x="2" y="13" width="5" height="1"/>
  <rect x="9" y="13" width="5" height="1"/>
  </svg>
);

GiftTop.displayName = "GiftTop";
