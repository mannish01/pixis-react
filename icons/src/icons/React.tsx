import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const React = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="8" y="2" width="4" height="1"/>
  <rect x="20" y="2" width="4" height="1"/>
  <rect x="7" y="3" width="2" height="1"/>
  <rect x="11" y="3" width="3" height="1"/>
  <rect x="18" y="3" width="3" height="1"/>
  <rect x="23" y="3" width="2" height="1"/>
  <rect x="6" y="4" width="2" height="1"/>
  <rect x="13" y="4" width="2" height="1"/>
  <rect x="17" y="4" width="2" height="1"/>
  <rect x="24" y="4" width="2" height="1"/>
  <rect x="6" y="5" width="2" height="1"/>
  <rect x="14" y="5" width="4" height="1"/>
  <rect x="24" y="5" width="2" height="1"/>
  <rect x="6" y="6" width="2" height="1"/>
  <rect x="15" y="6" width="2" height="1"/>
  <rect x="24" y="6" width="2" height="1"/>
  <rect x="6" y="7" width="2" height="1"/>
  <rect x="14" y="7" width="4" height="1"/>
  <rect x="24" y="7" width="2" height="1"/>
  <rect x="6" y="8" width="2" height="1"/>
  <rect x="13" y="8" width="2" height="1"/>
  <rect x="17" y="8" width="2" height="1"/>
  <rect x="24" y="8" width="2" height="1"/>
  <rect x="6" y="9" width="2" height="1"/>
  <rect x="12" y="9" width="8" height="1"/>
  <rect x="24" y="9" width="1" height="1"/>
  <rect x="6" y="10" width="19" height="1"/>
  <rect x="4" y="11" width="5" height="1"/>
  <rect x="11" y="11" width="2" height="1"/>
  <rect x="19" y="11" width="2" height="1"/>
  <rect x="23" y="11" width="5" height="1"/>
  <rect x="3" y="12" width="3" height="1"/>
  <rect x="7" y="12" width="2" height="1"/>
  <rect x="10" y="12" width="2" height="1"/>
  <rect x="20" y="12" width="2" height="1"/>
  <rect x="23" y="12" width="2" height="1"/>
  <rect x="26" y="12" width="3" height="1"/>
  <rect x="1" y="13" width="3" height="1"/>
  <rect x="8" y="13" width="1" height="1"/>
  <rect x="10" y="13" width="1" height="1"/>
  <rect x="14" y="13" width="4" height="1"/>
  <rect x="21" y="13" width="1" height="1"/>
  <rect x="23" y="13" width="1" height="1"/>
  <rect x="28" y="13" width="3" height="1"/>
  <rect x="0" y="14" width="2" height="1"/>
  <rect x="8" y="14" width="3" height="1"/>
  <rect x="13" y="14" width="6" height="1"/>
  <rect x="21" y="14" width="3" height="1"/>
  <rect x="30" y="14" width="2" height="1"/>
  <rect x="0" y="15" width="2" height="1"/>
  <rect x="8" y="15" width="2" height="1"/>
  <rect x="13" y="15" width="6" height="1"/>
  <rect x="22" y="15" width="2" height="1"/>
  <rect x="30" y="15" width="2" height="1"/>
  <rect x="0" y="16" width="2" height="1"/>
  <rect x="8" y="16" width="2" height="1"/>
  <rect x="13" y="16" width="6" height="1"/>
  <rect x="22" y="16" width="2" height="1"/>
  <rect x="30" y="16" width="2" height="1"/>
  <rect x="0" y="17" width="2" height="1"/>
  <rect x="8" y="17" width="3" height="1"/>
  <rect x="13" y="17" width="6" height="1"/>
  <rect x="21" y="17" width="3" height="1"/>
  <rect x="30" y="17" width="2" height="1"/>
  <rect x="1" y="18" width="3" height="1"/>
  <rect x="8" y="18" width="1" height="1"/>
  <rect x="10" y="18" width="1" height="1"/>
  <rect x="14" y="18" width="4" height="1"/>
  <rect x="21" y="18" width="1" height="1"/>
  <rect x="23" y="18" width="1" height="1"/>
  <rect x="28" y="18" width="3" height="1"/>
  <rect x="3" y="19" width="3" height="1"/>
  <rect x="7" y="19" width="2" height="1"/>
  <rect x="10" y="19" width="2" height="1"/>
  <rect x="20" y="19" width="2" height="1"/>
  <rect x="23" y="19" width="2" height="1"/>
  <rect x="26" y="19" width="3" height="1"/>
  <rect x="4" y="20" width="5" height="1"/>
  <rect x="11" y="20" width="2" height="1"/>
  <rect x="19" y="20" width="2" height="1"/>
  <rect x="23" y="20" width="5" height="1"/>
  <rect x="6" y="21" width="20" height="1"/>
  <rect x="7" y="22" width="1" height="1"/>
  <rect x="12" y="22" width="8" height="1"/>
  <rect x="24" y="22" width="2" height="1"/>
  <rect x="6" y="23" width="2" height="1"/>
  <rect x="13" y="23" width="2" height="1"/>
  <rect x="17" y="23" width="2" height="1"/>
  <rect x="24" y="23" width="2" height="1"/>
  <rect x="6" y="24" width="2" height="1"/>
  <rect x="14" y="24" width="4" height="1"/>
  <rect x="24" y="24" width="2" height="1"/>
  <rect x="6" y="25" width="2" height="1"/>
  <rect x="15" y="25" width="2" height="1"/>
  <rect x="24" y="25" width="2" height="1"/>
  <rect x="6" y="26" width="2" height="1"/>
  <rect x="14" y="26" width="4" height="1"/>
  <rect x="24" y="26" width="2" height="1"/>
  <rect x="6" y="27" width="2" height="1"/>
  <rect x="13" y="27" width="2" height="1"/>
  <rect x="17" y="27" width="2" height="1"/>
  <rect x="24" y="27" width="2" height="1"/>
  <rect x="7" y="28" width="2" height="1"/>
  <rect x="11" y="28" width="3" height="1"/>
  <rect x="18" y="28" width="3" height="1"/>
  <rect x="23" y="28" width="2" height="1"/>
  <rect x="8" y="29" width="4" height="1"/>
  <rect x="20" y="29" width="4" height="1"/>
  </svg>
);

React.displayName = "React";
