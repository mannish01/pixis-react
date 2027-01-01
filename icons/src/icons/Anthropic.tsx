import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Anthropic = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="9" y="5" width="5" height="1"/>
  <rect x="19" y="5" width="4" height="1"/>
  <rect x="8" y="6" width="6" height="1"/>
  <rect x="19" y="6" width="5" height="1"/>
  <rect x="8" y="7" width="7" height="1"/>
  <rect x="19" y="7" width="5" height="1"/>
  <rect x="7" y="8" width="8" height="1"/>
  <rect x="20" y="8" width="5" height="1"/>
  <rect x="7" y="9" width="9" height="1"/>
  <rect x="20" y="9" width="5" height="1"/>
  <rect x="7" y="10" width="9" height="1"/>
  <rect x="21" y="10" width="4" height="1"/>
  <rect x="6" y="11" width="5" height="1"/>
  <rect x="12" y="11" width="4" height="1"/>
  <rect x="21" y="11" width="5" height="1"/>
  <rect x="6" y="12" width="5" height="1"/>
  <rect x="12" y="12" width="5" height="1"/>
  <rect x="21" y="12" width="5" height="1"/>
  <rect x="5" y="13" width="5" height="1"/>
  <rect x="12" y="13" width="5" height="1"/>
  <rect x="22" y="13" width="5" height="1"/>
  <rect x="5" y="14" width="5" height="1"/>
  <rect x="13" y="14" width="5" height="1"/>
  <rect x="22" y="14" width="5" height="1"/>
  <rect x="5" y="15" width="4" height="1"/>
  <rect x="13" y="15" width="5" height="1"/>
  <rect x="23" y="15" width="4" height="1"/>
  <rect x="4" y="16" width="5" height="1"/>
  <rect x="14" y="16" width="4" height="1"/>
  <rect x="23" y="16" width="5" height="1"/>
  <rect x="4" y="17" width="5" height="1"/>
  <rect x="14" y="17" width="5" height="1"/>
  <rect x="23" y="17" width="5" height="1"/>
  <rect x="3" y="18" width="16" height="1"/>
  <rect x="24" y="18" width="5" height="1"/>
  <rect x="3" y="19" width="17" height="1"/>
  <rect x="24" y="19" width="5" height="1"/>
  <rect x="3" y="20" width="17" height="1"/>
  <rect x="25" y="20" width="4" height="1"/>
  <rect x="2" y="21" width="18" height="1"/>
  <rect x="25" y="21" width="5" height="1"/>
  <rect x="2" y="22" width="5" height="1"/>
  <rect x="16" y="22" width="5" height="1"/>
  <rect x="25" y="22" width="5" height="1"/>
  <rect x="1" y="23" width="5" height="1"/>
  <rect x="16" y="23" width="5" height="1"/>
  <rect x="26" y="23" width="5" height="1"/>
  <rect x="1" y="24" width="5" height="1"/>
  <rect x="17" y="24" width="5" height="1"/>
  <rect x="26" y="24" width="5" height="1"/>
  <rect x="1" y="25" width="4" height="1"/>
  <rect x="17" y="25" width="5" height="1"/>
  <rect x="27" y="25" width="4" height="1"/>
  <rect x="0" y="26" width="5" height="1"/>
  <rect x="17" y="26" width="5" height="1"/>
  <rect x="27" y="26" width="5" height="1"/>
  </svg>
);

Anthropic.displayName = "Anthropic";
