import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Go = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="13" y="10" width="5" height="1"/>
  <rect x="24" y="10" width="5" height="1"/>
  <rect x="11" y="11" width="8" height="1"/>
  <rect x="22" y="11" width="8" height="1"/>
  <rect x="10" y="12" width="10" height="1"/>
  <rect x="21" y="12" width="10" height="1"/>
  <rect x="3" y="13" width="5" height="1"/>
  <rect x="9" y="13" width="4" height="1"/>
  <rect x="16" y="13" width="3" height="1"/>
  <rect x="20" y="13" width="5" height="1"/>
  <rect x="28" y="13" width="4" height="1"/>
  <rect x="9" y="14" width="3" height="1"/>
  <rect x="20" y="14" width="3" height="1"/>
  <rect x="29" y="14" width="3" height="1"/>
  <rect x="9" y="15" width="3" height="1"/>
  <rect x="14" y="15" width="9" height="1"/>
  <rect x="29" y="15" width="3" height="1"/>
  <rect x="4" y="16" width="3" height="1"/>
  <rect x="9" y="16" width="3" height="1"/>
  <rect x="14" y="16" width="9" height="1"/>
  <rect x="29" y="16" width="3" height="1"/>
  <rect x="9" y="17" width="3" height="1"/>
  <rect x="16" y="17" width="7" height="1"/>
  <rect x="28" y="17" width="4" height="1"/>
  <rect x="9" y="18" width="4" height="1"/>
  <rect x="16" y="18" width="8" height="1"/>
  <rect x="27" y="18" width="4" height="1"/>
  <rect x="9" y="19" width="10" height="1"/>
  <rect x="20" y="19" width="10" height="1"/>
  <rect x="10" y="20" width="8" height="1"/>
  <rect x="21" y="20" width="8" height="1"/>
  <rect x="12" y="21" width="4" height="1"/>
  <rect x="23" y="21" width="5" height="1"/>
  </svg>
);

Go.displayName = "Go";
