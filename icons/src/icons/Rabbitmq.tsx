import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Rabbitmq = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    width={size}
    height={size}
    fill="currentColor"
    color={color}
    shapeRendering="crispEdges"
    {...props}
  >
    <rect x="0" y="13" width="1" height="1"/>
  <rect x="2" y="13" width="1" height="1"/>
  <rect x="0" y="14" width="1" height="1"/>
  <rect x="2" y="14" width="1" height="1"/>
  <rect x="23" y="14" width="1" height="1"/>
  <rect x="0" y="15" width="5" height="1"/>
  <rect x="6" y="15" width="1" height="1"/>
  <rect x="11" y="15" width="1" height="1"/>
  <rect x="14" y="15" width="1" height="1"/>
  <rect x="16" y="15" width="1" height="1"/>
  <rect x="31" y="15" width="1" height="1"/>
  <rect x="0" y="16" width="5" height="1"/>
  <rect x="6" y="16" width="1" height="1"/>
  <rect x="11" y="16" width="1" height="1"/>
  <rect x="0" y="17" width="5" height="1"/>
  <rect x="25" y="17" width="1" height="1"/>
  <rect x="28" y="17" width="1" height="1"/>
  <rect x="0" y="18" width="5" height="1"/>
  <rect x="30" y="18" width="1" height="1"/>
  </svg>
);

Rabbitmq.displayName = "Rabbitmq";
