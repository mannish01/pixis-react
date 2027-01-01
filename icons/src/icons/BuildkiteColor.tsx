import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const BuildkiteColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="13" width="2" height="1" fill="#30F2A2"/>
  <rect x="4" y="13" width="2" height="1" fill="#14CC80"/>
  <rect x="6" y="13" width="1" height="1" fill="#30F2A2"/>
  <rect x="10" y="13" width="3" height="1" fill="#000000"/>
  <rect x="16" y="13" width="3" height="1" fill="#000000"/>
  <rect x="21" y="13" width="3" height="1" fill="#000000"/>
  <rect x="25" y="13" width="4" height="1" fill="#000000"/>
  <rect x="0" y="14" width="3" height="1" fill="#30F2A2"/>
  <rect x="3" y="14" width="3" height="1" fill="#14CC80"/>
  <rect x="6" y="14" width="2" height="1" fill="#30F2A2"/>
  <rect x="8" y="14" width="1" height="1" fill="#14CC80"/>
  <rect x="10" y="14" width="22" height="1" fill="#000000"/>
  <rect x="0" y="15" width="3" height="1" fill="#30F2A2"/>
  <rect x="3" y="15" width="3" height="1" fill="#14CC80"/>
  <rect x="6" y="15" width="1" height="1" fill="#30F2A2"/>
  <rect x="7" y="15" width="2" height="1" fill="#14CC80"/>
  <rect x="10" y="15" width="22" height="1" fill="#000000"/>
  <rect x="0" y="16" width="3" height="1" fill="#30F2A2"/>
  <rect x="3" y="16" width="6" height="1" fill="#14CC80"/>
  <rect x="10" y="16" width="22" height="1" fill="#000000"/>
  <rect x="1" y="17" width="2" height="1" fill="#30F2A2"/>
  <rect x="3" y="17" width="1" height="1" fill="#14CC80"/>
  <rect x="5" y="17" width="4" height="1" fill="#14CC80"/>
  <rect x="10" y="17" width="22" height="1" fill="#000000"/>
  <rect x="5" y="18" width="3" height="1" fill="#14CC80"/>
  </svg>
);

BuildkiteColor.displayName = "BuildkiteColor";
