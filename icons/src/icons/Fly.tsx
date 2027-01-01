import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Fly = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="15" y="3" width="1" height="1"/>
  <rect x="18" y="3" width="1" height="1"/>
  <rect x="14" y="4" width="2" height="1"/>
  <rect x="19" y="4" width="1" height="1"/>
  <rect x="13" y="5" width="3" height="1"/>
  <rect x="19" y="5" width="2" height="1"/>
  <rect x="3" y="6" width="6" height="1"/>
  <rect x="13" y="6" width="3" height="1"/>
  <rect x="19" y="6" width="2" height="1"/>
  <rect x="23" y="6" width="6" height="1"/>
  <rect x="2" y="7" width="7" height="1"/>
  <rect x="13" y="7" width="3" height="1"/>
  <rect x="19" y="7" width="3" height="1"/>
  <rect x="23" y="7" width="7" height="1"/>
  <rect x="1" y="8" width="8" height="1"/>
  <rect x="13" y="8" width="3" height="1"/>
  <rect x="19" y="8" width="3" height="1"/>
  <rect x="23" y="8" width="8" height="1"/>
  <rect x="0" y="9" width="9" height="1"/>
  <rect x="13" y="9" width="3" height="1"/>
  <rect x="19" y="9" width="2" height="1"/>
  <rect x="23" y="9" width="9" height="1"/>
  <rect x="0" y="10" width="10" height="1"/>
  <rect x="13" y="10" width="3" height="1"/>
  <rect x="19" y="10" width="2" height="1"/>
  <rect x="22" y="10" width="10" height="1"/>
  <rect x="0" y="11" width="10" height="1"/>
  <rect x="14" y="11" width="2" height="1"/>
  <rect x="19" y="11" width="1" height="1"/>
  <rect x="22" y="11" width="10" height="1"/>
  <rect x="0" y="12" width="11" height="1"/>
  <rect x="14" y="12" width="2" height="1"/>
  <rect x="18" y="12" width="2" height="1"/>
  <rect x="21" y="12" width="11" height="1"/>
  <rect x="0" y="13" width="12" height="1"/>
  <rect x="15" y="13" width="1" height="1"/>
  <rect x="18" y="13" width="1" height="1"/>
  <rect x="20" y="13" width="12" height="1"/>
  <rect x="0" y="14" width="12" height="1"/>
  <rect x="15" y="14" width="1" height="1"/>
  <rect x="20" y="14" width="12" height="1"/>
  <rect x="0" y="15" width="13" height="1"/>
  <rect x="19" y="15" width="13" height="1"/>
  <rect x="0" y="16" width="14" height="1"/>
  <rect x="18" y="16" width="14" height="1"/>
  <rect x="0" y="17" width="15" height="1"/>
  <rect x="17" y="17" width="15" height="1"/>
  <rect x="0" y="18" width="14" height="1"/>
  <rect x="18" y="18" width="14" height="1"/>
  <rect x="0" y="19" width="14" height="1"/>
  <rect x="15" y="19" width="2" height="1"/>
  <rect x="18" y="19" width="14" height="1"/>
  <rect x="0" y="20" width="14" height="1"/>
  <rect x="18" y="20" width="14" height="1"/>
  <rect x="0" y="21" width="15" height="1"/>
  <rect x="17" y="21" width="15" height="1"/>
  <rect x="0" y="22" width="23" height="1"/>
  <rect x="25" y="22" width="7" height="1"/>
  <rect x="0" y="23" width="10" height="1"/>
  <rect x="12" y="23" width="11" height="1"/>
  <rect x="25" y="23" width="7" height="1"/>
  <rect x="0" y="24" width="9" height="1"/>
  <rect x="13" y="24" width="19" height="1"/>
  <rect x="0" y="25" width="8" height="1"/>
  <rect x="14" y="25" width="3" height="1"/>
  <rect x="18" y="25" width="14" height="1"/>
  <rect x="0" y="26" width="7" height="1"/>
  <rect x="20" y="26" width="12" height="1"/>
  <rect x="1" y="27" width="5" height="1"/>
  <rect x="17" y="27" width="2" height="1"/>
  <rect x="21" y="27" width="10" height="1"/>
  <rect x="2" y="28" width="2" height="1"/>
  <rect x="16" y="28" width="4" height="1"/>
  <rect x="22" y="28" width="8" height="1"/>
  <rect x="14" y="29" width="7" height="1"/>
  <rect x="23" y="29" width="6" height="1"/>
  </svg>
);

Fly.displayName = "Fly";
