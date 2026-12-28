import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Android = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="5" y="7" width="2" height="1"/>
  <rect x="25" y="7" width="2" height="1"/>
  <rect x="5" y="8" width="3" height="1"/>
  <rect x="24" y="8" width="3" height="1"/>
  <rect x="5" y="9" width="4" height="1"/>
  <rect x="23" y="9" width="4" height="1"/>
  <rect x="6" y="10" width="3" height="1"/>
  <rect x="23" y="10" width="3" height="1"/>
  <rect x="6" y="11" width="4" height="1"/>
  <rect x="12" y="11" width="8" height="1"/>
  <rect x="22" y="11" width="4" height="1"/>
  <rect x="7" y="12" width="18" height="1"/>
  <rect x="7" y="13" width="18" height="1"/>
  <rect x="6" y="14" width="20" height="1"/>
  <rect x="5" y="15" width="22" height="1"/>
  <rect x="4" y="16" width="24" height="1"/>
  <rect x="3" y="17" width="26" height="1"/>
  <rect x="2" y="18" width="6" height="1"/>
  <rect x="10" y="18" width="12" height="1"/>
  <rect x="24" y="18" width="6" height="1"/>
  <rect x="2" y="19" width="5" height="1"/>
  <rect x="10" y="19" width="12" height="1"/>
  <rect x="25" y="19" width="5" height="1"/>
  <rect x="1" y="20" width="6" height="1"/>
  <rect x="10" y="20" width="12" height="1"/>
  <rect x="25" y="20" width="6" height="1"/>
  <rect x="1" y="21" width="30" height="1"/>
  <rect x="1" y="22" width="30" height="1"/>
  <rect x="0" y="23" width="32" height="1"/>
  <rect x="0" y="24" width="32" height="1"/>
  </svg>
);

Android.displayName = "Android";
