import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const MediumColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="7" y="6" width="4" height="1" fill="#000000"/>
  <rect x="4" y="7" width="10" height="1" fill="#000000"/>
  <rect x="21" y="7" width="4" height="1" fill="#000000"/>
  <rect x="3" y="8" width="12" height="1" fill="#000000"/>
  <rect x="20" y="8" width="6" height="1" fill="#000000"/>
  <rect x="29" y="8" width="3" height="1" fill="#000000"/>
  <rect x="2" y="9" width="14" height="1" fill="#000000"/>
  <rect x="20" y="9" width="7" height="1" fill="#000000"/>
  <rect x="29" y="9" width="3" height="1" fill="#000000"/>
  <rect x="1" y="10" width="16" height="1" fill="#000000"/>
  <rect x="19" y="10" width="9" height="1" fill="#000000"/>
  <rect x="29" y="10" width="3" height="1" fill="#000000"/>
  <rect x="0" y="11" width="18" height="1" fill="#000000"/>
  <rect x="19" y="11" width="9" height="1" fill="#000000"/>
  <rect x="29" y="11" width="3" height="1" fill="#000000"/>
  <rect x="0" y="12" width="18" height="1" fill="#000000"/>
  <rect x="19" y="12" width="13" height="1" fill="#000000"/>
  <rect x="0" y="13" width="18" height="1" fill="#000000"/>
  <rect x="19" y="13" width="13" height="1" fill="#000000"/>
  <rect x="0" y="14" width="32" height="1" fill="#000000"/>
  <rect x="0" y="15" width="32" height="1" fill="#000000"/>
  <rect x="0" y="16" width="32" height="1" fill="#000000"/>
  <rect x="0" y="17" width="32" height="1" fill="#000000"/>
  <rect x="0" y="18" width="18" height="1" fill="#000000"/>
  <rect x="19" y="18" width="13" height="1" fill="#000000"/>
  <rect x="0" y="19" width="18" height="1" fill="#000000"/>
  <rect x="19" y="19" width="13" height="1" fill="#000000"/>
  <rect x="0" y="20" width="18" height="1" fill="#000000"/>
  <rect x="19" y="20" width="9" height="1" fill="#000000"/>
  <rect x="29" y="20" width="3" height="1" fill="#000000"/>
  <rect x="1" y="21" width="16" height="1" fill="#000000"/>
  <rect x="19" y="21" width="9" height="1" fill="#000000"/>
  <rect x="29" y="21" width="3" height="1" fill="#000000"/>
  <rect x="2" y="22" width="14" height="1" fill="#000000"/>
  <rect x="20" y="22" width="7" height="1" fill="#000000"/>
  <rect x="29" y="22" width="3" height="1" fill="#000000"/>
  <rect x="3" y="23" width="12" height="1" fill="#000000"/>
  <rect x="20" y="23" width="6" height="1" fill="#000000"/>
  <rect x="29" y="23" width="3" height="1" fill="#000000"/>
  <rect x="4" y="24" width="10" height="1" fill="#000000"/>
  <rect x="21" y="24" width="4" height="1" fill="#000000"/>
  <rect x="7" y="25" width="4" height="1" fill="#000000"/>
  </svg>
);

MediumColor.displayName = "MediumColor";
