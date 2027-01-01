import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const CodecovColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="12" width="2" height="1" fill="#FF0077"/>
  <rect x="0" y="13" width="6" height="1" fill="#FF0077"/>
  <rect x="9" y="13" width="2" height="1" fill="#FF0077"/>
  <rect x="18" y="13" width="1" height="1" fill="#FF0077"/>
  <rect x="0" y="14" width="2" height="1" fill="#FF0077"/>
  <rect x="4" y="14" width="3" height="1" fill="#FF0077"/>
  <rect x="8" y="14" width="4" height="1" fill="#FF0077"/>
  <rect x="13" y="14" width="1" height="1" fill="#FF0077"/>
  <rect x="16" y="14" width="3" height="1" fill="#FF0077"/>
  <rect x="20" y="14" width="1" height="1" fill="#FF0077"/>
  <rect x="23" y="14" width="2" height="1" fill="#FF0077"/>
  <rect x="26" y="14" width="4" height="1" fill="#FF0077"/>
  <rect x="31" y="14" width="1" height="1" fill="#FF0077"/>
  <rect x="0" y="15" width="7" height="1" fill="#FF0077"/>
  <rect x="8" y="15" width="1" height="1" fill="#FF0077"/>
  <rect x="11" y="15" width="1" height="1" fill="#FF0078"/>
  <rect x="12" y="15" width="20" height="1" fill="#FF0077"/>
  <rect x="0" y="16" width="7" height="1" fill="#FF0077"/>
  <rect x="8" y="16" width="1" height="1" fill="#FF0077"/>
  <rect x="11" y="16" width="2" height="1" fill="#FF0077"/>
  <rect x="14" y="16" width="10" height="1" fill="#FF0077"/>
  <rect x="25" y="16" width="2" height="1" fill="#FF0077"/>
  <rect x="28" y="16" width="4" height="1" fill="#FF0077"/>
  <rect x="2" y="17" width="2" height="1" fill="#FF0077"/>
  <rect x="8" y="17" width="24" height="1" fill="#FF0077"/>
  <rect x="2" y="18" width="2" height="1" fill="#FF0077"/>
  <rect x="9" y="18" width="2" height="1" fill="#FF0077"/>
  <rect x="13" y="18" width="1" height="1" fill="#FF0077"/>
  <rect x="16" y="18" width="3" height="1" fill="#FF0077"/>
  <rect x="20" y="18" width="2" height="1" fill="#FF0077"/>
  <rect x="23" y="18" width="2" height="1" fill="#FF0077"/>
  <rect x="26" y="18" width="2" height="1" fill="#FF0077"/>
  <rect x="3" y="19" width="1" height="1" fill="#FF0077"/>
  </svg>
);

CodecovColor.displayName = "CodecovColor";
