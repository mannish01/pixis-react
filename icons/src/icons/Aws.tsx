import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Aws = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="5" y="6" width="1" height="1"/>
  <rect x="27" y="6" width="1" height="1"/>
  <rect x="2" y="7" width="6" height="1"/>
  <rect x="10" y="7" width="2" height="1"/>
  <rect x="15" y="7" width="3" height="1"/>
  <rect x="21" y="7" width="2" height="1"/>
  <rect x="25" y="7" width="5" height="1"/>
  <rect x="7" y="8" width="2" height="1"/>
  <rect x="10" y="8" width="2" height="1"/>
  <rect x="15" y="8" width="3" height="1"/>
  <rect x="21" y="8" width="1" height="1"/>
  <rect x="24" y="8" width="2" height="1"/>
  <rect x="7" y="9" width="2" height="1"/>
  <rect x="11" y="9" width="2" height="1"/>
  <rect x="15" y="9" width="3" height="1"/>
  <rect x="20" y="9" width="2" height="1"/>
  <rect x="24" y="9" width="2" height="1"/>
  <rect x="7" y="10" width="2" height="1"/>
  <rect x="11" y="10" width="2" height="1"/>
  <rect x="15" y="10" width="1" height="1"/>
  <rect x="17" y="10" width="1" height="1"/>
  <rect x="20" y="10" width="2" height="1"/>
  <rect x="24" y="10" width="3" height="1"/>
  <rect x="2" y="11" width="7" height="1"/>
  <rect x="11" y="11" width="2" height="1"/>
  <rect x="14" y="11" width="2" height="1"/>
  <rect x="17" y="11" width="2" height="1"/>
  <rect x="20" y="11" width="2" height="1"/>
  <rect x="25" y="11" width="5" height="1"/>
  <rect x="2" y="12" width="2" height="1"/>
  <rect x="7" y="12" width="2" height="1"/>
  <rect x="12" y="12" width="1" height="1"/>
  <rect x="14" y="12" width="2" height="1"/>
  <rect x="17" y="12" width="2" height="1"/>
  <rect x="20" y="12" width="1" height="1"/>
  <rect x="28" y="12" width="2" height="1"/>
  <rect x="1" y="13" width="2" height="1"/>
  <rect x="7" y="13" width="2" height="1"/>
  <rect x="12" y="13" width="3" height="1"/>
  <rect x="18" y="13" width="3" height="1"/>
  <rect x="29" y="13" width="2" height="1"/>
  <rect x="1" y="14" width="3" height="1"/>
  <rect x="6" y="14" width="3" height="1"/>
  <rect x="12" y="14" width="3" height="1"/>
  <rect x="18" y="14" width="3" height="1"/>
  <rect x="28" y="14" width="2" height="1"/>
  <rect x="2" y="15" width="5" height="1"/>
  <rect x="8" y="15" width="1" height="1"/>
  <rect x="13" y="15" width="2" height="1"/>
  <rect x="18" y="15" width="2" height="1"/>
  <rect x="24" y="15" width="6" height="1"/>
  <rect x="28" y="18" width="3" height="1"/>
  <rect x="0" y="19" width="1" height="1"/>
  <rect x="26" y="19" width="6" height="1"/>
  <rect x="1" y="20" width="2" height="1"/>
  <rect x="30" y="20" width="2" height="1"/>
  <rect x="3" y="21" width="3" height="1"/>
  <rect x="27" y="21" width="2" height="1"/>
  <rect x="30" y="21" width="2" height="1"/>
  <rect x="4" y="22" width="5" height="1"/>
  <rect x="23" y="22" width="5" height="1"/>
  <rect x="30" y="22" width="1" height="1"/>
  <rect x="6" y="23" width="20" height="1"/>
  <rect x="30" y="23" width="1" height="1"/>
  <rect x="9" y="24" width="14" height="1"/>
  <rect x="14" y="25" width="4" height="1"/>
  </svg>
);

Aws.displayName = "Aws";
