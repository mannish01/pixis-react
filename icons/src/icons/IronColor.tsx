import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const IronColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="13" y="0" width="6" height="1" fill="#3177BC"/>
  <rect x="11" y="1" width="10" height="1" fill="#3177BC"/>
  <rect x="10" y="2" width="12" height="1" fill="#3177BC"/>
  <rect x="8" y="3" width="16" height="1" fill="#3177BC"/>
  <rect x="6" y="4" width="20" height="1" fill="#3177BC"/>
  <rect x="5" y="5" width="22" height="1" fill="#3177BC"/>
  <rect x="3" y="6" width="26" height="1" fill="#3177BC"/>
  <rect x="2" y="7" width="28" height="1" fill="#3177BC"/>
  <rect x="1" y="8" width="30" height="1" fill="#3177BC"/>
  <rect x="1" y="9" width="30" height="1" fill="#3177BC"/>
  <rect x="1" y="10" width="30" height="1" fill="#3177BC"/>
  <rect x="1" y="11" width="30" height="1" fill="#3177BC"/>
  <rect x="1" y="12" width="30" height="1" fill="#3177BC"/>
  <rect x="1" y="13" width="30" height="1" fill="#3177BC"/>
  <rect x="1" y="14" width="30" height="1" fill="#3177BC"/>
  <rect x="1" y="15" width="30" height="1" fill="#3177BC"/>
  <rect x="1" y="16" width="30" height="1" fill="#3177BC"/>
  <rect x="1" y="17" width="30" height="1" fill="#3177BC"/>
  <rect x="1" y="18" width="30" height="1" fill="#3177BC"/>
  <rect x="1" y="19" width="30" height="1" fill="#3177BC"/>
  <rect x="1" y="20" width="30" height="1" fill="#3177BC"/>
  <rect x="1" y="21" width="30" height="1" fill="#3177BC"/>
  <rect x="1" y="22" width="30" height="1" fill="#3177BC"/>
  <rect x="1" y="23" width="30" height="1" fill="#3177BC"/>
  <rect x="2" y="24" width="28" height="1" fill="#3177BC"/>
  <rect x="3" y="25" width="26" height="1" fill="#3177BC"/>
  <rect x="5" y="26" width="22" height="1" fill="#3177BC"/>
  <rect x="27" y="26" width="1" height="1" fill="#3078BC"/>
  <rect x="6" y="27" width="20" height="1" fill="#3177BC"/>
  <rect x="8" y="28" width="16" height="1" fill="#3177BC"/>
  <rect x="10" y="29" width="12" height="1" fill="#3177BC"/>
  <rect x="11" y="30" width="1" height="1" fill="#3178BB"/>
  <rect x="12" y="30" width="9" height="1" fill="#3177BC"/>
  <rect x="13" y="31" width="6" height="1" fill="#3177BC"/>
  </svg>
);

IronColor.displayName = "IronColor";
