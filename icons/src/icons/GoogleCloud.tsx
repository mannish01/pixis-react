import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const GoogleCloud = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="13" y="3" width="6" height="1"/>
  <rect x="10" y="4" width="12" height="1"/>
  <rect x="9" y="5" width="14" height="1"/>
  <rect x="8" y="6" width="16" height="1"/>
  <rect x="7" y="7" width="18" height="1"/>
  <rect x="6" y="8" width="20" height="1"/>
  <rect x="5" y="9" width="8" height="1"/>
  <rect x="19" y="9" width="8" height="1"/>
  <rect x="5" y="10" width="6" height="1"/>
  <rect x="21" y="10" width="6" height="1"/>
  <rect x="4" y="11" width="8" height="1"/>
  <rect x="22" y="11" width="6" height="1"/>
  <rect x="4" y="12" width="10" height="1"/>
  <rect x="22" y="12" width="6" height="1"/>
  <rect x="3" y="13" width="12" height="1"/>
  <rect x="23" y="13" width="6" height="1"/>
  <rect x="2" y="14" width="14" height="1"/>
  <rect x="23" y="14" width="7" height="1"/>
  <rect x="1" y="15" width="14" height="1"/>
  <rect x="23" y="15" width="8" height="1"/>
  <rect x="1" y="16" width="7" height="1"/>
  <rect x="10" y="16" width="4" height="1"/>
  <rect x="24" y="16" width="7" height="1"/>
  <rect x="0" y="17" width="6" height="1"/>
  <rect x="12" y="17" width="1" height="1"/>
  <rect x="26" y="17" width="6" height="1"/>
  <rect x="0" y="18" width="6" height="1"/>
  <rect x="26" y="18" width="6" height="1"/>
  <rect x="0" y="19" width="6" height="1"/>
  <rect x="26" y="19" width="6" height="1"/>
  <rect x="0" y="20" width="6" height="1"/>
  <rect x="26" y="20" width="6" height="1"/>
  <rect x="0" y="21" width="6" height="1"/>
  <rect x="26" y="21" width="6" height="1"/>
  <rect x="0" y="22" width="7" height="1"/>
  <rect x="25" y="22" width="7" height="1"/>
  <rect x="1" y="23" width="30" height="1"/>
  <rect x="1" y="24" width="30" height="1"/>
  <rect x="2" y="25" width="28" height="1"/>
  <rect x="3" y="26" width="26" height="1"/>
  <rect x="4" y="27" width="24" height="1"/>
  <rect x="7" y="28" width="18" height="1"/>
  </svg>
);

GoogleCloud.displayName = "GoogleCloud";
