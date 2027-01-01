import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Stackshare = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="1" y="2" width="30" height="1"/>
  <rect x="0" y="3" width="32" height="1"/>
  <rect x="0" y="4" width="32" height="1"/>
  <rect x="0" y="5" width="32" height="1"/>
  <rect x="0" y="6" width="32" height="1"/>
  <rect x="0" y="7" width="23" height="1"/>
  <rect x="26" y="7" width="6" height="1"/>
  <rect x="0" y="8" width="22" height="1"/>
  <rect x="27" y="8" width="5" height="1"/>
  <rect x="0" y="9" width="16" height="1"/>
  <rect x="23" y="9" width="3" height="1"/>
  <rect x="27" y="9" width="5" height="1"/>
  <rect x="0" y="10" width="16" height="1"/>
  <rect x="23" y="10" width="3" height="1"/>
  <rect x="27" y="10" width="5" height="1"/>
  <rect x="0" y="11" width="15" height="1"/>
  <rect x="18" y="11" width="4" height="1"/>
  <rect x="24" y="11" width="1" height="1"/>
  <rect x="27" y="11" width="5" height="1"/>
  <rect x="0" y="12" width="15" height="1"/>
  <rect x="18" y="12" width="5" height="1"/>
  <rect x="26" y="12" width="6" height="1"/>
  <rect x="0" y="13" width="6" height="1"/>
  <rect x="9" y="13" width="6" height="1"/>
  <rect x="17" y="13" width="15" height="1"/>
  <rect x="0" y="14" width="5" height="1"/>
  <rect x="10" y="14" width="4" height="1"/>
  <rect x="17" y="14" width="15" height="1"/>
  <rect x="0" y="15" width="5" height="1"/>
  <rect x="6" y="15" width="3" height="1"/>
  <rect x="17" y="15" width="15" height="1"/>
  <rect x="0" y="16" width="5" height="1"/>
  <rect x="6" y="16" width="3" height="1"/>
  <rect x="17" y="16" width="15" height="1"/>
  <rect x="0" y="17" width="5" height="1"/>
  <rect x="10" y="17" width="4" height="1"/>
  <rect x="17" y="17" width="15" height="1"/>
  <rect x="0" y="18" width="6" height="1"/>
  <rect x="9" y="18" width="6" height="1"/>
  <rect x="17" y="18" width="15" height="1"/>
  <rect x="0" y="19" width="15" height="1"/>
  <rect x="18" y="19" width="5" height="1"/>
  <rect x="26" y="19" width="6" height="1"/>
  <rect x="0" y="20" width="15" height="1"/>
  <rect x="18" y="20" width="4" height="1"/>
  <rect x="24" y="20" width="1" height="1"/>
  <rect x="27" y="20" width="5" height="1"/>
  <rect x="0" y="21" width="16" height="1"/>
  <rect x="23" y="21" width="3" height="1"/>
  <rect x="27" y="21" width="5" height="1"/>
  <rect x="0" y="22" width="16" height="1"/>
  <rect x="23" y="22" width="3" height="1"/>
  <rect x="27" y="22" width="5" height="1"/>
  <rect x="0" y="23" width="22" height="1"/>
  <rect x="27" y="23" width="5" height="1"/>
  <rect x="0" y="24" width="23" height="1"/>
  <rect x="26" y="24" width="6" height="1"/>
  <rect x="0" y="25" width="32" height="1"/>
  <rect x="0" y="26" width="32" height="1"/>
  <rect x="0" y="27" width="32" height="1"/>
  <rect x="0" y="28" width="32" height="1"/>
  <rect x="1" y="29" width="30" height="1"/>
  </svg>
);

Stackshare.displayName = "Stackshare";
