import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Figma = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="9" y="0" width="15" height="1"/>
  <rect x="7" y="1" width="18" height="1"/>
  <rect x="6" y="2" width="3" height="1"/>
  <rect x="15" y="2" width="2" height="1"/>
  <rect x="23" y="2" width="3" height="1"/>
  <rect x="5" y="3" width="3" height="1"/>
  <rect x="15" y="3" width="2" height="1"/>
  <rect x="24" y="3" width="3" height="1"/>
  <rect x="5" y="4" width="2" height="1"/>
  <rect x="15" y="4" width="2" height="1"/>
  <rect x="25" y="4" width="2" height="1"/>
  <rect x="5" y="5" width="2" height="1"/>
  <rect x="15" y="5" width="2" height="1"/>
  <rect x="25" y="5" width="2" height="1"/>
  <rect x="5" y="6" width="2" height="1"/>
  <rect x="15" y="6" width="2" height="1"/>
  <rect x="25" y="6" width="2" height="1"/>
  <rect x="5" y="7" width="2" height="1"/>
  <rect x="15" y="7" width="2" height="1"/>
  <rect x="25" y="7" width="2" height="1"/>
  <rect x="5" y="8" width="3" height="1"/>
  <rect x="15" y="8" width="2" height="1"/>
  <rect x="24" y="8" width="3" height="1"/>
  <rect x="6" y="9" width="3" height="1"/>
  <rect x="15" y="9" width="2" height="1"/>
  <rect x="23" y="9" width="3" height="1"/>
  <rect x="7" y="10" width="18" height="1"/>
  <rect x="7" y="11" width="18" height="1"/>
  <rect x="6" y="12" width="3" height="1"/>
  <rect x="15" y="12" width="4" height="1"/>
  <rect x="23" y="12" width="3" height="1"/>
  <rect x="5" y="13" width="3" height="1"/>
  <rect x="15" y="13" width="3" height="1"/>
  <rect x="24" y="13" width="3" height="1"/>
  <rect x="5" y="14" width="2" height="1"/>
  <rect x="15" y="14" width="2" height="1"/>
  <rect x="25" y="14" width="2" height="1"/>
  <rect x="5" y="15" width="2" height="1"/>
  <rect x="15" y="15" width="2" height="1"/>
  <rect x="25" y="15" width="2" height="1"/>
  <rect x="5" y="16" width="2" height="1"/>
  <rect x="15" y="16" width="2" height="1"/>
  <rect x="25" y="16" width="2" height="1"/>
  <rect x="5" y="17" width="2" height="1"/>
  <rect x="15" y="17" width="2" height="1"/>
  <rect x="25" y="17" width="2" height="1"/>
  <rect x="5" y="18" width="3" height="1"/>
  <rect x="15" y="18" width="3" height="1"/>
  <rect x="24" y="18" width="3" height="1"/>
  <rect x="6" y="19" width="3" height="1"/>
  <rect x="15" y="19" width="4" height="1"/>
  <rect x="23" y="19" width="3" height="1"/>
  <rect x="7" y="20" width="18" height="1"/>
  <rect x="7" y="21" width="10" height="1"/>
  <rect x="19" y="21" width="4" height="1"/>
  <rect x="6" y="22" width="3" height="1"/>
  <rect x="15" y="22" width="2" height="1"/>
  <rect x="5" y="23" width="3" height="1"/>
  <rect x="15" y="23" width="2" height="1"/>
  <rect x="5" y="24" width="2" height="1"/>
  <rect x="15" y="24" width="2" height="1"/>
  <rect x="5" y="25" width="2" height="1"/>
  <rect x="15" y="25" width="2" height="1"/>
  <rect x="5" y="26" width="2" height="1"/>
  <rect x="15" y="26" width="2" height="1"/>
  <rect x="5" y="27" width="2" height="1"/>
  <rect x="15" y="27" width="2" height="1"/>
  <rect x="5" y="28" width="3" height="1"/>
  <rect x="14" y="28" width="2" height="1"/>
  <rect x="6" y="29" width="3" height="1"/>
  <rect x="13" y="29" width="3" height="1"/>
  <rect x="7" y="30" width="8" height="1"/>
  <rect x="9" y="31" width="4" height="1"/>
  </svg>
);

Figma.displayName = "Figma";
