import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const WindsurfColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="6" width="1" height="1" fill="#000000"/>
  <rect x="13" y="6" width="4" height="1" fill="#000000"/>
  <rect x="30" y="6" width="2" height="1" fill="#000000"/>
  <rect x="0" y="7" width="2" height="1" fill="#000000"/>
  <rect x="12" y="7" width="6" height="1" fill="#000000"/>
  <rect x="29" y="7" width="3" height="1" fill="#000000"/>
  <rect x="0" y="8" width="3" height="1" fill="#000000"/>
  <rect x="12" y="8" width="7" height="1" fill="#000000"/>
  <rect x="28" y="8" width="4" height="1" fill="#000000"/>
  <rect x="0" y="9" width="3" height="1" fill="#000000"/>
  <rect x="12" y="9" width="7" height="1" fill="#000000"/>
  <rect x="28" y="9" width="4" height="1" fill="#000000"/>
  <rect x="0" y="10" width="4" height="1" fill="#000000"/>
  <rect x="12" y="10" width="8" height="1" fill="#000000"/>
  <rect x="28" y="10" width="4" height="1" fill="#000000"/>
  <rect x="0" y="11" width="5" height="1" fill="#000000"/>
  <rect x="12" y="11" width="9" height="1" fill="#000000"/>
  <rect x="28" y="11" width="4" height="1" fill="#000000"/>
  <rect x="0" y="12" width="5" height="1" fill="#000000"/>
  <rect x="12" y="12" width="10" height="1" fill="#000000"/>
  <rect x="28" y="12" width="4" height="1" fill="#000000"/>
  <rect x="0" y="13" width="6" height="1" fill="#000000"/>
  <rect x="12" y="13" width="10" height="1" fill="#000000"/>
  <rect x="28" y="13" width="4" height="1" fill="#000000"/>
  <rect x="0" y="14" width="7" height="1" fill="#000000"/>
  <rect x="12" y="14" width="2" height="1" fill="#000000"/>
  <rect x="16" y="14" width="7" height="1" fill="#000000"/>
  <rect x="28" y="14" width="2" height="1" fill="#000000"/>
  <rect x="1" y="15" width="6" height="1" fill="#000000"/>
  <rect x="12" y="15" width="2" height="1" fill="#000000"/>
  <rect x="17" y="15" width="7" height="1" fill="#000000"/>
  <rect x="28" y="15" width="2" height="1" fill="#000000"/>
  <rect x="2" y="16" width="6" height="1" fill="#000000"/>
  <rect x="12" y="16" width="1" height="1" fill="#000000"/>
  <rect x="18" y="16" width="6" height="1" fill="#000000"/>
  <rect x="28" y="16" width="2" height="1" fill="#000000"/>
  <rect x="2" y="17" width="7" height="1" fill="#000000"/>
  <rect x="11" y="17" width="2" height="1" fill="#000000"/>
  <rect x="18" y="17" width="7" height="1" fill="#000000"/>
  <rect x="27" y="17" width="3" height="1" fill="#000000"/>
  <rect x="3" y="18" width="10" height="1" fill="#000000"/>
  <rect x="19" y="18" width="11" height="1" fill="#000000"/>
  <rect x="4" y="19" width="9" height="1" fill="#000000"/>
  <rect x="20" y="19" width="10" height="1" fill="#000000"/>
  <rect x="4" y="20" width="9" height="1" fill="#000000"/>
  <rect x="21" y="20" width="9" height="1" fill="#000000"/>
  <rect x="5" y="21" width="8" height="1" fill="#000000"/>
  <rect x="21" y="21" width="9" height="1" fill="#000000"/>
  <rect x="6" y="22" width="7" height="1" fill="#000000"/>
  <rect x="22" y="22" width="8" height="1" fill="#000000"/>
  <rect x="6" y="23" width="7" height="1" fill="#000000"/>
  <rect x="23" y="23" width="7" height="1" fill="#000000"/>
  <rect x="7" y="24" width="6" height="1" fill="#000000"/>
  <rect x="23" y="24" width="6" height="1" fill="#000000"/>
  <rect x="8" y="25" width="4" height="1" fill="#000000"/>
  <rect x="24" y="25" width="4" height="1" fill="#000000"/>
  </svg>
);

WindsurfColor.displayName = "WindsurfColor";
