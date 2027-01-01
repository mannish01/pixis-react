import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const NvmColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="7" y="10" width="3" height="1" fill="#333333"/>
  <rect x="3" y="11" width="2" height="1" fill="#333333"/>
  <rect x="7" y="11" width="4" height="1" fill="#333333"/>
  <rect x="21" y="11" width="2" height="1" fill="#333333"/>
  <rect x="27" y="11" width="2" height="1" fill="#333333"/>
  <rect x="2" y="12" width="9" height="1" fill="#333333"/>
  <rect x="19" y="12" width="5" height="1" fill="#333333"/>
  <rect x="25" y="12" width="5" height="1" fill="#333333"/>
  <rect x="0" y="13" width="12" height="1" fill="#333333"/>
  <rect x="14" y="13" width="4" height="1" fill="#F4DD4B"/>
  <rect x="18" y="13" width="14" height="1" fill="#333333"/>
  <rect x="0" y="14" width="12" height="1" fill="#333333"/>
  <rect x="14" y="14" width="3" height="1" fill="#F4DD4B"/>
  <rect x="17" y="14" width="15" height="1" fill="#333333"/>
  <rect x="0" y="15" width="13" height="1" fill="#333333"/>
  <rect x="13" y="15" width="4" height="1" fill="#F4DD4B"/>
  <rect x="17" y="15" width="15" height="1" fill="#333333"/>
  <rect x="0" y="16" width="3" height="1" fill="#333333"/>
  <rect x="5" y="16" width="8" height="1" fill="#333333"/>
  <rect x="13" y="16" width="4" height="1" fill="#F4DD4B"/>
  <rect x="17" y="16" width="4" height="1" fill="#333333"/>
  <rect x="23" y="16" width="4" height="1" fill="#333333"/>
  <rect x="28" y="16" width="4" height="1" fill="#333333"/>
  <rect x="0" y="17" width="3" height="1" fill="#333333"/>
  <rect x="5" y="17" width="4" height="1" fill="#333333"/>
  <rect x="10" y="17" width="2" height="1" fill="#333333"/>
  <rect x="12" y="17" width="1" height="1" fill="#000000"/>
  <rect x="13" y="17" width="3" height="1" fill="#F4DD4B"/>
  <rect x="17" y="17" width="4" height="1" fill="#333333"/>
  <rect x="23" y="17" width="4" height="1" fill="#333333"/>
  <rect x="29" y="17" width="3" height="1" fill="#333333"/>
  <rect x="0" y="18" width="3" height="1" fill="#333333"/>
  <rect x="5" y="18" width="4" height="1" fill="#333333"/>
  <rect x="10" y="18" width="2" height="1" fill="#333333"/>
  <rect x="12" y="18" width="4" height="1" fill="#F4DD4B"/>
  <rect x="17" y="18" width="4" height="1" fill="#333333"/>
  <rect x="23" y="18" width="4" height="1" fill="#333333"/>
  <rect x="29" y="18" width="3" height="1" fill="#333333"/>
  <rect x="0" y="19" width="3" height="1" fill="#333333"/>
  <rect x="5" y="19" width="4" height="1" fill="#333333"/>
  <rect x="11" y="19" width="4" height="1" fill="#F4DD4B"/>
  <rect x="17" y="19" width="4" height="1" fill="#333333"/>
  <rect x="23" y="19" width="4" height="1" fill="#333333"/>
  <rect x="29" y="19" width="3" height="1" fill="#333333"/>
  <rect x="0" y="20" width="2" height="1" fill="#333333"/>
  <rect x="7" y="20" width="2" height="1" fill="#333333"/>
  <rect x="12" y="20" width="3" height="1" fill="#F4DD4B"/>
  <rect x="17" y="20" width="2" height="1" fill="#333333"/>
  <rect x="24" y="20" width="3" height="1" fill="#333333"/>
  <rect x="30" y="20" width="2" height="1" fill="#333333"/>
  <rect x="12" y="21" width="2" height="1" fill="#F4DD4B"/>
  </svg>
);

NvmColor.displayName = "NvmColor";
