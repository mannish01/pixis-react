import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const SonarlintColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="21" y="11" width="4" height="1" fill="#1B171B"/>
  <rect x="21" y="12" width="4" height="1" fill="#1B171B"/>
  <rect x="30" y="12" width="1" height="1" fill="#1B171B"/>
  <rect x="0" y="13" width="32" height="1" fill="#1B171B"/>
  <rect x="0" y="14" width="32" height="1" fill="#1B171B"/>
  <rect x="0" y="15" width="20" height="1" fill="#1B171B"/>
  <rect x="21" y="15" width="5" height="1" fill="#1B171B"/>
  <rect x="28" y="15" width="1" height="1" fill="#1B171B"/>
  <rect x="30" y="15" width="1" height="1" fill="#1B171B"/>
  <rect x="0" y="16" width="20" height="1" fill="#1B171B"/>
  <rect x="21" y="16" width="5" height="1" fill="#1B171B"/>
  <rect x="28" y="16" width="1" height="1" fill="#1B171B"/>
  <rect x="30" y="16" width="1" height="1" fill="#1B171B"/>
  <rect x="0" y="17" width="20" height="1" fill="#1B171B"/>
  <rect x="21" y="17" width="5" height="1" fill="#1B171B"/>
  <rect x="28" y="17" width="1" height="1" fill="#1B171B"/>
  <rect x="30" y="17" width="2" height="1" fill="#1B171B"/>
  <rect x="0" y="18" width="3" height="1" fill="#1B171B"/>
  <rect x="5" y="18" width="2" height="1" fill="#1B171B"/>
  <rect x="8" y="18" width="12" height="1" fill="#1B171B"/>
  <rect x="21" y="18" width="5" height="1" fill="#1B171B"/>
  <rect x="28" y="18" width="1" height="1" fill="#1B171B"/>
  <rect x="30" y="18" width="2" height="1" fill="#1B171B"/>
  <rect x="21" y="19" width="11" height="1" fill="#CB2029"/>
  <rect x="21" y="20" width="11" height="1" fill="#CB2029"/>
  </svg>
);

SonarlintColor.displayName = "SonarlintColor";
