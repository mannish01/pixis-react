import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const VueColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="2" width="7" height="1" fill="#41B883"/>
  <rect x="7" y="2" width="6" height="1" fill="#35495E"/>
  <rect x="19" y="2" width="6" height="1" fill="#35495E"/>
  <rect x="25" y="2" width="7" height="1" fill="#41B883"/>
  <rect x="0" y="3" width="7" height="1" fill="#41B883"/>
  <rect x="7" y="3" width="7" height="1" fill="#35495E"/>
  <rect x="18" y="3" width="7" height="1" fill="#35495E"/>
  <rect x="25" y="3" width="7" height="1" fill="#41B883"/>
  <rect x="1" y="4" width="7" height="1" fill="#41B883"/>
  <rect x="8" y="4" width="6" height="1" fill="#35495E"/>
  <rect x="18" y="4" width="6" height="1" fill="#35495E"/>
  <rect x="24" y="4" width="7" height="1" fill="#41B883"/>
  <rect x="1" y="5" width="7" height="1" fill="#41B883"/>
  <rect x="8" y="5" width="7" height="1" fill="#35495E"/>
  <rect x="17" y="5" width="7" height="1" fill="#35495E"/>
  <rect x="24" y="5" width="7" height="1" fill="#41B883"/>
  <rect x="2" y="6" width="7" height="1" fill="#41B883"/>
  <rect x="9" y="6" width="6" height="1" fill="#35495E"/>
  <rect x="15" y="6" width="1" height="1" fill="#386D6B"/>
  <rect x="16" y="6" width="1" height="1" fill="#39716A"/>
  <rect x="17" y="6" width="6" height="1" fill="#35495E"/>
  <rect x="23" y="6" width="7" height="1" fill="#41B883"/>
  <rect x="2" y="7" width="7" height="1" fill="#41B883"/>
  <rect x="9" y="7" width="14" height="1" fill="#35495E"/>
  <rect x="23" y="7" width="7" height="1" fill="#41B883"/>
  <rect x="3" y="8" width="7" height="1" fill="#41B883"/>
  <rect x="10" y="8" width="12" height="1" fill="#35495E"/>
  <rect x="22" y="8" width="7" height="1" fill="#41B883"/>
  <rect x="3" y="9" width="8" height="1" fill="#41B883"/>
  <rect x="11" y="9" width="10" height="1" fill="#35495E"/>
  <rect x="21" y="9" width="8" height="1" fill="#41B883"/>
  <rect x="4" y="10" width="7" height="1" fill="#41B883"/>
  <rect x="11" y="10" width="10" height="1" fill="#35495E"/>
  <rect x="21" y="10" width="7" height="1" fill="#41B883"/>
  <rect x="5" y="11" width="7" height="1" fill="#41B883"/>
  <rect x="12" y="11" width="8" height="1" fill="#35495E"/>
  <rect x="20" y="11" width="7" height="1" fill="#41B883"/>
  <rect x="5" y="12" width="7" height="1" fill="#41B883"/>
  <rect x="12" y="12" width="8" height="1" fill="#35495E"/>
  <rect x="20" y="12" width="7" height="1" fill="#41B883"/>
  <rect x="6" y="13" width="7" height="1" fill="#41B883"/>
  <rect x="13" y="13" width="6" height="1" fill="#35495E"/>
  <rect x="19" y="13" width="7" height="1" fill="#41B883"/>
  <rect x="6" y="14" width="7" height="1" fill="#41B883"/>
  <rect x="13" y="14" width="6" height="1" fill="#35495E"/>
  <rect x="19" y="14" width="7" height="1" fill="#41B883"/>
  <rect x="7" y="15" width="7" height="1" fill="#41B883"/>
  <rect x="14" y="15" width="4" height="1" fill="#35495E"/>
  <rect x="18" y="15" width="7" height="1" fill="#41B883"/>
  <rect x="8" y="16" width="7" height="1" fill="#41B883"/>
  <rect x="15" y="16" width="2" height="1" fill="#35495E"/>
  <rect x="17" y="16" width="7" height="1" fill="#41B883"/>
  <rect x="8" y="17" width="7" height="1" fill="#41B883"/>
  <rect x="15" y="17" width="2" height="1" fill="#35495E"/>
  <rect x="17" y="17" width="7" height="1" fill="#41B883"/>
  <rect x="9" y="18" width="14" height="1" fill="#41B883"/>
  <rect x="9" y="19" width="14" height="1" fill="#41B883"/>
  <rect x="10" y="20" width="12" height="1" fill="#41B883"/>
  <rect x="10" y="21" width="12" height="1" fill="#41B883"/>
  <rect x="11" y="22" width="10" height="1" fill="#41B883"/>
  <rect x="12" y="23" width="8" height="1" fill="#41B883"/>
  <rect x="12" y="24" width="8" height="1" fill="#41B883"/>
  <rect x="13" y="25" width="6" height="1" fill="#41B883"/>
  <rect x="13" y="26" width="6" height="1" fill="#41B883"/>
  <rect x="14" y="27" width="4" height="1" fill="#41B883"/>
  <rect x="14" y="28" width="3" height="1" fill="#41B883"/>
  <rect x="17" y="28" width="1" height="1" fill="#41B783"/>
  <rect x="15" y="29" width="2" height="1" fill="#41B883"/>
  </svg>
);

VueColor.displayName = "VueColor";
