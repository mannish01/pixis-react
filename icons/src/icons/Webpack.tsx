import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Webpack = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="13" y="1" width="2" height="1"/>
  <rect x="17" y="1" width="2" height="1"/>
  <rect x="11" y="2" width="4" height="1"/>
  <rect x="17" y="2" width="4" height="1"/>
  <rect x="9" y="3" width="6" height="1"/>
  <rect x="17" y="3" width="6" height="1"/>
  <rect x="7" y="4" width="8" height="1"/>
  <rect x="17" y="4" width="8" height="1"/>
  <rect x="6" y="5" width="9" height="1"/>
  <rect x="17" y="5" width="9" height="1"/>
  <rect x="4" y="6" width="10" height="1"/>
  <rect x="18" y="6" width="10" height="1"/>
  <rect x="3" y="7" width="9" height="1"/>
  <rect x="14" y="7" width="4" height="1"/>
  <rect x="20" y="7" width="9" height="1"/>
  <rect x="4" y="8" width="6" height="1"/>
  <rect x="12" y="8" width="8" height="1"/>
  <rect x="22" y="8" width="6" height="1"/>
  <rect x="2" y="9" width="1" height="1"/>
  <rect x="6" y="9" width="2" height="1"/>
  <rect x="11" y="9" width="10" height="1"/>
  <rect x="24" y="9" width="2" height="1"/>
  <rect x="29" y="9" width="1" height="1"/>
  <rect x="2" y="10" width="3" height="1"/>
  <rect x="9" y="10" width="14" height="1"/>
  <rect x="27" y="10" width="3" height="1"/>
  <rect x="2" y="11" width="4" height="1"/>
  <rect x="9" y="11" width="14" height="1"/>
  <rect x="26" y="11" width="4" height="1"/>
  <rect x="2" y="12" width="4" height="1"/>
  <rect x="7" y="12" width="1" height="1"/>
  <rect x="11" y="12" width="10" height="1"/>
  <rect x="24" y="12" width="1" height="1"/>
  <rect x="26" y="12" width="4" height="1"/>
  <rect x="2" y="13" width="4" height="1"/>
  <rect x="7" y="13" width="3" height="1"/>
  <rect x="12" y="13" width="8" height="1"/>
  <rect x="22" y="13" width="3" height="1"/>
  <rect x="26" y="13" width="4" height="1"/>
  <rect x="2" y="14" width="4" height="1"/>
  <rect x="7" y="14" width="5" height="1"/>
  <rect x="14" y="14" width="4" height="1"/>
  <rect x="20" y="14" width="5" height="1"/>
  <rect x="26" y="14" width="4" height="1"/>
  <rect x="2" y="15" width="4" height="1"/>
  <rect x="7" y="15" width="7" height="1"/>
  <rect x="18" y="15" width="7" height="1"/>
  <rect x="26" y="15" width="4" height="1"/>
  <rect x="2" y="16" width="4" height="1"/>
  <rect x="7" y="16" width="8" height="1"/>
  <rect x="17" y="16" width="8" height="1"/>
  <rect x="26" y="16" width="4" height="1"/>
  <rect x="2" y="17" width="4" height="1"/>
  <rect x="7" y="17" width="8" height="1"/>
  <rect x="17" y="17" width="8" height="1"/>
  <rect x="26" y="17" width="4" height="1"/>
  <rect x="2" y="18" width="4" height="1"/>
  <rect x="7" y="18" width="8" height="1"/>
  <rect x="17" y="18" width="8" height="1"/>
  <rect x="26" y="18" width="4" height="1"/>
  <rect x="2" y="19" width="4" height="1"/>
  <rect x="7" y="19" width="8" height="1"/>
  <rect x="17" y="19" width="8" height="1"/>
  <rect x="26" y="19" width="4" height="1"/>
  <rect x="2" y="20" width="4" height="1"/>
  <rect x="8" y="20" width="7" height="1"/>
  <rect x="17" y="20" width="7" height="1"/>
  <rect x="26" y="20" width="4" height="1"/>
  <rect x="2" y="21" width="4" height="1"/>
  <rect x="9" y="21" width="6" height="1"/>
  <rect x="17" y="21" width="6" height="1"/>
  <rect x="26" y="21" width="4" height="1"/>
  <rect x="2" y="22" width="2" height="1"/>
  <rect x="6" y="22" width="3" height="1"/>
  <rect x="11" y="22" width="4" height="1"/>
  <rect x="17" y="22" width="4" height="1"/>
  <rect x="23" y="22" width="3" height="1"/>
  <rect x="28" y="22" width="2" height="1"/>
  <rect x="4" y="23" width="6" height="1"/>
  <rect x="13" y="23" width="2" height="1"/>
  <rect x="17" y="23" width="2" height="1"/>
  <rect x="22" y="23" width="6" height="1"/>
  <rect x="3" y="24" width="9" height="1"/>
  <rect x="20" y="24" width="9" height="1"/>
  <rect x="4" y="25" width="10" height="1"/>
  <rect x="18" y="25" width="10" height="1"/>
  <rect x="6" y="26" width="9" height="1"/>
  <rect x="17" y="26" width="9" height="1"/>
  <rect x="7" y="27" width="8" height="1"/>
  <rect x="17" y="27" width="8" height="1"/>
  <rect x="9" y="28" width="6" height="1"/>
  <rect x="17" y="28" width="6" height="1"/>
  <rect x="11" y="29" width="4" height="1"/>
  <rect x="17" y="29" width="4" height="1"/>
  <rect x="13" y="30" width="2" height="1"/>
  <rect x="17" y="30" width="2" height="1"/>
  </svg>
);

Webpack.displayName = "Webpack";
