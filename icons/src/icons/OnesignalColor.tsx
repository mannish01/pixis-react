import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const OnesignalColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="11" y="1" width="10" height="1" fill="#E44A49"/>
  <rect x="8" y="2" width="16" height="1" fill="#E44A49"/>
  <rect x="7" y="3" width="18" height="1" fill="#E44A49"/>
  <rect x="5" y="4" width="22" height="1" fill="#E44A49"/>
  <rect x="4" y="5" width="24" height="1" fill="#E44A49"/>
  <rect x="3" y="6" width="26" height="1" fill="#E44A49"/>
  <rect x="3" y="7" width="27" height="1" fill="#E44A49"/>
  <rect x="2" y="8" width="28" height="1" fill="#E44A49"/>
  <rect x="1" y="9" width="30" height="1" fill="#E44A49"/>
  <rect x="1" y="10" width="30" height="1" fill="#E44A49"/>
  <rect x="0" y="11" width="32" height="1" fill="#E44A49"/>
  <rect x="0" y="12" width="32" height="1" fill="#E44A49"/>
  <rect x="0" y="13" width="32" height="1" fill="#E44A49"/>
  <rect x="0" y="14" width="32" height="1" fill="#E44A49"/>
  <rect x="0" y="15" width="32" height="1" fill="#E44A49"/>
  <rect x="0" y="16" width="32" height="1" fill="#E44A49"/>
  <rect x="0" y="17" width="14" height="1" fill="#E44A49"/>
  <rect x="18" y="17" width="14" height="1" fill="#E44A49"/>
  <rect x="0" y="18" width="15" height="1" fill="#E44A49"/>
  <rect x="18" y="18" width="14" height="1" fill="#E44A49"/>
  <rect x="0" y="19" width="15" height="1" fill="#E44A49"/>
  <rect x="18" y="19" width="14" height="1" fill="#E44A49"/>
  <rect x="0" y="20" width="15" height="1" fill="#E44A49"/>
  <rect x="18" y="20" width="14" height="1" fill="#E44A49"/>
  <rect x="0" y="21" width="15" height="1" fill="#E44A49"/>
  <rect x="18" y="21" width="14" height="1" fill="#E44A49"/>
  <rect x="0" y="22" width="15" height="1" fill="#E44A49"/>
  <rect x="18" y="22" width="14" height="1" fill="#E44A49"/>
  <rect x="1" y="23" width="14" height="1" fill="#E44A49"/>
  <rect x="18" y="23" width="13" height="1" fill="#E44A49"/>
  <rect x="1" y="24" width="14" height="1" fill="#E44A49"/>
  <rect x="18" y="24" width="13" height="1" fill="#E44A49"/>
  <rect x="2" y="25" width="13" height="1" fill="#E44A49"/>
  <rect x="18" y="25" width="13" height="1" fill="#E44A49"/>
  <rect x="2" y="26" width="13" height="1" fill="#E44A49"/>
  <rect x="18" y="26" width="12" height="1" fill="#E44A49"/>
  <rect x="3" y="27" width="12" height="1" fill="#E44A49"/>
  <rect x="18" y="27" width="11" height="1" fill="#E44A49"/>
  <rect x="4" y="28" width="11" height="1" fill="#E44A49"/>
  <rect x="18" y="28" width="10" height="1" fill="#E44A49"/>
  <rect x="5" y="29" width="6" height="1" fill="#E44A49"/>
  <rect x="21" y="29" width="6" height="1" fill="#E44A49"/>
  <rect x="6" y="30" width="3" height="1" fill="#E44A49"/>
  <rect x="23" y="30" width="3" height="1" fill="#E44A49"/>
  </svg>
);

OnesignalColor.displayName = "OnesignalColor";
