import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const SublimetextColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="14" width="3" height="1" fill="#FF9800"/>
  <rect x="5" y="14" width="3" height="1" fill="#FFFFFF"/>
  <rect x="9" y="14" width="2" height="1" fill="#FFFFFF"/>
  <rect x="12" y="14" width="3" height="1" fill="#FFFFFF"/>
  <rect x="22" y="14" width="4" height="1" fill="#FFFFFF"/>
  <rect x="30" y="14" width="2" height="1" fill="#FFFFFF"/>
  <rect x="0" y="15" width="3" height="1" fill="#FF9800"/>
  <rect x="5" y="15" width="27" height="1" fill="#FFFFFF"/>
  <rect x="0" y="16" width="3" height="1" fill="#FF9800"/>
  <rect x="5" y="16" width="17" height="1" fill="#FFFFFF"/>
  <rect x="23" y="16" width="9" height="1" fill="#FFFFFF"/>
  <rect x="0" y="17" width="3" height="1" fill="#D06F00"/>
  <rect x="5" y="17" width="17" height="1" fill="#FFFFFF"/>
  <rect x="23" y="17" width="9" height="1" fill="#FFFFFF"/>
  </svg>
);

SublimetextColor.displayName = "SublimetextColor";
