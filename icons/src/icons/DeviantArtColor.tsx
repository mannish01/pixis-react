import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const DeviantArtColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="3" y="11" width="2" height="1" fill="#45AD47"/>
  <rect x="10" y="11" width="1" height="1" fill="#202220"/>
  <rect x="12" y="11" width="5" height="1" fill="#1F211F"/>
  <rect x="18" y="11" width="3" height="1" fill="#1F211F"/>
  <rect x="22" y="11" width="4" height="1" fill="#1F211F"/>
  <rect x="27" y="11" width="5" height="1" fill="#1F211F"/>
  <rect x="2" y="12" width="3" height="1" fill="#45AD47"/>
  <rect x="9" y="12" width="12" height="1" fill="#1F211F"/>
  <rect x="22" y="12" width="10" height="1" fill="#1F211F"/>
  <rect x="0" y="13" width="5" height="1" fill="#45AD47"/>
  <rect x="9" y="13" width="22" height="1" fill="#1F211F"/>
  <rect x="0" y="14" width="5" height="1" fill="#45AD47"/>
  <rect x="8" y="14" width="23" height="1" fill="#1F211F"/>
  <rect x="0" y="15" width="5" height="1" fill="#45AD47"/>
  <rect x="8" y="15" width="10" height="1" fill="#1F211F"/>
  <rect x="19" y="15" width="12" height="1" fill="#1F211F"/>
  <rect x="0" y="16" width="5" height="1" fill="#45AD47"/>
  <rect x="7" y="16" width="10" height="1" fill="#1F211F"/>
  <rect x="0" y="17" width="5" height="1" fill="#45AD47"/>
  <rect x="7" y="17" width="10" height="1" fill="#1F211F"/>
  <rect x="0" y="18" width="5" height="1" fill="#45AD47"/>
  <rect x="6" y="18" width="10" height="1" fill="#1F211F"/>
  <rect x="0" y="19" width="3" height="1" fill="#45AD47"/>
  <rect x="6" y="19" width="10" height="1" fill="#1F211F"/>
  <rect x="0" y="20" width="2" height="1" fill="#45AD47"/>
  <rect x="6" y="20" width="9" height="1" fill="#1F211F"/>
  </svg>
);

DeviantArtColor.displayName = "DeviantArtColor";
