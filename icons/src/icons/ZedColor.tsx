import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const ZedColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="0" width="32" height="1" fill="#000000"/>
  <rect x="0" y="1" width="32" height="1" fill="#000000"/>
  <rect x="0" y="2" width="3" height="1" fill="#000000"/>
  <rect x="27" y="2" width="5" height="1" fill="#000000"/>
  <rect x="0" y="3" width="2" height="1" fill="#000000"/>
  <rect x="26" y="3" width="5" height="1" fill="#000000"/>
  <rect x="0" y="4" width="2" height="1" fill="#000000"/>
  <rect x="25" y="4" width="5" height="1" fill="#000000"/>
  <rect x="0" y="5" width="2" height="1" fill="#000000"/>
  <rect x="6" y="5" width="23" height="1" fill="#000000"/>
  <rect x="0" y="6" width="2" height="1" fill="#000000"/>
  <rect x="5" y="6" width="23" height="1" fill="#000000"/>
  <rect x="0" y="7" width="2" height="1" fill="#000000"/>
  <rect x="5" y="7" width="22" height="1" fill="#000000"/>
  <rect x="30" y="7" width="2" height="1" fill="#000000"/>
  <rect x="0" y="8" width="2" height="1" fill="#000000"/>
  <rect x="5" y="8" width="3" height="1" fill="#000000"/>
  <rect x="21" y="8" width="5" height="1" fill="#000000"/>
  <rect x="30" y="8" width="2" height="1" fill="#000000"/>
  <rect x="0" y="9" width="2" height="1" fill="#000000"/>
  <rect x="5" y="9" width="3" height="1" fill="#000000"/>
  <rect x="20" y="9" width="5" height="1" fill="#000000"/>
  <rect x="30" y="9" width="2" height="1" fill="#000000"/>
  <rect x="0" y="10" width="2" height="1" fill="#000000"/>
  <rect x="5" y="10" width="3" height="1" fill="#000000"/>
  <rect x="19" y="10" width="5" height="1" fill="#000000"/>
  <rect x="30" y="10" width="2" height="1" fill="#000000"/>
  <rect x="0" y="11" width="2" height="1" fill="#000000"/>
  <rect x="5" y="11" width="3" height="1" fill="#000000"/>
  <rect x="11" y="11" width="12" height="1" fill="#000000"/>
  <rect x="30" y="11" width="2" height="1" fill="#000000"/>
  <rect x="0" y="12" width="2" height="1" fill="#000000"/>
  <rect x="5" y="12" width="3" height="1" fill="#000000"/>
  <rect x="11" y="12" width="11" height="1" fill="#000000"/>
  <rect x="24" y="12" width="3" height="1" fill="#000000"/>
  <rect x="30" y="12" width="2" height="1" fill="#000000"/>
  <rect x="0" y="13" width="2" height="1" fill="#000000"/>
  <rect x="5" y="13" width="3" height="1" fill="#000000"/>
  <rect x="11" y="13" width="2" height="1" fill="#000000"/>
  <rect x="16" y="13" width="5" height="1" fill="#000000"/>
  <rect x="24" y="13" width="3" height="1" fill="#000000"/>
  <rect x="30" y="13" width="2" height="1" fill="#000000"/>
  <rect x="0" y="14" width="2" height="1" fill="#000000"/>
  <rect x="5" y="14" width="3" height="1" fill="#000000"/>
  <rect x="11" y="14" width="2" height="1" fill="#000000"/>
  <rect x="15" y="14" width="5" height="1" fill="#000000"/>
  <rect x="24" y="14" width="3" height="1" fill="#000000"/>
  <rect x="30" y="14" width="2" height="1" fill="#000000"/>
  <rect x="0" y="15" width="2" height="1" fill="#000000"/>
  <rect x="5" y="15" width="3" height="1" fill="#000000"/>
  <rect x="14" y="15" width="5" height="1" fill="#000000"/>
  <rect x="24" y="15" width="3" height="1" fill="#000000"/>
  <rect x="30" y="15" width="2" height="1" fill="#000000"/>
  <rect x="0" y="16" width="2" height="1" fill="#000000"/>
  <rect x="5" y="16" width="3" height="1" fill="#000000"/>
  <rect x="13" y="16" width="5" height="1" fill="#000000"/>
  <rect x="24" y="16" width="3" height="1" fill="#000000"/>
  <rect x="30" y="16" width="2" height="1" fill="#000000"/>
  <rect x="0" y="17" width="2" height="1" fill="#000000"/>
  <rect x="5" y="17" width="3" height="1" fill="#000000"/>
  <rect x="12" y="17" width="5" height="1" fill="#000000"/>
  <rect x="19" y="17" width="2" height="1" fill="#000000"/>
  <rect x="24" y="17" width="3" height="1" fill="#000000"/>
  <rect x="30" y="17" width="2" height="1" fill="#000000"/>
  <rect x="0" y="18" width="2" height="1" fill="#000000"/>
  <rect x="5" y="18" width="3" height="1" fill="#000000"/>
  <rect x="11" y="18" width="5" height="1" fill="#000000"/>
  <rect x="19" y="18" width="2" height="1" fill="#000000"/>
  <rect x="24" y="18" width="3" height="1" fill="#000000"/>
  <rect x="30" y="18" width="2" height="1" fill="#000000"/>
  <rect x="0" y="19" width="2" height="1" fill="#000000"/>
  <rect x="5" y="19" width="3" height="1" fill="#000000"/>
  <rect x="10" y="19" width="11" height="1" fill="#000000"/>
  <rect x="24" y="19" width="3" height="1" fill="#000000"/>
  <rect x="30" y="19" width="2" height="1" fill="#000000"/>
  <rect x="0" y="20" width="2" height="1" fill="#000000"/>
  <rect x="9" y="20" width="12" height="1" fill="#000000"/>
  <rect x="24" y="20" width="3" height="1" fill="#000000"/>
  <rect x="30" y="20" width="2" height="1" fill="#000000"/>
  <rect x="0" y="21" width="2" height="1" fill="#000000"/>
  <rect x="8" y="21" width="12" height="1" fill="#000000"/>
  <rect x="24" y="21" width="3" height="1" fill="#000000"/>
  <rect x="30" y="21" width="2" height="1" fill="#000000"/>
  <rect x="0" y="22" width="2" height="1" fill="#000000"/>
  <rect x="7" y="22" width="5" height="1" fill="#000000"/>
  <rect x="24" y="22" width="3" height="1" fill="#000000"/>
  <rect x="30" y="22" width="2" height="1" fill="#000000"/>
  <rect x="0" y="23" width="2" height="1" fill="#000000"/>
  <rect x="6" y="23" width="5" height="1" fill="#000000"/>
  <rect x="24" y="23" width="3" height="1" fill="#000000"/>
  <rect x="30" y="23" width="2" height="1" fill="#000000"/>
  <rect x="0" y="24" width="2" height="1" fill="#000000"/>
  <rect x="5" y="24" width="22" height="1" fill="#000000"/>
  <rect x="30" y="24" width="2" height="1" fill="#000000"/>
  <rect x="4" y="25" width="23" height="1" fill="#000000"/>
  <rect x="30" y="25" width="2" height="1" fill="#000000"/>
  <rect x="3" y="26" width="23" height="1" fill="#000000"/>
  <rect x="30" y="26" width="2" height="1" fill="#000000"/>
  <rect x="2" y="27" width="5" height="1" fill="#000000"/>
  <rect x="30" y="27" width="2" height="1" fill="#000000"/>
  <rect x="1" y="28" width="5" height="1" fill="#000000"/>
  <rect x="30" y="28" width="2" height="1" fill="#000000"/>
  <rect x="0" y="29" width="5" height="1" fill="#000000"/>
  <rect x="29" y="29" width="3" height="1" fill="#000000"/>
  <rect x="0" y="30" width="32" height="1" fill="#000000"/>
  <rect x="0" y="31" width="32" height="1" fill="#000000"/>
  </svg>
);

ZedColor.displayName = "ZedColor";
