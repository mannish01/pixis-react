import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const GoogleColab = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="5" y="7" width="8" height="1"/>
  <rect x="19" y="7" width="8" height="1"/>
  <rect x="4" y="8" width="11" height="1"/>
  <rect x="17" y="8" width="11" height="1"/>
  <rect x="3" y="9" width="12" height="1"/>
  <rect x="16" y="9" width="13" height="1"/>
  <rect x="2" y="10" width="12" height="1"/>
  <rect x="15" y="10" width="15" height="1"/>
  <rect x="1" y="11" width="7" height="1"/>
  <rect x="11" y="11" width="2" height="1"/>
  <rect x="14" y="11" width="6" height="1"/>
  <rect x="25" y="11" width="6" height="1"/>
  <rect x="1" y="12" width="5" height="1"/>
  <rect x="14" y="12" width="5" height="1"/>
  <rect x="26" y="12" width="5" height="1"/>
  <rect x="0" y="13" width="5" height="1"/>
  <rect x="14" y="13" width="4" height="1"/>
  <rect x="27" y="13" width="5" height="1"/>
  <rect x="0" y="14" width="5" height="1"/>
  <rect x="13" y="14" width="5" height="1"/>
  <rect x="27" y="14" width="5" height="1"/>
  <rect x="0" y="15" width="5" height="1"/>
  <rect x="13" y="15" width="5" height="1"/>
  <rect x="27" y="15" width="5" height="1"/>
  <rect x="0" y="16" width="5" height="1"/>
  <rect x="13" y="16" width="5" height="1"/>
  <rect x="27" y="16" width="5" height="1"/>
  <rect x="0" y="17" width="5" height="1"/>
  <rect x="13" y="17" width="5" height="1"/>
  <rect x="27" y="17" width="5" height="1"/>
  <rect x="0" y="18" width="5" height="1"/>
  <rect x="14" y="18" width="4" height="1"/>
  <rect x="27" y="18" width="5" height="1"/>
  <rect x="1" y="19" width="5" height="1"/>
  <rect x="14" y="19" width="5" height="1"/>
  <rect x="26" y="19" width="5" height="1"/>
  <rect x="1" y="20" width="7" height="1"/>
  <rect x="11" y="20" width="2" height="1"/>
  <rect x="14" y="20" width="7" height="1"/>
  <rect x="24" y="20" width="7" height="1"/>
  <rect x="2" y="21" width="12" height="1"/>
  <rect x="15" y="21" width="15" height="1"/>
  <rect x="3" y="22" width="12" height="1"/>
  <rect x="16" y="22" width="13" height="1"/>
  <rect x="4" y="23" width="11" height="1"/>
  <rect x="17" y="23" width="11" height="1"/>
  <rect x="5" y="24" width="8" height="1"/>
  <rect x="19" y="24" width="8" height="1"/>
  </svg>
);

GoogleColab.displayName = "GoogleColab";
