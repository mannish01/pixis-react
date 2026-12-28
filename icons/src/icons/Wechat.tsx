import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Wechat = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="8" y="3" width="8" height="1"/>
  <rect x="5" y="4" width="13" height="1"/>
  <rect x="4" y="5" width="15" height="1"/>
  <rect x="3" y="6" width="18" height="1"/>
  <rect x="2" y="7" width="19" height="1"/>
  <rect x="1" y="8" width="6" height="1"/>
  <rect x="9" y="8" width="5" height="1"/>
  <rect x="17" y="8" width="5" height="1"/>
  <rect x="1" y="9" width="5" height="1"/>
  <rect x="9" y="9" width="5" height="1"/>
  <rect x="17" y="9" width="6" height="1"/>
  <rect x="0" y="10" width="7" height="1"/>
  <rect x="9" y="10" width="5" height="1"/>
  <rect x="17" y="10" width="6" height="1"/>
  <rect x="0" y="11" width="23" height="1"/>
  <rect x="0" y="12" width="26" height="1"/>
  <rect x="0" y="13" width="28" height="1"/>
  <rect x="0" y="14" width="29" height="1"/>
  <rect x="0" y="15" width="30" height="1"/>
  <rect x="1" y="16" width="12" height="1"/>
  <rect x="14" y="16" width="4" height="1"/>
  <rect x="20" y="16" width="5" height="1"/>
  <rect x="26" y="16" width="5" height="1"/>
  <rect x="2" y="17" width="16" height="1"/>
  <rect x="20" y="17" width="4" height="1"/>
  <rect x="27" y="17" width="5" height="1"/>
  <rect x="2" y="18" width="16" height="1"/>
  <rect x="20" y="18" width="5" height="1"/>
  <rect x="26" y="18" width="6" height="1"/>
  <rect x="3" y="19" width="29" height="1"/>
  <rect x="4" y="20" width="28" height="1"/>
  <rect x="4" y="21" width="28" height="1"/>
  <rect x="4" y="22" width="2" height="1"/>
  <rect x="13" y="22" width="19" height="1"/>
  <rect x="14" y="23" width="17" height="1"/>
  <rect x="14" y="24" width="16" height="1"/>
  <rect x="15" y="25" width="14" height="1"/>
  <rect x="17" y="26" width="11" height="1"/>
  <rect x="19" y="27" width="10" height="1"/>
  <rect x="28" y="28" width="1" height="1"/>
  </svg>
);

Wechat.displayName = "Wechat";
