import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const JavaColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="19" y="0" width="1" height="1" fill="#E76F00"/>
  <rect x="19" y="1" width="2" height="1" fill="#E76F00"/>
  <rect x="19" y="2" width="2" height="1" fill="#E76F00"/>
  <rect x="18" y="3" width="2" height="1" fill="#E76F00"/>
  <rect x="17" y="4" width="3" height="1" fill="#E76F00"/>
  <rect x="16" y="5" width="4" height="1" fill="#E76F00"/>
  <rect x="15" y="6" width="4" height="1" fill="#E76F00"/>
  <rect x="21" y="6" width="3" height="1" fill="#E76F00"/>
  <rect x="14" y="7" width="4" height="1" fill="#E76F00"/>
  <rect x="19" y="7" width="4" height="1" fill="#E76F00"/>
  <rect x="13" y="8" width="8" height="1" fill="#E76F00"/>
  <rect x="12" y="9" width="8" height="1" fill="#E76F00"/>
  <rect x="11" y="10" width="4" height="1" fill="#E76F00"/>
  <rect x="16" y="10" width="3" height="1" fill="#E76F00"/>
  <rect x="11" y="11" width="3" height="1" fill="#E76F00"/>
  <rect x="16" y="11" width="2" height="1" fill="#E76F00"/>
  <rect x="11" y="12" width="3" height="1" fill="#E76F00"/>
  <rect x="16" y="12" width="3" height="1" fill="#E76F00"/>
  <rect x="12" y="13" width="2" height="1" fill="#E76F00"/>
  <rect x="16" y="13" width="4" height="1" fill="#E76F00"/>
  <rect x="12" y="14" width="3" height="1" fill="#E76F00"/>
  <rect x="16" y="14" width="4" height="1" fill="#E76F00"/>
  <rect x="13" y="15" width="3" height="1" fill="#E76F00"/>
  <rect x="17" y="15" width="3" height="1" fill="#E76F00"/>
  <rect x="14" y="16" width="2" height="1" fill="#E76F00"/>
  <rect x="17" y="16" width="3" height="1" fill="#E76F00"/>
  <rect x="9" y="17" width="4" height="1" fill="#5382A1"/>
  <rect x="15" y="17" width="1" height="1" fill="#E76F00"/>
  <rect x="17" y="17" width="3" height="1" fill="#E76F00"/>
  <rect x="23" y="17" width="5" height="1" fill="#5382A1"/>
  <rect x="7" y="18" width="4" height="1" fill="#5382A1"/>
  <rect x="17" y="18" width="2" height="1" fill="#E76F00"/>
  <rect x="21" y="18" width="2" height="1" fill="#5382A1"/>
  <rect x="25" y="18" width="3" height="1" fill="#5382A1"/>
  <rect x="6" y="19" width="17" height="1" fill="#5382A1"/>
  <rect x="26" y="19" width="2" height="1" fill="#5382A1"/>
  <rect x="8" y="20" width="12" height="1" fill="#5382A1"/>
  <rect x="25" y="20" width="1" height="1" fill="#5381A2"/>
  <rect x="26" y="20" width="2" height="1" fill="#5382A1"/>
  <rect x="9" y="21" width="2" height="1" fill="#5382A1"/>
  <rect x="25" y="21" width="3" height="1" fill="#5382A1"/>
  <rect x="9" y="22" width="13" height="1" fill="#5382A1"/>
  <rect x="23" y="22" width="4" height="1" fill="#5382A1"/>
  <rect x="9" y="23" width="16" height="1" fill="#5382A1"/>
  <rect x="11" y="24" width="1" height="1" fill="#5382A1"/>
  <rect x="10" y="25" width="11" height="1" fill="#5382A1"/>
  <rect x="10" y="26" width="12" height="1" fill="#5382A1"/>
  <rect x="5" y="27" width="5" height="1" fill="#5382A1"/>
  <rect x="12" y="27" width="7" height="1" fill="#5382A1"/>
  <rect x="25" y="27" width="2" height="1" fill="#5382A1"/>
  <rect x="4" y="28" width="4" height="1" fill="#5382A1"/>
  <rect x="23" y="28" width="4" height="1" fill="#5382A1"/>
  <rect x="4" y="29" width="24" height="1" fill="#5382A1"/>
  <rect x="7" y="30" width="14" height="1" fill="#5382A1"/>
  <rect x="22" y="30" width="6" height="1" fill="#5382A1"/>
  <rect x="8" y="31" width="18" height="1" fill="#5382A1"/>
  </svg>
);

JavaColor.displayName = "JavaColor";
