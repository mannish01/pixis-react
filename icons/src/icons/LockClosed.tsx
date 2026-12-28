import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const LockClosed = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="6" y="1" width="4" height="1"/>
  <rect x="5" y="2" width="6" height="1"/>
  <rect x="5" y="3" width="1" height="1"/>
  <rect x="10" y="3" width="1" height="1"/>
  <rect x="5" y="4" width="1" height="1"/>
  <rect x="10" y="4" width="1" height="1"/>
  <rect x="5" y="5" width="1" height="1"/>
  <rect x="10" y="5" width="1" height="1"/>
  <rect x="5" y="6" width="1" height="1"/>
  <rect x="10" y="6" width="1" height="1"/>
  <rect x="3" y="7" width="10" height="1"/>
  <rect x="3" y="8" width="10" height="1"/>
  <rect x="3" y="9" width="10" height="1"/>
  <rect x="3" y="10" width="10" height="1"/>
  <rect x="3" y="11" width="10" height="1"/>
  <rect x="3" y="12" width="10" height="1"/>
  <rect x="3" y="13" width="10" height="1"/>
  <rect x="3" y="14" width="10" height="1"/>
  </svg>
);

LockClosed.displayName = "LockClosed";
