import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const LernaColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="5" y="1" width="3" height="1" fill="#000000"/>
  <rect x="6" y="2" width="4" height="1" fill="#000000"/>
  <rect x="7" y="3" width="4" height="1" fill="#000000"/>
  <rect x="18" y="3" width="2" height="1" fill="#000000"/>
  <rect x="22" y="3" width="3" height="1" fill="#000000"/>
  <rect x="7" y="4" width="6" height="1" fill="#000000"/>
  <rect x="16" y="4" width="10" height="1" fill="#000000"/>
  <rect x="4" y="5" width="10" height="1" fill="#000000"/>
  <rect x="15" y="5" width="10" height="1" fill="#000000"/>
  <rect x="28" y="5" width="1" height="1" fill="#000000"/>
  <rect x="2" y="6" width="29" height="1" fill="#000000"/>
  <rect x="0" y="7" width="16" height="1" fill="#000000"/>
  <rect x="17" y="7" width="13" height="1" fill="#000000"/>
  <rect x="0" y="8" width="2" height="1" fill="#000000"/>
  <rect x="3" y="8" width="13" height="1" fill="#000000"/>
  <rect x="17" y="8" width="13" height="1" fill="#000000"/>
  <rect x="6" y="9" width="26" height="1" fill="#000000"/>
  <rect x="1" y="10" width="1" height="1" fill="#000000"/>
  <rect x="6" y="10" width="1" height="1" fill="#000000"/>
  <rect x="8" y="10" width="24" height="1" fill="#000000"/>
  <rect x="0" y="11" width="2" height="1" fill="#000000"/>
  <rect x="9" y="11" width="23" height="1" fill="#000000"/>
  <rect x="0" y="12" width="3" height="1" fill="#000000"/>
  <rect x="8" y="12" width="20" height="1" fill="#000000"/>
  <rect x="29" y="12" width="2" height="1" fill="#000000"/>
  <rect x="1" y="13" width="3" height="1" fill="#000000"/>
  <rect x="10" y="13" width="22" height="1" fill="#000000"/>
  <rect x="1" y="14" width="5" height="1" fill="#000000"/>
  <rect x="8" y="14" width="24" height="1" fill="#000000"/>
  <rect x="3" y="15" width="22" height="1" fill="#000000"/>
  <rect x="27" y="15" width="4" height="1" fill="#000000"/>
  <rect x="2" y="16" width="23" height="1" fill="#000000"/>
  <rect x="1" y="17" width="24" height="1" fill="#000000"/>
  <rect x="1" y="18" width="17" height="1" fill="#000000"/>
  <rect x="19" y="18" width="6" height="1" fill="#000000"/>
  <rect x="1" y="19" width="2" height="1" fill="#000000"/>
  <rect x="4" y="19" width="5" height="1" fill="#000000"/>
  <rect x="10" y="19" width="1" height="1" fill="#000000"/>
  <rect x="12" y="19" width="4" height="1" fill="#000000"/>
  <rect x="20" y="19" width="6" height="1" fill="#000000"/>
  <rect x="1" y="20" width="8" height="1" fill="#000000"/>
  <rect x="13" y="20" width="6" height="1" fill="#000000"/>
  <rect x="20" y="20" width="8" height="1" fill="#000000"/>
  <rect x="1" y="21" width="8" height="1" fill="#000000"/>
  <rect x="13" y="21" width="6" height="1" fill="#000000"/>
  <rect x="20" y="21" width="9" height="1" fill="#000000"/>
  <rect x="4" y="22" width="1" height="1" fill="#000000"/>
  <rect x="6" y="22" width="3" height="1" fill="#000000"/>
  <rect x="16" y="22" width="2" height="1" fill="#000000"/>
  <rect x="20" y="22" width="8" height="1" fill="#000000"/>
  <rect x="22" y="23" width="4" height="1" fill="#000000"/>
  <rect x="24" y="24" width="1" height="1" fill="#000000"/>
  <rect x="8" y="25" width="1" height="1" fill="#000000"/>
  <rect x="8" y="26" width="3" height="1" fill="#000000"/>
  <rect x="9" y="27" width="1" height="1" fill="#000000"/>
  <rect x="13" y="27" width="11" height="1" fill="#000000"/>
  <rect x="9" y="28" width="1" height="1" fill="#000000"/>
  <rect x="12" y="28" width="12" height="1" fill="#000000"/>
  <rect x="9" y="29" width="1" height="1" fill="#000000"/>
  <rect x="11" y="29" width="6" height="1" fill="#000000"/>
  <rect x="18" y="29" width="7" height="1" fill="#000000"/>
  <rect x="8" y="30" width="9" height="1" fill="#000000"/>
  <rect x="18" y="30" width="7" height="1" fill="#000000"/>
  </svg>
);

LernaColor.displayName = "LernaColor";
