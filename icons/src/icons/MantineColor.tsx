import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const MantineColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="10" y="0" width="12" height="1" fill="#339AF0"/>
  <rect x="8" y="1" width="16" height="1" fill="#339AF0"/>
  <rect x="6" y="2" width="20" height="1" fill="#339AF0"/>
  <rect x="5" y="3" width="22" height="1" fill="#339AF0"/>
  <rect x="4" y="4" width="24" height="1" fill="#339AF0"/>
  <rect x="3" y="5" width="26" height="1" fill="#339AF0"/>
  <rect x="2" y="6" width="28" height="1" fill="#339AF0"/>
  <rect x="2" y="7" width="28" height="1" fill="#339AF0"/>
  <rect x="1" y="8" width="12" height="1" fill="#339AF0"/>
  <rect x="13" y="8" width="2" height="1" fill="#FFFFFF"/>
  <rect x="15" y="8" width="16" height="1" fill="#339AF0"/>
  <rect x="1" y="9" width="12" height="1" fill="#339AF0"/>
  <rect x="13" y="9" width="3" height="1" fill="#FFFFFF"/>
  <rect x="16" y="9" width="15" height="1" fill="#339AF0"/>
  <rect x="0" y="10" width="14" height="1" fill="#339AF0"/>
  <rect x="14" y="10" width="7" height="1" fill="#FFFFFF"/>
  <rect x="21" y="10" width="11" height="1" fill="#339AF0"/>
  <rect x="0" y="11" width="15" height="1" fill="#339AF0"/>
  <rect x="15" y="11" width="6" height="1" fill="#FFFFFF"/>
  <rect x="21" y="11" width="11" height="1" fill="#339AF0"/>
  <rect x="0" y="12" width="15" height="1" fill="#339AF0"/>
  <rect x="15" y="12" width="3" height="1" fill="#FFFFFF"/>
  <rect x="18" y="12" width="14" height="1" fill="#339AF0"/>
  <rect x="0" y="13" width="16" height="1" fill="#339AF0"/>
  <rect x="16" y="13" width="2" height="1" fill="#FFFFFF"/>
  <rect x="18" y="13" width="14" height="1" fill="#339AF0"/>
  <rect x="0" y="14" width="11" height="1" fill="#339AF0"/>
  <rect x="11" y="14" width="3" height="1" fill="#FFFFFF"/>
  <rect x="14" y="14" width="2" height="1" fill="#339AF0"/>
  <rect x="16" y="14" width="3" height="1" fill="#FFFFFF"/>
  <rect x="19" y="14" width="13" height="1" fill="#339AF0"/>
  <rect x="0" y="15" width="11" height="1" fill="#339AF0"/>
  <rect x="11" y="15" width="4" height="1" fill="#FFFFFF"/>
  <rect x="15" y="15" width="1" height="1" fill="#339AF0"/>
  <rect x="16" y="15" width="3" height="1" fill="#FFFFFF"/>
  <rect x="19" y="15" width="13" height="1" fill="#339AF0"/>
  <rect x="0" y="16" width="11" height="1" fill="#339AF0"/>
  <rect x="11" y="16" width="3" height="1" fill="#FFFFFF"/>
  <rect x="14" y="16" width="2" height="1" fill="#339AF0"/>
  <rect x="16" y="16" width="3" height="1" fill="#FFFFFF"/>
  <rect x="19" y="16" width="13" height="1" fill="#339AF0"/>
  <rect x="0" y="17" width="16" height="1" fill="#339AF0"/>
  <rect x="16" y="17" width="2" height="1" fill="#FFFFFF"/>
  <rect x="18" y="17" width="14" height="1" fill="#339AF0"/>
  <rect x="0" y="18" width="16" height="1" fill="#339AF0"/>
  <rect x="16" y="18" width="2" height="1" fill="#FFFFFF"/>
  <rect x="18" y="18" width="14" height="1" fill="#339AF0"/>
  <rect x="0" y="19" width="15" height="1" fill="#339AF0"/>
  <rect x="15" y="19" width="3" height="1" fill="#FFFFFF"/>
  <rect x="18" y="19" width="14" height="1" fill="#339AF0"/>
  <rect x="0" y="20" width="15" height="1" fill="#339AF0"/>
  <rect x="15" y="20" width="6" height="1" fill="#FFFFFF"/>
  <rect x="21" y="20" width="11" height="1" fill="#339AF0"/>
  <rect x="0" y="21" width="14" height="1" fill="#339AF0"/>
  <rect x="14" y="21" width="7" height="1" fill="#FFFFFF"/>
  <rect x="21" y="21" width="11" height="1" fill="#339AF0"/>
  <rect x="1" y="22" width="12" height="1" fill="#339AF0"/>
  <rect x="13" y="22" width="3" height="1" fill="#FFFFFF"/>
  <rect x="16" y="22" width="15" height="1" fill="#339AF0"/>
  <rect x="1" y="23" width="12" height="1" fill="#339AF0"/>
  <rect x="13" y="23" width="2" height="1" fill="#FFFFFF"/>
  <rect x="15" y="23" width="16" height="1" fill="#339AF0"/>
  <rect x="2" y="24" width="28" height="1" fill="#339AF0"/>
  <rect x="2" y="25" width="28" height="1" fill="#339AF0"/>
  <rect x="3" y="26" width="26" height="1" fill="#339AF0"/>
  <rect x="4" y="27" width="24" height="1" fill="#339AF0"/>
  <rect x="5" y="28" width="22" height="1" fill="#339AF0"/>
  <rect x="6" y="29" width="20" height="1" fill="#339AF0"/>
  <rect x="8" y="30" width="16" height="1" fill="#339AF0"/>
  <rect x="10" y="31" width="12" height="1" fill="#339AF0"/>
  </svg>
);

MantineColor.displayName = "MantineColor";
