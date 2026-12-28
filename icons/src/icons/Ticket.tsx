import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Ticket = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="1" y="3" width="14" height="1"/>
  <rect x="1" y="4" width="14" height="1"/>
  <rect x="1" y="5" width="9" height="1"/>
  <rect x="11" y="5" width="4" height="1"/>
  <rect x="2" y="6" width="8" height="1"/>
  <rect x="11" y="6" width="3" height="1"/>
  <rect x="3" y="7" width="10" height="1"/>
  <rect x="3" y="8" width="10" height="1"/>
  <rect x="2" y="9" width="8" height="1"/>
  <rect x="11" y="9" width="3" height="1"/>
  <rect x="1" y="10" width="9" height="1"/>
  <rect x="11" y="10" width="4" height="1"/>
  <rect x="1" y="11" width="14" height="1"/>
  <rect x="1" y="12" width="14" height="1"/>
  </svg>
);

Ticket.displayName = "Ticket";
