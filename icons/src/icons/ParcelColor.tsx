import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const ParcelColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="12" width="5" height="1" fill="#BE4248"/>
  <rect x="6" y="12" width="3" height="1" fill="#BE4248"/>
  <rect x="11" y="12" width="5" height="1" fill="#BE4248"/>
  <rect x="17" y="12" width="4" height="1" fill="#BE4248"/>
  <rect x="22" y="12" width="5" height="1" fill="#BE4248"/>
  <rect x="28" y="12" width="2" height="1" fill="#BE4248"/>
  <rect x="0" y="13" width="5" height="1" fill="#BE4248"/>
  <rect x="6" y="13" width="3" height="1" fill="#BE4248"/>
  <rect x="11" y="13" width="16" height="1" fill="#BE4248"/>
  <rect x="28" y="13" width="2" height="1" fill="#BE4248"/>
  <rect x="0" y="14" width="2" height="1" fill="#BE4248"/>
  <rect x="3" y="14" width="2" height="1" fill="#BE4248"/>
  <rect x="6" y="14" width="3" height="1" fill="#BE4248"/>
  <rect x="11" y="14" width="2" height="1" fill="#BE4248"/>
  <rect x="14" y="14" width="5" height="1" fill="#BE4248"/>
  <rect x="20" y="14" width="4" height="1" fill="#BE4248"/>
  <rect x="28" y="14" width="2" height="1" fill="#BE4248"/>
  <rect x="0" y="15" width="10" height="1" fill="#BE4248"/>
  <rect x="11" y="15" width="8" height="1" fill="#BE4248"/>
  <rect x="20" y="15" width="7" height="1" fill="#BE4248"/>
  <rect x="28" y="15" width="2" height="1" fill="#BE4248"/>
  <rect x="0" y="16" width="10" height="1" fill="#BE4248"/>
  <rect x="11" y="16" width="8" height="1" fill="#BE4248"/>
  <rect x="20" y="16" width="7" height="1" fill="#BE4248"/>
  <rect x="28" y="16" width="2" height="1" fill="#BE4248"/>
  <rect x="0" y="17" width="2" height="1" fill="#BE4248"/>
  <rect x="5" y="17" width="5" height="1" fill="#BE4248"/>
  <rect x="11" y="17" width="8" height="1" fill="#BE4248"/>
  <rect x="20" y="17" width="4" height="1" fill="#BE4248"/>
  <rect x="28" y="17" width="2" height="1" fill="#BE4248"/>
  <rect x="0" y="18" width="2" height="1" fill="#BE4248"/>
  <rect x="4" y="18" width="3" height="1" fill="#BE4248"/>
  <rect x="8" y="18" width="5" height="1" fill="#BE4248"/>
  <rect x="14" y="18" width="13" height="1" fill="#BE4248"/>
  <rect x="28" y="18" width="4" height="1" fill="#BE4248"/>
  <rect x="0" y="19" width="2" height="1" fill="#BE4248"/>
  <rect x="4" y="19" width="3" height="1" fill="#BE4248"/>
  <rect x="8" y="19" width="5" height="1" fill="#BE4248"/>
  <rect x="14" y="19" width="2" height="1" fill="#BE4248"/>
  <rect x="17" y="19" width="4" height="1" fill="#BE4248"/>
  <rect x="22" y="19" width="5" height="1" fill="#BE4248"/>
  <rect x="28" y="19" width="4" height="1" fill="#BE4248"/>
  </svg>
);

ParcelColor.displayName = "ParcelColor";
