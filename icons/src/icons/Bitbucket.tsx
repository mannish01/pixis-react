import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Bitbucket = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="2" width="32" height="1"/>
  <rect x="0" y="3" width="32" height="1"/>
  <rect x="0" y="4" width="32" height="1"/>
  <rect x="0" y="5" width="32" height="1"/>
  <rect x="1" y="6" width="30" height="1"/>
  <rect x="1" y="7" width="30" height="1"/>
  <rect x="1" y="8" width="30" height="1"/>
  <rect x="1" y="9" width="30" height="1"/>
  <rect x="1" y="10" width="30" height="1"/>
  <rect x="1" y="11" width="10" height="1"/>
  <rect x="21" y="11" width="10" height="1"/>
  <rect x="2" y="12" width="9" height="1"/>
  <rect x="21" y="12" width="9" height="1"/>
  <rect x="2" y="13" width="9" height="1"/>
  <rect x="21" y="13" width="9" height="1"/>
  <rect x="2" y="14" width="10" height="1"/>
  <rect x="20" y="14" width="10" height="1"/>
  <rect x="2" y="15" width="10" height="1"/>
  <rect x="20" y="15" width="10" height="1"/>
  <rect x="2" y="16" width="10" height="1"/>
  <rect x="20" y="16" width="10" height="1"/>
  <rect x="2" y="17" width="10" height="1"/>
  <rect x="20" y="17" width="10" height="1"/>
  <rect x="3" y="18" width="9" height="1"/>
  <rect x="20" y="18" width="9" height="1"/>
  <rect x="3" y="19" width="9" height="1"/>
  <rect x="20" y="19" width="9" height="1"/>
  <rect x="3" y="20" width="10" height="1"/>
  <rect x="19" y="20" width="10" height="1"/>
  <rect x="3" y="21" width="26" height="1"/>
  <rect x="3" y="22" width="26" height="1"/>
  <rect x="3" y="23" width="26" height="1"/>
  <rect x="4" y="24" width="24" height="1"/>
  <rect x="4" y="25" width="24" height="1"/>
  <rect x="4" y="26" width="24" height="1"/>
  <rect x="4" y="27" width="24" height="1"/>
  <rect x="4" y="28" width="24" height="1"/>
  <rect x="4" y="29" width="24" height="1"/>
  </svg>
);

Bitbucket.displayName = "Bitbucket";
