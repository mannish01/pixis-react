import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const AppcircleColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="12" width="3" height="1" fill="#FF8F34"/>
  <rect x="1" y="13" width="4" height="1" fill="#FF8F34"/>
  <rect x="21" y="13" width="2" height="1" fill="#FFFFFF"/>
  <rect x="27" y="13" width="2" height="1" fill="#FFFFFF"/>
  <rect x="1" y="14" width="5" height="1" fill="#FF8F34"/>
  <rect x="8" y="14" width="24" height="1" fill="#FFFFFF"/>
  <rect x="0" y="15" width="6" height="1" fill="#FF8F34"/>
  <rect x="8" y="15" width="24" height="1" fill="#FFFFFF"/>
  <rect x="0" y="16" width="7" height="1" fill="#FF8F34"/>
  <rect x="8" y="16" width="24" height="1" fill="#FFFFFF"/>
  <rect x="0" y="17" width="7" height="1" fill="#FF8F34"/>
  <rect x="8" y="17" width="16" height="1" fill="#FFFFFF"/>
  <rect x="25" y="17" width="7" height="1" fill="#FFFFFF"/>
  <rect x="0" y="18" width="7" height="1" fill="#FF8F34"/>
  <rect x="11" y="18" width="2" height="1" fill="#FFFFFF"/>
  <rect x="14" y="18" width="2" height="1" fill="#FFFFFF"/>
  <rect x="0" y="19" width="3" height="1" fill="#FF8F34"/>
  <rect x="4" y="19" width="2" height="1" fill="#FF8F34"/>
  <rect x="6" y="19" width="1" height="1" fill="#FF9035"/>
  </svg>
);

AppcircleColor.displayName = "AppcircleColor";
