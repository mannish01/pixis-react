import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const UvColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="0" width="15" height="1" fill="#DE5FE9"/>
  <rect x="17" y="0" width="15" height="1" fill="#DE5FE9"/>
  <rect x="0" y="1" width="15" height="1" fill="#DE5FE9"/>
  <rect x="17" y="1" width="15" height="1" fill="#DE5FE9"/>
  <rect x="0" y="2" width="15" height="1" fill="#DE5FE9"/>
  <rect x="17" y="2" width="15" height="1" fill="#DE5FE9"/>
  <rect x="0" y="3" width="15" height="1" fill="#DE5FE9"/>
  <rect x="17" y="3" width="15" height="1" fill="#DE5FE9"/>
  <rect x="0" y="4" width="15" height="1" fill="#DE5FE9"/>
  <rect x="17" y="4" width="15" height="1" fill="#DE5FE9"/>
  <rect x="0" y="5" width="15" height="1" fill="#DE5FE9"/>
  <rect x="17" y="5" width="15" height="1" fill="#DE5FE9"/>
  <rect x="0" y="6" width="15" height="1" fill="#DE5FE9"/>
  <rect x="17" y="6" width="15" height="1" fill="#DE5FE9"/>
  <rect x="0" y="7" width="15" height="1" fill="#DE5FE9"/>
  <rect x="17" y="7" width="15" height="1" fill="#DE5FE9"/>
  <rect x="0" y="8" width="15" height="1" fill="#DE5FE9"/>
  <rect x="17" y="8" width="15" height="1" fill="#DE5FE9"/>
  <rect x="0" y="9" width="15" height="1" fill="#DE5FE9"/>
  <rect x="17" y="9" width="15" height="1" fill="#DE5FE9"/>
  <rect x="0" y="10" width="15" height="1" fill="#DE5FE9"/>
  <rect x="17" y="10" width="15" height="1" fill="#DE5FE9"/>
  <rect x="0" y="11" width="15" height="1" fill="#DE5FE9"/>
  <rect x="17" y="11" width="15" height="1" fill="#DE5FE9"/>
  <rect x="0" y="12" width="15" height="1" fill="#DE5FE9"/>
  <rect x="17" y="12" width="15" height="1" fill="#DE5FE9"/>
  <rect x="0" y="13" width="15" height="1" fill="#DE5FE9"/>
  <rect x="17" y="13" width="15" height="1" fill="#DE5FE9"/>
  <rect x="0" y="14" width="15" height="1" fill="#DE5FE9"/>
  <rect x="17" y="14" width="15" height="1" fill="#DE5FE9"/>
  <rect x="0" y="15" width="15" height="1" fill="#DE5FE9"/>
  <rect x="17" y="15" width="15" height="1" fill="#DE5FE9"/>
  <rect x="0" y="16" width="15" height="1" fill="#DE5FE9"/>
  <rect x="17" y="16" width="15" height="1" fill="#DE5FE9"/>
  <rect x="0" y="17" width="15" height="1" fill="#DE5FE9"/>
  <rect x="17" y="17" width="15" height="1" fill="#DE5FE9"/>
  <rect x="0" y="18" width="15" height="1" fill="#DE5FE9"/>
  <rect x="17" y="18" width="15" height="1" fill="#DE5FE9"/>
  <rect x="0" y="19" width="15" height="1" fill="#DE5FE9"/>
  <rect x="17" y="19" width="15" height="1" fill="#DE5FE9"/>
  <rect x="0" y="20" width="32" height="1" fill="#DE5FE9"/>
  <rect x="0" y="21" width="32" height="1" fill="#DE5FE9"/>
  <rect x="0" y="22" width="32" height="1" fill="#DE5FE9"/>
  <rect x="0" y="23" width="32" height="1" fill="#DE5FE9"/>
  <rect x="0" y="24" width="32" height="1" fill="#DE5FE9"/>
  <rect x="0" y="25" width="32" height="1" fill="#DE5FE9"/>
  <rect x="0" y="26" width="32" height="1" fill="#DE5FE9"/>
  <rect x="0" y="27" width="32" height="1" fill="#DE5FE9"/>
  <rect x="0" y="28" width="32" height="1" fill="#DE5FE9"/>
  <rect x="0" y="29" width="28" height="1" fill="#DE5FE9"/>
  <rect x="29" y="29" width="3" height="1" fill="#DE5FE9"/>
  <rect x="0" y="30" width="28" height="1" fill="#DE5FE9"/>
  <rect x="29" y="30" width="3" height="1" fill="#DE5FE9"/>
  <rect x="1" y="31" width="26" height="1" fill="#DE5FE9"/>
  <rect x="29" y="31" width="3" height="1" fill="#DE5FE9"/>
  </svg>
);

UvColor.displayName = "UvColor";
