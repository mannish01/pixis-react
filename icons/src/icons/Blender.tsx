import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Blender = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="16" y="3" width="2" height="1"/>
  <rect x="15" y="4" width="5" height="1"/>
  <rect x="16" y="5" width="5" height="1"/>
  <rect x="17" y="6" width="5" height="1"/>
  <rect x="18" y="7" width="5" height="1"/>
  <rect x="19" y="8" width="6" height="1"/>
  <rect x="5" y="9" width="21" height="1"/>
  <rect x="5" y="10" width="22" height="1"/>
  <rect x="5" y="11" width="24" height="1"/>
  <rect x="12" y="12" width="6" height="1"/>
  <rect x="24" y="12" width="6" height="1"/>
  <rect x="11" y="13" width="5" height="1"/>
  <rect x="25" y="13" width="5" height="1"/>
  <rect x="9" y="14" width="6" height="1"/>
  <rect x="19" y="14" width="4" height="1"/>
  <rect x="26" y="14" width="5" height="1"/>
  <rect x="8" y="15" width="7" height="1"/>
  <rect x="18" y="15" width="6" height="1"/>
  <rect x="27" y="15" width="4" height="1"/>
  <rect x="7" y="16" width="7" height="1"/>
  <rect x="17" y="16" width="8" height="1"/>
  <rect x="27" y="16" width="5" height="1"/>
  <rect x="5" y="17" width="9" height="1"/>
  <rect x="17" y="17" width="8" height="1"/>
  <rect x="28" y="17" width="4" height="1"/>
  <rect x="4" y="18" width="10" height="1"/>
  <rect x="17" y="18" width="8" height="1"/>
  <rect x="28" y="18" width="4" height="1"/>
  <rect x="3" y="19" width="6" height="1"/>
  <rect x="10" y="19" width="4" height="1"/>
  <rect x="17" y="19" width="8" height="1"/>
  <rect x="27" y="19" width="5" height="1"/>
  <rect x="1" y="20" width="7" height="1"/>
  <rect x="10" y="20" width="5" height="1"/>
  <rect x="18" y="20" width="6" height="1"/>
  <rect x="27" y="20" width="5" height="1"/>
  <rect x="0" y="21" width="6" height="1"/>
  <rect x="10" y="21" width="5" height="1"/>
  <rect x="20" y="21" width="2" height="1"/>
  <rect x="26" y="21" width="6" height="1"/>
  <rect x="0" y="22" width="5" height="1"/>
  <rect x="10" y="22" width="6" height="1"/>
  <rect x="25" y="22" width="6" height="1"/>
  <rect x="0" y="23" width="4" height="1"/>
  <rect x="11" y="23" width="7" height="1"/>
  <rect x="24" y="23" width="7" height="1"/>
  <rect x="12" y="24" width="18" height="1"/>
  <rect x="12" y="25" width="17" height="1"/>
  <rect x="14" y="26" width="14" height="1"/>
  <rect x="15" y="27" width="12" height="1"/>
  <rect x="17" y="28" width="7" height="1"/>
  </svg>
);

Blender.displayName = "Blender";
