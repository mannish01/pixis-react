import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const TailwindColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="12" y="6" width="8" height="1" fill="#2298BD"/>
  <rect x="10" y="7" width="12" height="1" fill="#2298BD"/>
  <rect x="9" y="8" width="14" height="1" fill="#2298BD"/>
  <rect x="9" y="9" width="15" height="1" fill="#2298BD"/>
  <rect x="31" y="9" width="1" height="1" fill="#2298BD"/>
  <rect x="8" y="10" width="17" height="1" fill="#2298BD"/>
  <rect x="30" y="10" width="2" height="1" fill="#2298BD"/>
  <rect x="8" y="11" width="2" height="1" fill="#2298BD"/>
  <rect x="14" y="11" width="1" height="1" fill="#2198BC"/>
  <rect x="15" y="11" width="12" height="1" fill="#2298BD"/>
  <rect x="28" y="11" width="1" height="1" fill="#2198BD"/>
  <rect x="29" y="11" width="3" height="1" fill="#2298BD"/>
  <rect x="8" y="12" width="1" height="1" fill="#2298BD"/>
  <rect x="16" y="12" width="16" height="1" fill="#2298BD"/>
  <rect x="17" y="13" width="14" height="1" fill="#2298BD"/>
  <rect x="18" y="14" width="12" height="1" fill="#2298BD"/>
  <rect x="19" y="15" width="10" height="1" fill="#2298BD"/>
  <rect x="3" y="16" width="10" height="1" fill="#2298BD"/>
  <rect x="2" y="17" width="12" height="1" fill="#2298BD"/>
  <rect x="1" y="18" width="14" height="1" fill="#2298BD"/>
  <rect x="0" y="19" width="16" height="1" fill="#2298BD"/>
  <rect x="23" y="19" width="1" height="1" fill="#2298BD"/>
  <rect x="0" y="20" width="4" height="1" fill="#2298BD"/>
  <rect x="5" y="20" width="13" height="1" fill="#2298BD"/>
  <rect x="22" y="20" width="2" height="1" fill="#2298BD"/>
  <rect x="0" y="21" width="2" height="1" fill="#2298BD"/>
  <rect x="7" y="21" width="17" height="1" fill="#2298BD"/>
  <rect x="0" y="22" width="1" height="1" fill="#2298BD"/>
  <rect x="8" y="22" width="15" height="1" fill="#2298BD"/>
  <rect x="9" y="23" width="14" height="1" fill="#2298BD"/>
  <rect x="10" y="24" width="12" height="1" fill="#2298BD"/>
  <rect x="12" y="25" width="8" height="1" fill="#2298BD"/>
  </svg>
);

TailwindColor.displayName = "TailwindColor";
