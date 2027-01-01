import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const GoogleDevelopers = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="11" y="8" width="2" height="1"/>
  <rect x="19" y="8" width="3" height="1"/>
  <rect x="9" y="9" width="5" height="1"/>
  <rect x="18" y="9" width="5" height="1"/>
  <rect x="7" y="10" width="7" height="1"/>
  <rect x="18" y="10" width="7" height="1"/>
  <rect x="5" y="11" width="9" height="1"/>
  <rect x="18" y="11" width="9" height="1"/>
  <rect x="4" y="12" width="9" height="1"/>
  <rect x="19" y="12" width="10" height="1"/>
  <rect x="2" y="13" width="10" height="1"/>
  <rect x="20" y="13" width="10" height="1"/>
  <rect x="1" y="14" width="9" height="1"/>
  <rect x="22" y="14" width="10" height="1"/>
  <rect x="0" y="15" width="9" height="1"/>
  <rect x="23" y="15" width="9" height="1"/>
  <rect x="0" y="16" width="9" height="1"/>
  <rect x="23" y="16" width="9" height="1"/>
  <rect x="0" y="17" width="10" height="1"/>
  <rect x="22" y="17" width="9" height="1"/>
  <rect x="2" y="18" width="10" height="1"/>
  <rect x="20" y="18" width="10" height="1"/>
  <rect x="4" y="19" width="9" height="1"/>
  <rect x="19" y="19" width="9" height="1"/>
  <rect x="5" y="20" width="9" height="1"/>
  <rect x="18" y="20" width="9" height="1"/>
  <rect x="7" y="21" width="7" height="1"/>
  <rect x="18" y="21" width="7" height="1"/>
  <rect x="9" y="22" width="5" height="1"/>
  <rect x="18" y="22" width="5" height="1"/>
  <rect x="11" y="23" width="2" height="1"/>
  <rect x="19" y="23" width="2" height="1"/>
  </svg>
);

GoogleDevelopers.displayName = "GoogleDevelopers";
