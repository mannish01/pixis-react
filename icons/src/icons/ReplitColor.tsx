import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const ReplitColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="0" width="1" height="1" fill="#F26206"/>
  <rect x="3" y="0" width="13" height="1" fill="#F26207"/>
  <rect x="2" y="1" width="14" height="1" fill="#F26207"/>
  <rect x="2" y="2" width="14" height="1" fill="#F26207"/>
  <rect x="2" y="3" width="14" height="1" fill="#F26207"/>
  <rect x="2" y="4" width="14" height="1" fill="#F26207"/>
  <rect x="2" y="5" width="14" height="1" fill="#F26207"/>
  <rect x="2" y="6" width="14" height="1" fill="#F26207"/>
  <rect x="2" y="7" width="14" height="1" fill="#F26207"/>
  <rect x="2" y="8" width="14" height="1" fill="#F26207"/>
  <rect x="2" y="9" width="14" height="1" fill="#F26207"/>
  <rect x="3" y="10" width="26" height="1" fill="#F26207"/>
  <rect x="16" y="11" width="14" height="1" fill="#F26207"/>
  <rect x="16" y="12" width="14" height="1" fill="#F26207"/>
  <rect x="16" y="13" width="14" height="1" fill="#F26207"/>
  <rect x="16" y="14" width="14" height="1" fill="#F26207"/>
  <rect x="16" y="15" width="14" height="1" fill="#F26207"/>
  <rect x="16" y="16" width="14" height="1" fill="#F26207"/>
  <rect x="16" y="17" width="14" height="1" fill="#F26207"/>
  <rect x="16" y="18" width="14" height="1" fill="#F26207"/>
  <rect x="16" y="19" width="14" height="1" fill="#F26207"/>
  <rect x="16" y="20" width="14" height="1" fill="#F26207"/>
  <rect x="3" y="21" width="26" height="1" fill="#F26207"/>
  <rect x="2" y="22" width="14" height="1" fill="#F26207"/>
  <rect x="2" y="23" width="14" height="1" fill="#F26207"/>
  <rect x="2" y="24" width="14" height="1" fill="#F26207"/>
  <rect x="2" y="25" width="14" height="1" fill="#F26207"/>
  <rect x="2" y="26" width="14" height="1" fill="#F26207"/>
  <rect x="2" y="27" width="14" height="1" fill="#F26207"/>
  <rect x="2" y="28" width="14" height="1" fill="#F26207"/>
  <rect x="2" y="29" width="14" height="1" fill="#F26207"/>
  <rect x="2" y="30" width="14" height="1" fill="#F26207"/>
  <rect x="2" y="31" width="14" height="1" fill="#F26207"/>
  </svg>
);

ReplitColor.displayName = "ReplitColor";
