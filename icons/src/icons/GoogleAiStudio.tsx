import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const GoogleAiStudio = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="6" y="0" width="24" height="1"/>
  <rect x="4" y="1" width="27" height="1"/>
  <rect x="3" y="2" width="29" height="1"/>
  <rect x="2" y="3" width="30" height="1"/>
  <rect x="1" y="4" width="31" height="1"/>
  <rect x="1" y="5" width="31" height="1"/>
  <rect x="0" y="6" width="31" height="1"/>
  <rect x="0" y="7" width="30" height="1"/>
  <rect x="0" y="8" width="28" height="1"/>
  <rect x="0" y="9" width="26" height="1"/>
  <rect x="0" y="10" width="24" height="1"/>
  <rect x="0" y="11" width="22" height="1"/>
  <rect x="1" y="12" width="19" height="1"/>
  <rect x="1" y="13" width="17" height="1"/>
  <rect x="2" y="14" width="14" height="1"/>
  <rect x="3" y="15" width="11" height="1"/>
  <rect x="20" y="15" width="7" height="1"/>
  <rect x="5" y="16" width="7" height="1"/>
  <rect x="18" y="16" width="11" height="1"/>
  <rect x="16" y="17" width="14" height="1"/>
  <rect x="14" y="18" width="17" height="1"/>
  <rect x="12" y="19" width="19" height="1"/>
  <rect x="10" y="20" width="22" height="1"/>
  <rect x="8" y="21" width="24" height="1"/>
  <rect x="6" y="22" width="26" height="1"/>
  <rect x="4" y="23" width="28" height="1"/>
  <rect x="2" y="24" width="30" height="1"/>
  <rect x="1" y="25" width="31" height="1"/>
  <rect x="0" y="26" width="31" height="1"/>
  <rect x="0" y="27" width="31" height="1"/>
  <rect x="0" y="28" width="30" height="1"/>
  <rect x="0" y="29" width="29" height="1"/>
  <rect x="1" y="30" width="27" height="1"/>
  <rect x="2" y="31" width="24" height="1"/>
  </svg>
);

GoogleAiStudio.displayName = "GoogleAiStudio";
