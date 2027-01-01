import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const ScaledroneColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="13" y="1" width="10" height="1" fill="#6466BB"/>
  <rect x="11" y="2" width="14" height="1" fill="#6466BB"/>
  <rect x="9" y="3" width="18" height="1" fill="#6466BB"/>
  <rect x="8" y="4" width="20" height="1" fill="#6466BB"/>
  <rect x="7" y="5" width="22" height="1" fill="#6466BB"/>
  <rect x="6" y="6" width="24" height="1" fill="#6466BB"/>
  <rect x="6" y="7" width="24" height="1" fill="#6466BB"/>
  <rect x="5" y="8" width="25" height="1" fill="#6466BB"/>
  <rect x="5" y="9" width="24" height="1" fill="#6466BB"/>
  <rect x="5" y="10" width="22" height="1" fill="#6466BB"/>
  <rect x="4" y="11" width="23" height="1" fill="#6466BB"/>
  <rect x="4" y="12" width="23" height="1" fill="#6466BB"/>
  <rect x="4" y="13" width="24" height="1" fill="#6466BB"/>
  <rect x="4" y="14" width="24" height="1" fill="#6466BB"/>
  <rect x="4" y="15" width="24" height="1" fill="#6466BB"/>
  <rect x="4" y="16" width="24" height="1" fill="#6466BB"/>
  <rect x="4" y="17" width="24" height="1" fill="#6466BB"/>
  <rect x="4" y="18" width="24" height="1" fill="#6466BB"/>
  <rect x="5" y="19" width="23" height="1" fill="#6466BB"/>
  <rect x="5" y="20" width="23" height="1" fill="#6466BB"/>
  <rect x="5" y="21" width="22" height="1" fill="#6466BB"/>
  <rect x="3" y="22" width="24" height="1" fill="#6466BB"/>
  <rect x="2" y="23" width="25" height="1" fill="#6466BB"/>
  <rect x="2" y="24" width="24" height="1" fill="#6466BB"/>
  <rect x="2" y="25" width="24" height="1" fill="#6466BB"/>
  <rect x="3" y="26" width="22" height="1" fill="#6466BB"/>
  <rect x="4" y="27" width="20" height="1" fill="#6466BB"/>
  <rect x="5" y="28" width="18" height="1" fill="#6466BB"/>
  <rect x="7" y="29" width="14" height="1" fill="#6466BB"/>
  <rect x="9" y="30" width="10" height="1" fill="#6466BB"/>
  </svg>
);

ScaledroneColor.displayName = "ScaledroneColor";
