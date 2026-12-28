import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const X = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="1" y="0" width="9" height="1"/>
  <rect x="27" y="0" width="3" height="1"/>
  <rect x="1" y="1" width="10" height="1"/>
  <rect x="27" y="1" width="2" height="1"/>
  <rect x="2" y="2" width="2" height="1"/>
  <rect x="9" y="2" width="2" height="1"/>
  <rect x="26" y="2" width="2" height="1"/>
  <rect x="3" y="3" width="2" height="1"/>
  <rect x="9" y="3" width="3" height="1"/>
  <rect x="25" y="3" width="3" height="1"/>
  <rect x="3" y="4" width="3" height="1"/>
  <rect x="10" y="4" width="3" height="1"/>
  <rect x="24" y="4" width="3" height="1"/>
  <rect x="4" y="5" width="2" height="1"/>
  <rect x="11" y="5" width="2" height="1"/>
  <rect x="23" y="5" width="3" height="1"/>
  <rect x="5" y="6" width="2" height="1"/>
  <rect x="11" y="6" width="3" height="1"/>
  <rect x="22" y="6" width="3" height="1"/>
  <rect x="6" y="7" width="2" height="1"/>
  <rect x="12" y="7" width="3" height="1"/>
  <rect x="21" y="7" width="3" height="1"/>
  <rect x="6" y="8" width="3" height="1"/>
  <rect x="13" y="8" width="3" height="1"/>
  <rect x="21" y="8" width="2" height="1"/>
  <rect x="7" y="9" width="2" height="1"/>
  <rect x="14" y="9" width="2" height="1"/>
  <rect x="20" y="9" width="2" height="1"/>
  <rect x="8" y="10" width="2" height="1"/>
  <rect x="14" y="10" width="3" height="1"/>
  <rect x="19" y="10" width="3" height="1"/>
  <rect x="8" y="11" width="3" height="1"/>
  <rect x="15" y="11" width="6" height="1"/>
  <rect x="9" y="12" width="2" height="1"/>
  <rect x="16" y="12" width="4" height="1"/>
  <rect x="10" y="13" width="2" height="1"/>
  <rect x="16" y="13" width="3" height="1"/>
  <rect x="10" y="14" width="3" height="1"/>
  <rect x="17" y="14" width="3" height="1"/>
  <rect x="11" y="15" width="2" height="1"/>
  <rect x="18" y="15" width="2" height="1"/>
  <rect x="12" y="16" width="2" height="1"/>
  <rect x="18" y="16" width="3" height="1"/>
  <rect x="12" y="17" width="3" height="1"/>
  <rect x="19" y="17" width="3" height="1"/>
  <rect x="12" y="18" width="4" height="1"/>
  <rect x="20" y="18" width="2" height="1"/>
  <rect x="11" y="19" width="5" height="1"/>
  <rect x="21" y="19" width="2" height="1"/>
  <rect x="10" y="20" width="3" height="1"/>
  <rect x="14" y="20" width="3" height="1"/>
  <rect x="21" y="20" width="3" height="1"/>
  <rect x="9" y="21" width="3" height="1"/>
  <rect x="15" y="21" width="3" height="1"/>
  <rect x="22" y="21" width="2" height="1"/>
  <rect x="9" y="22" width="2" height="1"/>
  <rect x="16" y="22" width="2" height="1"/>
  <rect x="23" y="22" width="2" height="1"/>
  <rect x="8" y="23" width="2" height="1"/>
  <rect x="16" y="23" width="3" height="1"/>
  <rect x="23" y="23" width="3" height="1"/>
  <rect x="7" y="24" width="3" height="1"/>
  <rect x="17" y="24" width="3" height="1"/>
  <rect x="24" y="24" width="2" height="1"/>
  <rect x="6" y="25" width="3" height="1"/>
  <rect x="18" y="25" width="2" height="1"/>
  <rect x="25" y="25" width="2" height="1"/>
  <rect x="5" y="26" width="3" height="1"/>
  <rect x="19" y="26" width="2" height="1"/>
  <rect x="25" y="26" width="3" height="1"/>
  <rect x="4" y="27" width="3" height="1"/>
  <rect x="19" y="27" width="3" height="1"/>
  <rect x="26" y="27" width="3" height="1"/>
  <rect x="3" y="28" width="3" height="1"/>
  <rect x="20" y="28" width="3" height="1"/>
  <rect x="27" y="28" width="2" height="1"/>
  <rect x="2" y="29" width="3" height="1"/>
  <rect x="21" y="29" width="2" height="1"/>
  <rect x="28" y="29" width="2" height="1"/>
  <rect x="2" y="30" width="2" height="1"/>
  <rect x="21" y="30" width="10" height="1"/>
  <rect x="1" y="31" width="3" height="1"/>
  <rect x="22" y="31" width="9" height="1"/>
  </svg>
);

X.displayName = "X";
