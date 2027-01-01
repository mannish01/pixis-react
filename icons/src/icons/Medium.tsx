import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Medium = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="6" y="7" width="6" height="1"/>
  <rect x="23" y="7" width="1" height="1"/>
  <rect x="4" y="8" width="10" height="1"/>
  <rect x="21" y="8" width="5" height="1"/>
  <rect x="30" y="8" width="1" height="1"/>
  <rect x="3" y="9" width="12" height="1"/>
  <rect x="21" y="9" width="5" height="1"/>
  <rect x="30" y="9" width="1" height="1"/>
  <rect x="2" y="10" width="14" height="1"/>
  <rect x="20" y="10" width="7" height="1"/>
  <rect x="29" y="10" width="3" height="1"/>
  <rect x="1" y="11" width="16" height="1"/>
  <rect x="20" y="11" width="7" height="1"/>
  <rect x="29" y="11" width="3" height="1"/>
  <rect x="1" y="12" width="16" height="1"/>
  <rect x="19" y="12" width="9" height="1"/>
  <rect x="29" y="12" width="3" height="1"/>
  <rect x="0" y="13" width="18" height="1"/>
  <rect x="19" y="13" width="9" height="1"/>
  <rect x="29" y="13" width="3" height="1"/>
  <rect x="0" y="14" width="18" height="1"/>
  <rect x="19" y="14" width="9" height="1"/>
  <rect x="29" y="14" width="3" height="1"/>
  <rect x="0" y="15" width="18" height="1"/>
  <rect x="19" y="15" width="9" height="1"/>
  <rect x="29" y="15" width="3" height="1"/>
  <rect x="0" y="16" width="18" height="1"/>
  <rect x="19" y="16" width="9" height="1"/>
  <rect x="29" y="16" width="3" height="1"/>
  <rect x="0" y="17" width="18" height="1"/>
  <rect x="19" y="17" width="9" height="1"/>
  <rect x="29" y="17" width="3" height="1"/>
  <rect x="0" y="18" width="18" height="1"/>
  <rect x="19" y="18" width="9" height="1"/>
  <rect x="29" y="18" width="3" height="1"/>
  <rect x="1" y="19" width="16" height="1"/>
  <rect x="19" y="19" width="9" height="1"/>
  <rect x="29" y="19" width="3" height="1"/>
  <rect x="1" y="20" width="16" height="1"/>
  <rect x="20" y="20" width="7" height="1"/>
  <rect x="29" y="20" width="3" height="1"/>
  <rect x="2" y="21" width="14" height="1"/>
  <rect x="20" y="21" width="7" height="1"/>
  <rect x="29" y="21" width="3" height="1"/>
  <rect x="3" y="22" width="12" height="1"/>
  <rect x="21" y="22" width="5" height="1"/>
  <rect x="30" y="22" width="1" height="1"/>
  <rect x="4" y="23" width="10" height="1"/>
  <rect x="21" y="23" width="5" height="1"/>
  <rect x="30" y="23" width="1" height="1"/>
  <rect x="6" y="24" width="6" height="1"/>
  <rect x="23" y="24" width="1" height="1"/>
  </svg>
);

Medium.displayName = "Medium";
