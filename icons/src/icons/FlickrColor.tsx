import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const FlickrColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="1" y="11" width="11" height="1" fill="#005FDD"/>
  <rect x="19" y="11" width="3" height="1" fill="#005FDD"/>
  <rect x="1" y="12" width="11" height="1" fill="#005FDD"/>
  <rect x="19" y="12" width="3" height="1" fill="#005FDD"/>
  <rect x="1" y="13" width="3" height="1" fill="#005FDD"/>
  <rect x="6" y="13" width="3" height="1" fill="#005FDD"/>
  <rect x="16" y="13" width="1" height="1" fill="#005FDD"/>
  <rect x="17" y="13" width="1" height="1" fill="#005FDC"/>
  <rect x="19" y="13" width="3" height="1" fill="#005FDD"/>
  <rect x="30" y="13" width="1" height="1" fill="#FF0083"/>
  <rect x="31" y="13" width="1" height="1" fill="#FF0082"/>
  <rect x="0" y="14" width="12" height="1" fill="#005FDD"/>
  <rect x="13" y="14" width="9" height="1" fill="#005FDD"/>
  <rect x="23" y="14" width="4" height="1" fill="#005FDD"/>
  <rect x="27" y="14" width="5" height="1" fill="#FF0082"/>
  <rect x="0" y="15" width="12" height="1" fill="#005FDD"/>
  <rect x="13" y="15" width="13" height="1" fill="#005FDD"/>
  <rect x="27" y="15" width="5" height="1" fill="#FF0082"/>
  <rect x="1" y="16" width="3" height="1" fill="#005FDD"/>
  <rect x="6" y="16" width="10" height="1" fill="#005FDD"/>
  <rect x="18" y="16" width="7" height="1" fill="#005FDD"/>
  <rect x="27" y="16" width="4" height="1" fill="#FF0082"/>
  <rect x="1" y="17" width="3" height="1" fill="#005FDD"/>
  <rect x="6" y="17" width="10" height="1" fill="#005FDD"/>
  <rect x="19" y="17" width="6" height="1" fill="#005FDD"/>
  <rect x="27" y="17" width="3" height="1" fill="#FF0082"/>
  <rect x="1" y="18" width="3" height="1" fill="#005FDD"/>
  <rect x="6" y="18" width="10" height="1" fill="#005FDD"/>
  <rect x="19" y="18" width="7" height="1" fill="#005FDD"/>
  <rect x="27" y="18" width="3" height="1" fill="#FF0082"/>
  <rect x="1" y="19" width="3" height="1" fill="#005FDD"/>
  <rect x="6" y="19" width="6" height="1" fill="#005FDD"/>
  <rect x="13" y="19" width="13" height="1" fill="#005FDD"/>
  <rect x="27" y="19" width="3" height="1" fill="#FF0082"/>
  <rect x="1" y="20" width="3" height="1" fill="#005FDD"/>
  <rect x="6" y="20" width="6" height="1" fill="#005FDD"/>
  <rect x="13" y="20" width="9" height="1" fill="#005FDD"/>
  <rect x="23" y="20" width="4" height="1" fill="#005FDD"/>
  <rect x="27" y="20" width="3" height="1" fill="#FF0082"/>
  </svg>
);

FlickrColor.displayName = "FlickrColor";
