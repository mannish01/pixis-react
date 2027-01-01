import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const NxColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="6" width="6" height="1" fill="#012F55"/>
  <rect x="11" y="6" width="6" height="1" fill="#012F55"/>
  <rect x="0" y="7" width="7" height="1" fill="#012F55"/>
  <rect x="11" y="7" width="6" height="1" fill="#012F55"/>
  <rect x="0" y="8" width="7" height="1" fill="#012F55"/>
  <rect x="11" y="8" width="6" height="1" fill="#012F55"/>
  <rect x="0" y="9" width="8" height="1" fill="#012F55"/>
  <rect x="11" y="9" width="6" height="1" fill="#012F55"/>
  <rect x="0" y="10" width="8" height="1" fill="#012F55"/>
  <rect x="11" y="10" width="6" height="1" fill="#012F55"/>
  <rect x="0" y="11" width="9" height="1" fill="#012F55"/>
  <rect x="11" y="11" width="6" height="1" fill="#012F55"/>
  <rect x="22" y="11" width="5" height="1" fill="#012F55"/>
  <rect x="0" y="12" width="10" height="1" fill="#012F55"/>
  <rect x="11" y="12" width="7" height="1" fill="#012F55"/>
  <rect x="20" y="12" width="9" height="1" fill="#012F55"/>
  <rect x="0" y="13" width="10" height="1" fill="#012F55"/>
  <rect x="11" y="13" width="19" height="1" fill="#012F55"/>
  <rect x="30" y="13" width="1" height="1" fill="#013055"/>
  <rect x="0" y="14" width="31" height="1" fill="#012F55"/>
  <rect x="0" y="15" width="24" height="1" fill="#012F55"/>
  <rect x="24" y="15" width="2" height="1" fill="#48C4E5"/>
  <rect x="26" y="15" width="6" height="1" fill="#012F55"/>
  <rect x="0" y="16" width="5" height="1" fill="#012F55"/>
  <rect x="6" y="16" width="16" height="1" fill="#012F55"/>
  <rect x="22" y="16" width="5" height="1" fill="#48C4E5"/>
  <rect x="27" y="16" width="5" height="1" fill="#012F55"/>
  <rect x="0" y="17" width="5" height="1" fill="#012F55"/>
  <rect x="6" y="17" width="16" height="1" fill="#012F55"/>
  <rect x="22" y="17" width="4" height="1" fill="#96D8E9"/>
  <rect x="26" y="17" width="2" height="1" fill="#48C4E5"/>
  <rect x="28" y="17" width="4" height="1" fill="#012F55"/>
  <rect x="0" y="18" width="5" height="1" fill="#012F55"/>
  <rect x="7" y="18" width="15" height="1" fill="#012F55"/>
  <rect x="22" y="18" width="1" height="1" fill="#96D8E9"/>
  <rect x="27" y="18" width="3" height="1" fill="#48C4E5"/>
  <rect x="30" y="18" width="2" height="1" fill="#012F55"/>
  <rect x="0" y="19" width="5" height="1" fill="#012F55"/>
  <rect x="7" y="19" width="15" height="1" fill="#012F55"/>
  <rect x="29" y="19" width="1" height="1" fill="#48C4E5"/>
  <rect x="30" y="19" width="2" height="1" fill="#012F55"/>
  <rect x="0" y="20" width="5" height="1" fill="#012F55"/>
  <rect x="8" y="20" width="15" height="1" fill="#012F55"/>
  <rect x="30" y="20" width="2" height="1" fill="#012F55"/>
  <rect x="0" y="21" width="5" height="1" fill="#012F55"/>
  <rect x="9" y="21" width="15" height="1" fill="#012F55"/>
  <rect x="30" y="21" width="2" height="1" fill="#012F55"/>
  <rect x="0" y="22" width="5" height="1" fill="#012F55"/>
  <rect x="9" y="22" width="15" height="1" fill="#012F55"/>
  <rect x="0" y="23" width="5" height="1" fill="#012F55"/>
  <rect x="10" y="23" width="15" height="1" fill="#012F55"/>
  <rect x="0" y="24" width="5" height="1" fill="#012F55"/>
  <rect x="10" y="24" width="8" height="1" fill="#012F55"/>
  <rect x="19" y="24" width="6" height="1" fill="#012F55"/>
  <rect x="0" y="25" width="5" height="1" fill="#012F55"/>
  <rect x="11" y="25" width="7" height="1" fill="#012F55"/>
  <rect x="20" y="25" width="6" height="1" fill="#012F55"/>
  </svg>
);

NxColor.displayName = "NxColor";
