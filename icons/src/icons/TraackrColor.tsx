import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const TraackrColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="12" width="10" height="1" fill="#250E62"/>
  <rect x="0" y="13" width="10" height="1" fill="#250E62"/>
  <rect x="25" y="13" width="2" height="1" fill="#250E62"/>
  <rect x="0" y="14" width="1" height="1" fill="#250E62"/>
  <rect x="1" y="14" width="1" height="1" fill="#260E62"/>
  <rect x="2" y="14" width="16" height="1" fill="#250E62"/>
  <rect x="19" y="14" width="3" height="1" fill="#250E62"/>
  <rect x="23" y="14" width="9" height="1" fill="#250E62"/>
  <rect x="2" y="15" width="5" height="1" fill="#250E62"/>
  <rect x="9" y="15" width="23" height="1" fill="#250E62"/>
  <rect x="2" y="16" width="5" height="1" fill="#250E62"/>
  <rect x="9" y="16" width="5" height="1" fill="#250E62"/>
  <rect x="14" y="16" width="1" height="1" fill="#260E63"/>
  <rect x="15" y="16" width="9" height="1" fill="#250E62"/>
  <rect x="25" y="16" width="6" height="1" fill="#250E62"/>
  <rect x="2" y="17" width="5" height="1" fill="#250E62"/>
  <rect x="9" y="17" width="22" height="1" fill="#250E62"/>
  <rect x="2" y="18" width="3" height="1" fill="#250E62"/>
  <rect x="10" y="18" width="4" height="1" fill="#250E62"/>
  <rect x="15" y="18" width="7" height="1" fill="#250E62"/>
  <rect x="23" y="18" width="4" height="1" fill="#250E62"/>
  <rect x="28" y="18" width="3" height="1" fill="#250E62"/>
  <rect x="2" y="19" width="3" height="1" fill="#250E62"/>
  </svg>
);

TraackrColor.displayName = "TraackrColor";
