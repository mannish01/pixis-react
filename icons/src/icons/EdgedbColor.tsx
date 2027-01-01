import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const EdgedbColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="20" y="8" width="2" height="1" fill="#4D4D4D"/>
  <rect x="20" y="9" width="2" height="1" fill="#4D4D4D"/>
  <rect x="20" y="10" width="2" height="1" fill="#4D4D4D"/>
  <rect x="20" y="11" width="2" height="1" fill="#4D4D4D"/>
  <rect x="20" y="12" width="2" height="1" fill="#4D4D4D"/>
  <rect x="0" y="13" width="9" height="1" fill="#4D4D4D"/>
  <rect x="9" y="13" width="1" height="1" fill="#4E4E4E"/>
  <rect x="10" y="13" width="9" height="1" fill="#4D4D4D"/>
  <rect x="20" y="13" width="2" height="1" fill="#4D4D4D"/>
  <rect x="23" y="13" width="4" height="1" fill="#4D4D4D"/>
  <rect x="28" y="13" width="4" height="1" fill="#4D4D4D"/>
  <rect x="0" y="14" width="19" height="1" fill="#4D4D4D"/>
  <rect x="20" y="14" width="2" height="1" fill="#4D4D4D"/>
  <rect x="23" y="14" width="4" height="1" fill="#4D4D4D"/>
  <rect x="27" y="14" width="1" height="1" fill="#4C4C4C"/>
  <rect x="28" y="14" width="4" height="1" fill="#4D4D4D"/>
  <rect x="0" y="15" width="3" height="1" fill="#4D4D4D"/>
  <rect x="4" y="15" width="2" height="1" fill="#4D4D4D"/>
  <rect x="7" y="15" width="11" height="1" fill="#4D4D4D"/>
  <rect x="20" y="15" width="2" height="1" fill="#4D4D4D"/>
  <rect x="23" y="15" width="9" height="1" fill="#4D4D4D"/>
  <rect x="0" y="16" width="3" height="1" fill="#4D4D4D"/>
  <rect x="4" y="16" width="2" height="1" fill="#4D4D4D"/>
  <rect x="7" y="16" width="11" height="1" fill="#4D4D4D"/>
  <rect x="20" y="16" width="2" height="1" fill="#4D4D4D"/>
  <rect x="23" y="16" width="9" height="1" fill="#4D4D4D"/>
  <rect x="0" y="17" width="19" height="1" fill="#4D4D4D"/>
  <rect x="20" y="17" width="2" height="1" fill="#4D4D4D"/>
  <rect x="23" y="17" width="4" height="1" fill="#4D4D4D"/>
  <rect x="28" y="17" width="4" height="1" fill="#4D4D4D"/>
  <rect x="0" y="18" width="8" height="1" fill="#4D4D4D"/>
  <rect x="10" y="18" width="9" height="1" fill="#4D4D4D"/>
  <rect x="20" y="18" width="2" height="1" fill="#4D4D4D"/>
  <rect x="23" y="18" width="4" height="1" fill="#4D4D4D"/>
  <rect x="28" y="18" width="4" height="1" fill="#4D4D4D"/>
  <rect x="20" y="19" width="2" height="1" fill="#4D4D4D"/>
  <rect x="20" y="20" width="2" height="1" fill="#4D4D4D"/>
  <rect x="20" y="21" width="2" height="1" fill="#4D4D4D"/>
  <rect x="20" y="22" width="2" height="1" fill="#4D4D4D"/>
  <rect x="20" y="23" width="2" height="1" fill="#4D4D4D"/>
  </svg>
);

EdgedbColor.displayName = "EdgedbColor";
