import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const FlutterColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="18" y="0" width="11" height="1" fill="#47C5FB"/>
  <rect x="17" y="1" width="11" height="1" fill="#47C5FB"/>
  <rect x="16" y="2" width="11" height="1" fill="#47C5FB"/>
  <rect x="15" y="3" width="11" height="1" fill="#47C5FB"/>
  <rect x="14" y="4" width="11" height="1" fill="#47C5FB"/>
  <rect x="13" y="5" width="11" height="1" fill="#47C5FB"/>
  <rect x="12" y="6" width="11" height="1" fill="#47C5FB"/>
  <rect x="11" y="7" width="11" height="1" fill="#47C5FB"/>
  <rect x="10" y="8" width="11" height="1" fill="#47C5FB"/>
  <rect x="9" y="9" width="11" height="1" fill="#47C5FB"/>
  <rect x="8" y="10" width="11" height="1" fill="#47C5FB"/>
  <rect x="7" y="11" width="11" height="1" fill="#47C5FB"/>
  <rect x="6" y="12" width="11" height="1" fill="#47C5FB"/>
  <rect x="5" y="13" width="11" height="1" fill="#47C5FB"/>
  <rect x="4" y="14" width="11" height="1" fill="#47C5FB"/>
  <rect x="18" y="14" width="11" height="1" fill="#47C5FB"/>
  <rect x="3" y="15" width="11" height="1" fill="#47C5FB"/>
  <rect x="17" y="15" width="12" height="1" fill="#47C5FB"/>
  <rect x="3" y="16" width="10" height="1" fill="#47C5FB"/>
  <rect x="16" y="16" width="12" height="1" fill="#47C5FB"/>
  <rect x="4" y="17" width="8" height="1" fill="#47C5FB"/>
  <rect x="15" y="17" width="12" height="1" fill="#47C5FB"/>
  <rect x="5" y="18" width="6" height="1" fill="#47C5FB"/>
  <rect x="14" y="18" width="1" height="1" fill="#00B5F8"/>
  <rect x="15" y="18" width="11" height="1" fill="#47C5FB"/>
  <rect x="6" y="19" width="4" height="1" fill="#47C5FB"/>
  <rect x="13" y="19" width="3" height="1" fill="#00B5F8"/>
  <rect x="16" y="19" width="9" height="1" fill="#47C5FB"/>
  <rect x="7" y="20" width="2" height="1" fill="#47C5FB"/>
  <rect x="12" y="20" width="5" height="1" fill="#00B5F8"/>
  <rect x="17" y="20" width="7" height="1" fill="#47C5FB"/>
  <rect x="11" y="21" width="7" height="1" fill="#00B5F8"/>
  <rect x="18" y="21" width="5" height="1" fill="#47C5FB"/>
  <rect x="10" y="22" width="9" height="1" fill="#00B5F8"/>
  <rect x="19" y="22" width="3" height="1" fill="#47C5FB"/>
  <rect x="10" y="23" width="10" height="1" fill="#00B5F8"/>
  <rect x="20" y="23" width="1" height="1" fill="#00569E"/>
  <rect x="11" y="24" width="8" height="1" fill="#00B5F8"/>
  <rect x="19" y="24" width="1" height="1" fill="#001120"/>
  <rect x="20" y="24" width="2" height="1" fill="#00569E"/>
  <rect x="12" y="25" width="6" height="1" fill="#00B5F8"/>
  <rect x="18" y="25" width="2" height="1" fill="#001120"/>
  <rect x="20" y="25" width="3" height="1" fill="#00569E"/>
  <rect x="13" y="26" width="4" height="1" fill="#00B5F8"/>
  <rect x="17" y="26" width="2" height="1" fill="#001120"/>
  <rect x="19" y="26" width="5" height="1" fill="#00569E"/>
  <rect x="14" y="27" width="2" height="1" fill="#00B5F8"/>
  <rect x="16" y="27" width="2" height="1" fill="#001120"/>
  <rect x="18" y="27" width="7" height="1" fill="#00569E"/>
  <rect x="15" y="28" width="11" height="1" fill="#00569E"/>
  <rect x="16" y="29" width="11" height="1" fill="#00569E"/>
  <rect x="17" y="30" width="11" height="1" fill="#00569E"/>
  <rect x="18" y="31" width="11" height="1" fill="#00569E"/>
  </svg>
);

FlutterColor.displayName = "FlutterColor";
