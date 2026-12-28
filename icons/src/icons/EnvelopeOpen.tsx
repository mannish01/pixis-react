import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const EnvelopeOpen = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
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
  <rect x="5" y="2" width="6" height="1"/>
  <rect x="4" y="3" width="8" height="1"/>
  <rect x="2" y="4" width="12" height="1"/>
  <rect x="1" y="5" width="14" height="1"/>
  <rect x="1" y="6" width="14" height="1"/>
  <rect x="1" y="7" width="14" height="1"/>
  <rect x="1" y="8" width="2" height="1"/>
  <rect x="6" y="8" width="4" height="1"/>
  <rect x="13" y="8" width="2" height="1"/>
  <rect x="1" y="9" width="3" height="1"/>
  <rect x="12" y="9" width="3" height="1"/>
  <rect x="1" y="10" width="5" height="1"/>
  <rect x="10" y="10" width="5" height="1"/>
  <rect x="1" y="11" width="14" height="1"/>
  <rect x="1" y="12" width="14" height="1"/>
  <rect x="1" y="13" width="14" height="1"/>
  </svg>
);

EnvelopeOpen.displayName = "EnvelopeOpen";
