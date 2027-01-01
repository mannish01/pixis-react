import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const FlaskColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="6" y="0" width="2" height="1" fill="#000000"/>
  <rect x="6" y="1" width="3" height="1" fill="#000000"/>
  <rect x="5" y="2" width="6" height="1" fill="#000000"/>
  <rect x="4" y="3" width="9" height="1" fill="#000000"/>
  <rect x="4" y="4" width="11" height="1" fill="#000000"/>
  <rect x="3" y="5" width="12" height="1" fill="#000000"/>
  <rect x="3" y="6" width="10" height="1" fill="#000000"/>
  <rect x="3" y="7" width="7" height="1" fill="#000000"/>
  <rect x="11" y="7" width="2" height="1" fill="#000000"/>
  <rect x="4" y="8" width="6" height="1" fill="#000000"/>
  <rect x="11" y="8" width="2" height="1" fill="#000000"/>
  <rect x="4" y="9" width="9" height="1" fill="#000000"/>
  <rect x="4" y="10" width="9" height="1" fill="#000000"/>
  <rect x="4" y="11" width="10" height="1" fill="#000000"/>
  <rect x="5" y="12" width="9" height="1" fill="#000000"/>
  <rect x="5" y="13" width="9" height="1" fill="#000000"/>
  <rect x="6" y="14" width="6" height="1" fill="#000000"/>
  <rect x="13" y="14" width="2" height="1" fill="#000000"/>
  <rect x="6" y="15" width="10" height="1" fill="#000000"/>
  <rect x="7" y="16" width="10" height="1" fill="#000000"/>
  <rect x="8" y="17" width="10" height="1" fill="#000000"/>
  <rect x="8" y="18" width="12" height="1" fill="#000000"/>
  <rect x="23" y="18" width="2" height="1" fill="#000000"/>
  <rect x="10" y="19" width="15" height="1" fill="#000000"/>
  <rect x="26" y="19" width="1" height="1" fill="#000000"/>
  <rect x="11" y="20" width="18" height="1" fill="#000000"/>
  <rect x="13" y="21" width="16" height="1" fill="#000000"/>
  <rect x="17" y="22" width="6" height="1" fill="#000000"/>
  <rect x="10" y="23" width="2" height="1" fill="#000000"/>
  <rect x="23" y="23" width="2" height="1" fill="#000000"/>
  <rect x="3" y="24" width="9" height="1" fill="#000000"/>
  <rect x="22" y="24" width="3" height="1" fill="#000000"/>
  <rect x="4" y="25" width="2" height="1" fill="#000000"/>
  <rect x="7" y="25" width="2" height="1" fill="#000000"/>
  <rect x="10" y="25" width="2" height="1" fill="#000000"/>
  <rect x="23" y="25" width="2" height="1" fill="#000000"/>
  <rect x="4" y="26" width="2" height="1" fill="#000000"/>
  <rect x="7" y="26" width="1" height="1" fill="#000000"/>
  <rect x="10" y="26" width="2" height="1" fill="#000000"/>
  <rect x="23" y="26" width="2" height="1" fill="#000000"/>
  <rect x="4" y="27" width="4" height="1" fill="#000000"/>
  <rect x="10" y="27" width="2" height="1" fill="#000000"/>
  <rect x="13" y="27" width="4" height="1" fill="#000000"/>
  <rect x="18" y="27" width="4" height="1" fill="#000000"/>
  <rect x="23" y="27" width="6" height="1" fill="#000000"/>
  <rect x="4" y="28" width="4" height="1" fill="#000000"/>
  <rect x="10" y="28" width="2" height="1" fill="#000000"/>
  <rect x="13" y="28" width="4" height="1" fill="#000000"/>
  <rect x="18" y="28" width="4" height="1" fill="#000000"/>
  <rect x="23" y="28" width="5" height="1" fill="#000000"/>
  <rect x="4" y="29" width="2" height="1" fill="#000000"/>
  <rect x="7" y="29" width="1" height="1" fill="#000000"/>
  <rect x="10" y="29" width="2" height="1" fill="#000000"/>
  <rect x="13" y="29" width="4" height="1" fill="#000000"/>
  <rect x="18" y="29" width="4" height="1" fill="#000000"/>
  <rect x="23" y="29" width="4" height="1" fill="#000000"/>
  <rect x="4" y="30" width="2" height="1" fill="#000000"/>
  <rect x="10" y="30" width="2" height="1" fill="#000000"/>
  <rect x="13" y="30" width="4" height="1" fill="#000000"/>
  <rect x="18" y="30" width="4" height="1" fill="#000000"/>
  <rect x="23" y="30" width="5" height="1" fill="#000000"/>
  <rect x="3" y="31" width="4" height="1" fill="#000000"/>
  <rect x="9" y="31" width="20" height="1" fill="#000000"/>
  </svg>
);

FlaskColor.displayName = "FlaskColor";
