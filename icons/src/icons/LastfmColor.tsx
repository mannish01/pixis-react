import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const LastfmColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="22" y="11" width="2" height="1" fill="#D41107"/>
  <rect x="0" y="12" width="2" height="1" fill="#D41107"/>
  <rect x="21" y="12" width="4" height="1" fill="#D41107"/>
  <rect x="0" y="13" width="2" height="1" fill="#D41107"/>
  <rect x="14" y="13" width="2" height="1" fill="#D41107"/>
  <rect x="21" y="13" width="4" height="1" fill="#D41107"/>
  <rect x="0" y="14" width="2" height="1" fill="#D41107"/>
  <rect x="3" y="14" width="5" height="1" fill="#D41107"/>
  <rect x="9" y="14" width="9" height="1" fill="#D41107"/>
  <rect x="20" y="14" width="12" height="1" fill="#D41107"/>
  <rect x="0" y="15" width="18" height="1" fill="#D41107"/>
  <rect x="20" y="15" width="12" height="1" fill="#D41107"/>
  <rect x="0" y="16" width="5" height="1" fill="#D41107"/>
  <rect x="6" y="16" width="7" height="1" fill="#D41107"/>
  <rect x="14" y="16" width="2" height="1" fill="#D41107"/>
  <rect x="21" y="16" width="2" height="1" fill="#D41107"/>
  <rect x="24" y="16" width="2" height="1" fill="#D41107"/>
  <rect x="27" y="16" width="2" height="1" fill="#D41107"/>
  <rect x="30" y="16" width="2" height="1" fill="#D41107"/>
  <rect x="0" y="17" width="4" height="1" fill="#D41107"/>
  <rect x="7" y="17" width="6" height="1" fill="#D41107"/>
  <rect x="14" y="17" width="2" height="1" fill="#D41107"/>
  <rect x="21" y="17" width="2" height="1" fill="#D41107"/>
  <rect x="24" y="17" width="2" height="1" fill="#D41107"/>
  <rect x="27" y="17" width="2" height="1" fill="#D41107"/>
  <rect x="30" y="17" width="2" height="1" fill="#D41107"/>
  <rect x="0" y="18" width="10" height="1" fill="#D41107"/>
  <rect x="11" y="18" width="2" height="1" fill="#D41107"/>
  <rect x="14" y="18" width="6" height="1" fill="#D41107"/>
  <rect x="21" y="18" width="2" height="1" fill="#D41107"/>
  <rect x="24" y="18" width="2" height="1" fill="#D41107"/>
  <rect x="27" y="18" width="2" height="1" fill="#D41107"/>
  <rect x="30" y="18" width="2" height="1" fill="#D41107"/>
  <rect x="0" y="19" width="13" height="1" fill="#D41107"/>
  <rect x="14" y="19" width="6" height="1" fill="#D41107"/>
  <rect x="21" y="19" width="2" height="1" fill="#D41107"/>
  <rect x="24" y="19" width="2" height="1" fill="#D41107"/>
  <rect x="27" y="19" width="2" height="1" fill="#D41107"/>
  <rect x="30" y="19" width="2" height="1" fill="#D41107"/>
  <rect x="4" y="20" width="1" height="1" fill="#D41207"/>
  <rect x="5" y="20" width="1" height="1" fill="#D41107"/>
  <rect x="9" y="20" width="1" height="1" fill="#D51207"/>
  <rect x="10" y="20" width="1" height="1" fill="#D41107"/>
  <rect x="11" y="20" width="1" height="1" fill="#D41208"/>
  <rect x="15" y="20" width="2" height="1" fill="#D41107"/>
  </svg>
);

LastfmColor.displayName = "LastfmColor";
