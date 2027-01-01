import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Metagpt = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="14" y="1" width="3" height="1"/>
  <rect x="12" y="2" width="8" height="1"/>
  <rect x="11" y="3" width="10" height="1"/>
  <rect x="10" y="4" width="12" height="1"/>
  <rect x="10" y="5" width="3" height="1"/>
  <rect x="18" y="5" width="4" height="1"/>
  <rect x="9" y="6" width="4" height="1"/>
  <rect x="19" y="6" width="4" height="1"/>
  <rect x="9" y="7" width="3" height="1"/>
  <rect x="20" y="7" width="3" height="1"/>
  <rect x="20" y="8" width="3" height="1"/>
  <rect x="4" y="9" width="8" height="1"/>
  <rect x="20" y="9" width="3" height="1"/>
  <rect x="24" y="9" width="4" height="1"/>
  <rect x="3" y="10" width="10" height="1"/>
  <rect x="19" y="10" width="4" height="1"/>
  <rect x="24" y="10" width="5" height="1"/>
  <rect x="2" y="11" width="10" height="1"/>
  <rect x="13" y="11" width="2" height="1"/>
  <rect x="17" y="11" width="13" height="1"/>
  <rect x="1" y="12" width="6" height="1"/>
  <rect x="9" y="12" width="4" height="1"/>
  <rect x="14" y="12" width="2" height="1"/>
  <rect x="17" y="12" width="14" height="1"/>
  <rect x="0" y="13" width="5" height="1"/>
  <rect x="11" y="13" width="3" height="1"/>
  <rect x="15" y="13" width="1" height="1"/>
  <rect x="18" y="13" width="4" height="1"/>
  <rect x="27" y="13" width="5" height="1"/>
  <rect x="0" y="14" width="4" height="1"/>
  <rect x="13" y="14" width="4" height="1"/>
  <rect x="19" y="14" width="3" height="1"/>
  <rect x="28" y="14" width="4" height="1"/>
  <rect x="0" y="15" width="4" height="1"/>
  <rect x="13" y="15" width="2" height="1"/>
  <rect x="16" y="15" width="2" height="1"/>
  <rect x="20" y="15" width="1" height="1"/>
  <rect x="28" y="15" width="4" height="1"/>
  <rect x="0" y="16" width="4" height="1"/>
  <rect x="11" y="16" width="1" height="1"/>
  <rect x="14" y="16" width="2" height="1"/>
  <rect x="17" y="16" width="2" height="1"/>
  <rect x="28" y="16" width="4" height="1"/>
  <rect x="0" y="17" width="4" height="1"/>
  <rect x="10" y="17" width="3" height="1"/>
  <rect x="15" y="17" width="4" height="1"/>
  <rect x="28" y="17" width="4" height="1"/>
  <rect x="0" y="18" width="5" height="1"/>
  <rect x="10" y="18" width="4" height="1"/>
  <rect x="16" y="18" width="1" height="1"/>
  <rect x="18" y="18" width="3" height="1"/>
  <rect x="27" y="18" width="4" height="1"/>
  <rect x="1" y="19" width="13" height="1"/>
  <rect x="16" y="19" width="2" height="1"/>
  <rect x="19" y="19" width="4" height="1"/>
  <rect x="25" y="19" width="6" height="1"/>
  <rect x="2" y="20" width="13" height="1"/>
  <rect x="17" y="20" width="2" height="1"/>
  <rect x="20" y="20" width="10" height="1"/>
  <rect x="3" y="21" width="5" height="1"/>
  <rect x="9" y="21" width="4" height="1"/>
  <rect x="19" y="21" width="10" height="1"/>
  <rect x="4" y="22" width="4" height="1"/>
  <rect x="9" y="22" width="3" height="1"/>
  <rect x="20" y="22" width="8" height="1"/>
  <rect x="9" y="23" width="3" height="1"/>
  <rect x="20" y="23" width="1" height="1"/>
  <rect x="9" y="24" width="3" height="1"/>
  <rect x="20" y="24" width="3" height="1"/>
  <rect x="9" y="25" width="4" height="1"/>
  <rect x="19" y="25" width="4" height="1"/>
  <rect x="10" y="26" width="4" height="1"/>
  <rect x="18" y="26" width="4" height="1"/>
  <rect x="10" y="27" width="12" height="1"/>
  <rect x="11" y="28" width="10" height="1"/>
  <rect x="12" y="29" width="8" height="1"/>
  <rect x="15" y="30" width="2" height="1"/>
  </svg>
);

Metagpt.displayName = "Metagpt";
