import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const FleepColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="1" y="10" width="7" height="1" fill="#3E81DE"/>
  <rect x="0" y="11" width="9" height="1" fill="#3E81DE"/>
  <rect x="0" y="12" width="9" height="1" fill="#3E81DE"/>
  <rect x="11" y="12" width="7" height="1" fill="#3E81DE"/>
  <rect x="0" y="13" width="9" height="1" fill="#3E81DE"/>
  <rect x="11" y="13" width="7" height="1" fill="#3E81DE"/>
  <rect x="19" y="13" width="3" height="1" fill="#3E81DE"/>
  <rect x="23" y="13" width="9" height="1" fill="#3E81DE"/>
  <rect x="0" y="14" width="9" height="1" fill="#3E81DE"/>
  <rect x="11" y="14" width="4" height="1" fill="#3E81DE"/>
  <rect x="16" y="14" width="16" height="1" fill="#3E81DE"/>
  <rect x="0" y="15" width="9" height="1" fill="#3E81DE"/>
  <rect x="11" y="15" width="4" height="1" fill="#3E81DE"/>
  <rect x="16" y="15" width="13" height="1" fill="#3E81DE"/>
  <rect x="30" y="15" width="2" height="1" fill="#3E81DE"/>
  <rect x="0" y="16" width="9" height="1" fill="#3E81DE"/>
  <rect x="11" y="16" width="2" height="1" fill="#3E81DE"/>
  <rect x="16" y="16" width="13" height="1" fill="#3E81DE"/>
  <rect x="30" y="16" width="2" height="1" fill="#3E81DE"/>
  <rect x="0" y="17" width="9" height="1" fill="#3E81DE"/>
  <rect x="11" y="17" width="3" height="1" fill="#3E81DE"/>
  <rect x="16" y="17" width="16" height="1" fill="#3E81DE"/>
  <rect x="0" y="18" width="9" height="1" fill="#3E81DE"/>
  <rect x="11" y="18" width="3" height="1" fill="#3E81DE"/>
  <rect x="16" y="18" width="2" height="1" fill="#3E81DE"/>
  <rect x="19" y="18" width="3" height="1" fill="#3E81DE"/>
  <rect x="24" y="18" width="2" height="1" fill="#3E81DE"/>
  <rect x="26" y="18" width="1" height="1" fill="#3E81DD"/>
  <rect x="27" y="18" width="4" height="1" fill="#3E81DE"/>
  <rect x="0" y="19" width="9" height="1" fill="#3E81DE"/>
  <rect x="27" y="19" width="3" height="1" fill="#3E81DE"/>
  <rect x="4" y="20" width="2" height="1" fill="#3E81DE"/>
  <rect x="4" y="21" width="1" height="1" fill="#3E81DE"/>
  </svg>
);

FleepColor.displayName = "FleepColor";
