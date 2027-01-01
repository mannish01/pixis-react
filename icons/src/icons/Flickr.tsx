import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Flickr = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="11" width="3" height="1"/>
  <rect x="6" y="11" width="2" height="1"/>
  <rect x="10" y="11" width="2" height="1"/>
  <rect x="20" y="11" width="2" height="1"/>
  <rect x="2" y="12" width="3" height="1"/>
  <rect x="6" y="12" width="3" height="1"/>
  <rect x="10" y="12" width="2" height="1"/>
  <rect x="19" y="12" width="3" height="1"/>
  <rect x="1" y="13" width="3" height="1"/>
  <rect x="6" y="13" width="3" height="1"/>
  <rect x="19" y="13" width="3" height="1"/>
  <rect x="0" y="14" width="5" height="1"/>
  <rect x="6" y="14" width="3" height="1"/>
  <rect x="10" y="14" width="2" height="1"/>
  <rect x="14" y="14" width="4" height="1"/>
  <rect x="19" y="14" width="3" height="1"/>
  <rect x="23" y="14" width="3" height="1"/>
  <rect x="27" y="14" width="2" height="1"/>
  <rect x="30" y="14" width="2" height="1"/>
  <rect x="0" y="15" width="5" height="1"/>
  <rect x="6" y="15" width="3" height="1"/>
  <rect x="10" y="15" width="2" height="1"/>
  <rect x="13" y="15" width="5" height="1"/>
  <rect x="19" y="15" width="3" height="1"/>
  <rect x="23" y="15" width="2" height="1"/>
  <rect x="27" y="15" width="5" height="1"/>
  <rect x="1" y="16" width="3" height="1"/>
  <rect x="6" y="16" width="3" height="1"/>
  <rect x="10" y="16" width="2" height="1"/>
  <rect x="13" y="16" width="2" height="1"/>
  <rect x="19" y="16" width="5" height="1"/>
  <rect x="27" y="16" width="3" height="1"/>
  <rect x="1" y="17" width="3" height="1"/>
  <rect x="6" y="17" width="3" height="1"/>
  <rect x="10" y="17" width="2" height="1"/>
  <rect x="13" y="17" width="2" height="1"/>
  <rect x="19" y="17" width="5" height="1"/>
  <rect x="27" y="17" width="2" height="1"/>
  <rect x="1" y="18" width="3" height="1"/>
  <rect x="6" y="18" width="3" height="1"/>
  <rect x="10" y="18" width="2" height="1"/>
  <rect x="13" y="18" width="2" height="1"/>
  <rect x="19" y="18" width="6" height="1"/>
  <rect x="27" y="18" width="2" height="1"/>
  <rect x="1" y="19" width="3" height="1"/>
  <rect x="6" y="19" width="3" height="1"/>
  <rect x="10" y="19" width="2" height="1"/>
  <rect x="13" y="19" width="5" height="1"/>
  <rect x="19" y="19" width="3" height="1"/>
  <rect x="23" y="19" width="3" height="1"/>
  <rect x="27" y="19" width="2" height="1"/>
  <rect x="1" y="20" width="3" height="1"/>
  <rect x="6" y="20" width="2" height="1"/>
  <rect x="10" y="20" width="2" height="1"/>
  <rect x="15" y="20" width="3" height="1"/>
  <rect x="20" y="20" width="2" height="1"/>
  <rect x="24" y="20" width="2" height="1"/>
  <rect x="27" y="20" width="2" height="1"/>
  </svg>
);

Flickr.displayName = "Flickr";
