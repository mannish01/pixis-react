import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const CloudflareWorkers = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="12" width="6" height="1"/>
  <rect x="1" y="13" width="7" height="1"/>
  <rect x="26" y="13" width="1" height="1"/>
  <rect x="1" y="14" width="2" height="1"/>
  <rect x="4" y="14" width="5" height="1"/>
  <rect x="0" y="15" width="3" height="1"/>
  <rect x="5" y="15" width="4" height="1"/>
  <rect x="0" y="16" width="3" height="1"/>
  <rect x="5" y="16" width="4" height="1"/>
  <rect x="13" y="16" width="3" height="1"/>
  <rect x="17" y="16" width="2" height="1"/>
  <rect x="20" y="16" width="1" height="1"/>
  <rect x="22" y="16" width="1" height="1"/>
  <rect x="25" y="16" width="2" height="1"/>
  <rect x="28" y="16" width="1" height="1"/>
  <rect x="30" y="16" width="1" height="1"/>
  <rect x="1" y="17" width="2" height="1"/>
  <rect x="4" y="17" width="5" height="1"/>
  <rect x="12" y="17" width="4" height="1"/>
  <rect x="20" y="17" width="1" height="1"/>
  <rect x="22" y="17" width="2" height="1"/>
  <rect x="25" y="17" width="2" height="1"/>
  <rect x="28" y="17" width="1" height="1"/>
  <rect x="30" y="17" width="1" height="1"/>
  <rect x="1" y="18" width="7" height="1"/>
  <rect x="12" y="18" width="1" height="1"/>
  <rect x="15" y="18" width="1" height="1"/>
  <rect x="17" y="18" width="2" height="1"/>
  <rect x="20" y="18" width="1" height="1"/>
  <rect x="22" y="18" width="1" height="1"/>
  <rect x="25" y="18" width="2" height="1"/>
  <rect x="28" y="18" width="1" height="1"/>
  <rect x="30" y="18" width="2" height="1"/>
  <rect x="2" y="19" width="6" height="1"/>
  </svg>
);

CloudflareWorkers.displayName = "CloudflareWorkers";
