import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const ClickhouseColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="8" y="9" width="6" height="1" fill="#FFCC00"/>
  <rect x="15" y="9" width="2" height="1" fill="#FFCC00"/>
  <rect x="18" y="9" width="3" height="1" fill="#FFCC00"/>
  <rect x="8" y="10" width="6" height="1" fill="#FFCC00"/>
  <rect x="15" y="10" width="2" height="1" fill="#FFCC00"/>
  <rect x="18" y="10" width="3" height="1" fill="#FFCC00"/>
  <rect x="8" y="11" width="6" height="1" fill="#FFCC00"/>
  <rect x="15" y="11" width="2" height="1" fill="#FFCC00"/>
  <rect x="18" y="11" width="3" height="1" fill="#FFCC00"/>
  <rect x="8" y="12" width="6" height="1" fill="#FFCC00"/>
  <rect x="15" y="12" width="2" height="1" fill="#FFCC00"/>
  <rect x="18" y="12" width="3" height="1" fill="#FFCC00"/>
  <rect x="8" y="13" width="6" height="1" fill="#FFCC00"/>
  <rect x="15" y="13" width="2" height="1" fill="#FFCC00"/>
  <rect x="18" y="13" width="3" height="1" fill="#FFCC00"/>
  <rect x="8" y="14" width="6" height="1" fill="#FFCC00"/>
  <rect x="15" y="14" width="2" height="1" fill="#FFCC00"/>
  <rect x="18" y="14" width="6" height="1" fill="#FFCC00"/>
  <rect x="8" y="15" width="6" height="1" fill="#FFCC00"/>
  <rect x="15" y="15" width="2" height="1" fill="#FFCC00"/>
  <rect x="18" y="15" width="6" height="1" fill="#FFCC00"/>
  <rect x="8" y="16" width="6" height="1" fill="#FFCC00"/>
  <rect x="15" y="16" width="2" height="1" fill="#FFCC00"/>
  <rect x="18" y="16" width="6" height="1" fill="#FFCC00"/>
  <rect x="8" y="17" width="6" height="1" fill="#FFCC00"/>
  <rect x="15" y="17" width="2" height="1" fill="#FFCC00"/>
  <rect x="18" y="17" width="6" height="1" fill="#FFCC00"/>
  <rect x="8" y="18" width="6" height="1" fill="#FFCC00"/>
  <rect x="15" y="18" width="2" height="1" fill="#FFCC00"/>
  <rect x="18" y="18" width="3" height="1" fill="#FFCC00"/>
  <rect x="8" y="19" width="6" height="1" fill="#FFCC00"/>
  <rect x="15" y="19" width="2" height="1" fill="#FFCC00"/>
  <rect x="18" y="19" width="3" height="1" fill="#FFCC00"/>
  <rect x="8" y="20" width="6" height="1" fill="#FFCC00"/>
  <rect x="15" y="20" width="2" height="1" fill="#FFCC00"/>
  <rect x="18" y="20" width="3" height="1" fill="#FFCC00"/>
  <rect x="8" y="21" width="3" height="1" fill="#FF0000"/>
  <rect x="11" y="21" width="3" height="1" fill="#FFCC00"/>
  <rect x="15" y="21" width="2" height="1" fill="#FFCC00"/>
  <rect x="18" y="21" width="3" height="1" fill="#FFCC00"/>
  <rect x="8" y="22" width="3" height="1" fill="#FF0000"/>
  <rect x="11" y="22" width="3" height="1" fill="#FFCC00"/>
  <rect x="15" y="22" width="2" height="1" fill="#FFCC00"/>
  <rect x="18" y="22" width="3" height="1" fill="#FFCC00"/>
  </svg>
);

ClickhouseColor.displayName = "ClickhouseColor";
