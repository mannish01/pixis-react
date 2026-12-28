import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const AbletonLive = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="9" width="2" height="1"/>
  <rect x="4" y="9" width="2" height="1"/>
  <rect x="9" y="9" width="2" height="1"/>
  <rect x="13" y="9" width="2" height="1"/>
  <rect x="17" y="9" width="15" height="1"/>
  <rect x="0" y="10" width="2" height="1"/>
  <rect x="4" y="10" width="2" height="1"/>
  <rect x="9" y="10" width="2" height="1"/>
  <rect x="13" y="10" width="2" height="1"/>
  <rect x="17" y="10" width="15" height="1"/>
  <rect x="0" y="11" width="2" height="1"/>
  <rect x="4" y="11" width="2" height="1"/>
  <rect x="9" y="11" width="2" height="1"/>
  <rect x="13" y="11" width="2" height="1"/>
  <rect x="0" y="12" width="2" height="1"/>
  <rect x="4" y="12" width="2" height="1"/>
  <rect x="9" y="12" width="2" height="1"/>
  <rect x="13" y="12" width="2" height="1"/>
  <rect x="0" y="13" width="2" height="1"/>
  <rect x="4" y="13" width="2" height="1"/>
  <rect x="9" y="13" width="2" height="1"/>
  <rect x="13" y="13" width="2" height="1"/>
  <rect x="17" y="13" width="15" height="1"/>
  <rect x="0" y="14" width="2" height="1"/>
  <rect x="4" y="14" width="2" height="1"/>
  <rect x="9" y="14" width="2" height="1"/>
  <rect x="13" y="14" width="2" height="1"/>
  <rect x="17" y="14" width="15" height="1"/>
  <rect x="0" y="15" width="2" height="1"/>
  <rect x="4" y="15" width="2" height="1"/>
  <rect x="9" y="15" width="2" height="1"/>
  <rect x="13" y="15" width="2" height="1"/>
  <rect x="0" y="16" width="2" height="1"/>
  <rect x="4" y="16" width="2" height="1"/>
  <rect x="9" y="16" width="2" height="1"/>
  <rect x="13" y="16" width="2" height="1"/>
  <rect x="0" y="17" width="2" height="1"/>
  <rect x="4" y="17" width="2" height="1"/>
  <rect x="9" y="17" width="2" height="1"/>
  <rect x="13" y="17" width="2" height="1"/>
  <rect x="17" y="17" width="15" height="1"/>
  <rect x="0" y="18" width="2" height="1"/>
  <rect x="4" y="18" width="2" height="1"/>
  <rect x="9" y="18" width="2" height="1"/>
  <rect x="13" y="18" width="2" height="1"/>
  <rect x="17" y="18" width="15" height="1"/>
  <rect x="0" y="19" width="2" height="1"/>
  <rect x="4" y="19" width="2" height="1"/>
  <rect x="9" y="19" width="2" height="1"/>
  <rect x="13" y="19" width="2" height="1"/>
  <rect x="0" y="20" width="2" height="1"/>
  <rect x="4" y="20" width="2" height="1"/>
  <rect x="9" y="20" width="2" height="1"/>
  <rect x="13" y="20" width="2" height="1"/>
  <rect x="0" y="21" width="2" height="1"/>
  <rect x="4" y="21" width="2" height="1"/>
  <rect x="9" y="21" width="2" height="1"/>
  <rect x="13" y="21" width="2" height="1"/>
  <rect x="17" y="21" width="15" height="1"/>
  <rect x="0" y="22" width="2" height="1"/>
  <rect x="4" y="22" width="2" height="1"/>
  <rect x="9" y="22" width="2" height="1"/>
  <rect x="13" y="22" width="2" height="1"/>
  <rect x="17" y="22" width="15" height="1"/>
  </svg>
);

AbletonLive.displayName = "AbletonLive";
