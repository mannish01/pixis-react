import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const BootstrapColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="4" y="3" width="24" height="1" fill="#7E13F8"/>
  <rect x="3" y="4" width="26" height="1" fill="#7E13F8"/>
  <rect x="3" y="5" width="26" height="1" fill="#7E13F8"/>
  <rect x="3" y="6" width="26" height="1" fill="#7E13F8"/>
  <rect x="3" y="7" width="26" height="1" fill="#7E13F8"/>
  <rect x="3" y="8" width="26" height="1" fill="#7E13F8"/>
  <rect x="3" y="9" width="26" height="1" fill="#7E13F8"/>
  <rect x="3" y="10" width="9" height="1" fill="#7E13F8"/>
  <rect x="13" y="10" width="4" height="1" fill="#7E13F8"/>
  <rect x="17" y="10" width="1" height="1" fill="#7F14F8"/>
  <rect x="19" y="10" width="10" height="1" fill="#7E13F8"/>
  <rect x="3" y="11" width="9" height="1" fill="#7E13F8"/>
  <rect x="13" y="11" width="6" height="1" fill="#7E13F8"/>
  <rect x="20" y="11" width="9" height="1" fill="#7E13F8"/>
  <rect x="2" y="12" width="10" height="1" fill="#7E13F8"/>
  <rect x="13" y="12" width="6" height="1" fill="#7E13F8"/>
  <rect x="20" y="12" width="10" height="1" fill="#7E13F8"/>
  <rect x="2" y="13" width="10" height="1" fill="#7E13F8"/>
  <rect x="13" y="13" width="6" height="1" fill="#7E13F8"/>
  <rect x="20" y="13" width="10" height="1" fill="#7E13F8"/>
  <rect x="0" y="14" width="12" height="1" fill="#7E13F8"/>
  <rect x="13" y="14" width="19" height="1" fill="#7E13F8"/>
  <rect x="0" y="15" width="12" height="1" fill="#7E13F8"/>
  <rect x="18" y="15" width="14" height="1" fill="#7E13F8"/>
  <rect x="0" y="16" width="12" height="1" fill="#7E13F8"/>
  <rect x="13" y="16" width="6" height="1" fill="#7E13F8"/>
  <rect x="19" y="16" width="1" height="1" fill="#7E12F8"/>
  <rect x="20" y="16" width="12" height="1" fill="#7E13F8"/>
  <rect x="0" y="17" width="12" height="1" fill="#7E13F8"/>
  <rect x="13" y="17" width="7" height="1" fill="#7E13F8"/>
  <rect x="21" y="17" width="11" height="1" fill="#7E13F8"/>
  <rect x="2" y="18" width="10" height="1" fill="#7E13F8"/>
  <rect x="13" y="18" width="7" height="1" fill="#7E13F8"/>
  <rect x="21" y="18" width="9" height="1" fill="#7E13F8"/>
  <rect x="2" y="19" width="10" height="1" fill="#7E13F8"/>
  <rect x="13" y="19" width="7" height="1" fill="#7E13F8"/>
  <rect x="21" y="19" width="9" height="1" fill="#7E13F8"/>
  <rect x="3" y="20" width="9" height="1" fill="#7E13F8"/>
  <rect x="13" y="20" width="7" height="1" fill="#7E13F8"/>
  <rect x="21" y="20" width="8" height="1" fill="#7E13F8"/>
  <rect x="3" y="21" width="9" height="1" fill="#7E13F8"/>
  <rect x="13" y="21" width="4" height="1" fill="#7E13F8"/>
  <rect x="17" y="21" width="1" height="1" fill="#7D13F8"/>
  <rect x="20" y="21" width="9" height="1" fill="#7E13F8"/>
  <rect x="3" y="22" width="26" height="1" fill="#7E13F8"/>
  <rect x="3" y="23" width="26" height="1" fill="#7E13F8"/>
  <rect x="3" y="24" width="26" height="1" fill="#7E13F8"/>
  <rect x="3" y="25" width="26" height="1" fill="#7E13F8"/>
  <rect x="3" y="26" width="26" height="1" fill="#7E13F8"/>
  <rect x="3" y="27" width="26" height="1" fill="#7E13F8"/>
  <rect x="4" y="28" width="24" height="1" fill="#7E13F8"/>
  </svg>
);

BootstrapColor.displayName = "BootstrapColor";
