import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const NestjsColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="18" y="0" width="5" height="1" fill="#E0234E"/>
  <rect x="18" y="1" width="6" height="1" fill="#E0234E"/>
  <rect x="18" y="2" width="7" height="1" fill="#E0234E"/>
  <rect x="10" y="3" width="6" height="1" fill="#E0234E"/>
  <rect x="18" y="3" width="7" height="1" fill="#E0234E"/>
  <rect x="25" y="3" width="1" height="1" fill="#E1234E"/>
  <rect x="7" y="4" width="19" height="1" fill="#E0234E"/>
  <rect x="6" y="5" width="20" height="1" fill="#E0234E"/>
  <rect x="5" y="6" width="21" height="1" fill="#E0234E"/>
  <rect x="27" y="6" width="1" height="1" fill="#E0234E"/>
  <rect x="3" y="7" width="23" height="1" fill="#E0234E"/>
  <rect x="27" y="7" width="2" height="1" fill="#E0234E"/>
  <rect x="0" y="8" width="25" height="1" fill="#E0234E"/>
  <rect x="26" y="8" width="4" height="1" fill="#E0234E"/>
  <rect x="0" y="9" width="30" height="1" fill="#E0234E"/>
  <rect x="0" y="10" width="31" height="1" fill="#E0234E"/>
  <rect x="0" y="11" width="31" height="1" fill="#E0234E"/>
  <rect x="1" y="12" width="31" height="1" fill="#E0234E"/>
  <rect x="1" y="13" width="31" height="1" fill="#E0234E"/>
  <rect x="2" y="14" width="4" height="1" fill="#E0234E"/>
  <rect x="8" y="14" width="24" height="1" fill="#E0234E"/>
  <rect x="3" y="15" width="2" height="1" fill="#E0234E"/>
  <rect x="11" y="15" width="21" height="1" fill="#E0234E"/>
  <rect x="12" y="16" width="20" height="1" fill="#E0234E"/>
  <rect x="13" y="17" width="19" height="1" fill="#E0234E"/>
  <rect x="14" y="18" width="18" height="1" fill="#E0234E"/>
  <rect x="15" y="19" width="17" height="1" fill="#E0234E"/>
  <rect x="7" y="20" width="1" height="1" fill="#DF234E"/>
  <rect x="8" y="20" width="3" height="1" fill="#E0234E"/>
  <rect x="15" y="20" width="17" height="1" fill="#E0234E"/>
  <rect x="7" y="21" width="4" height="1" fill="#E0234E"/>
  <rect x="13" y="21" width="19" height="1" fill="#E0234E"/>
  <rect x="7" y="22" width="4" height="1" fill="#E0234E"/>
  <rect x="12" y="22" width="20" height="1" fill="#E0234E"/>
  <rect x="7" y="23" width="24" height="1" fill="#E0234E"/>
  <rect x="7" y="24" width="11" height="1" fill="#E0234E"/>
  <rect x="19" y="24" width="12" height="1" fill="#E0234E"/>
  <rect x="7" y="25" width="23" height="1" fill="#E0234E"/>
  <rect x="7" y="26" width="9" height="1" fill="#E0234E"/>
  <rect x="18" y="26" width="10" height="1" fill="#E0234E"/>
  <rect x="10" y="27" width="4" height="1" fill="#E0234E"/>
  <rect x="17" y="27" width="10" height="1" fill="#E0234E"/>
  <rect x="16" y="28" width="11" height="1" fill="#E0234E"/>
  <rect x="18" y="29" width="8" height="1" fill="#E0234E"/>
  <rect x="16" y="30" width="5" height="1" fill="#E0234E"/>
  <rect x="23" y="30" width="2" height="1" fill="#E0234E"/>
  <rect x="15" y="31" width="4" height="1" fill="#E0234E"/>
  <rect x="19" y="31" width="1" height="1" fill="#E0224E"/>
  </svg>
);

NestjsColor.displayName = "NestjsColor";
