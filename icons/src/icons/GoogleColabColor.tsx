import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const GoogleColabColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="6" y="6" width="6" height="1" fill="#F9AB00"/>
  <rect x="20" y="6" width="6" height="1" fill="#F9AB00"/>
  <rect x="4" y="7" width="11" height="1" fill="#F9AB00"/>
  <rect x="17" y="7" width="11" height="1" fill="#F9AB00"/>
  <rect x="3" y="8" width="26" height="1" fill="#F9AB00"/>
  <rect x="2" y="9" width="1" height="1" fill="#E8710A"/>
  <rect x="3" y="9" width="26" height="1" fill="#F9AB00"/>
  <rect x="29" y="9" width="1" height="1" fill="#E8710A"/>
  <rect x="1" y="10" width="3" height="1" fill="#E8710A"/>
  <rect x="4" y="10" width="24" height="1" fill="#F9AB00"/>
  <rect x="28" y="10" width="3" height="1" fill="#E8710A"/>
  <rect x="0" y="11" width="5" height="1" fill="#E8710A"/>
  <rect x="5" y="11" width="22" height="1" fill="#F9AB00"/>
  <rect x="27" y="11" width="5" height="1" fill="#E8710A"/>
  <rect x="0" y="12" width="6" height="1" fill="#E8710A"/>
  <rect x="6" y="12" width="1" height="1" fill="#F9AB00"/>
  <rect x="12" y="12" width="8" height="1" fill="#F9AB00"/>
  <rect x="25" y="12" width="1" height="1" fill="#F9AB00"/>
  <rect x="26" y="12" width="6" height="1" fill="#E8710A"/>
  <rect x="0" y="13" width="6" height="1" fill="#E8710A"/>
  <rect x="13" y="13" width="6" height="1" fill="#F9AB00"/>
  <rect x="26" y="13" width="6" height="1" fill="#E8710A"/>
  <rect x="0" y="14" width="5" height="1" fill="#E8710A"/>
  <rect x="13" y="14" width="5" height="1" fill="#F9AB00"/>
  <rect x="27" y="14" width="5" height="1" fill="#E8710A"/>
  <rect x="0" y="15" width="5" height="1" fill="#E8710A"/>
  <rect x="13" y="15" width="5" height="1" fill="#F9AB00"/>
  <rect x="27" y="15" width="5" height="1" fill="#E8710A"/>
  <rect x="0" y="16" width="5" height="1" fill="#E8710A"/>
  <rect x="13" y="16" width="5" height="1" fill="#F9AB00"/>
  <rect x="27" y="16" width="5" height="1" fill="#E8710A"/>
  <rect x="0" y="17" width="5" height="1" fill="#E8710A"/>
  <rect x="13" y="17" width="6" height="1" fill="#F9AB00"/>
  <rect x="27" y="17" width="5" height="1" fill="#E8710A"/>
  <rect x="0" y="18" width="6" height="1" fill="#E8710A"/>
  <rect x="13" y="18" width="6" height="1" fill="#F9AB00"/>
  <rect x="26" y="18" width="6" height="1" fill="#E8710A"/>
  <rect x="0" y="19" width="6" height="1" fill="#E8710A"/>
  <rect x="6" y="19" width="1" height="1" fill="#F9AB00"/>
  <rect x="12" y="19" width="7" height="1" fill="#F9AB00"/>
  <rect x="19" y="19" width="1" height="1" fill="#E8710A"/>
  <rect x="25" y="19" width="7" height="1" fill="#E8710A"/>
  <rect x="0" y="20" width="5" height="1" fill="#E8710A"/>
  <rect x="5" y="20" width="13" height="1" fill="#F9AB00"/>
  <rect x="18" y="20" width="14" height="1" fill="#E8710A"/>
  <rect x="1" y="21" width="3" height="1" fill="#E8710A"/>
  <rect x="4" y="21" width="13" height="1" fill="#F9AB00"/>
  <rect x="17" y="21" width="14" height="1" fill="#E8710A"/>
  <rect x="2" y="22" width="1" height="1" fill="#E8710A"/>
  <rect x="3" y="22" width="13" height="1" fill="#F9AB00"/>
  <rect x="16" y="22" width="14" height="1" fill="#E8710A"/>
  <rect x="3" y="23" width="13" height="1" fill="#F9AB00"/>
  <rect x="16" y="23" width="13" height="1" fill="#E8710A"/>
  <rect x="4" y="24" width="11" height="1" fill="#F9AB00"/>
  <rect x="17" y="24" width="11" height="1" fill="#E8710A"/>
  <rect x="6" y="25" width="6" height="1" fill="#F9AB00"/>
  <rect x="20" y="25" width="6" height="1" fill="#E8710A"/>
  </svg>
);

GoogleColabColor.displayName = "GoogleColabColor";
