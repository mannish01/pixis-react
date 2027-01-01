import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const EmberColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="16" y="9" width="4" height="1" fill="#FFFFFF"/>
  <rect x="15" y="10" width="2" height="1" fill="#FFFFFF"/>
  <rect x="17" y="10" width="1" height="1" fill="#E24B31"/>
  <rect x="18" y="10" width="2" height="1" fill="#FFFFFF"/>
  <rect x="15" y="11" width="1" height="1" fill="#FFFFFF"/>
  <rect x="16" y="11" width="3" height="1" fill="#E24B31"/>
  <rect x="19" y="11" width="1" height="1" fill="#FFFFFF"/>
  <rect x="14" y="12" width="2" height="1" fill="#FFFFFF"/>
  <rect x="16" y="12" width="1" height="1" fill="#E24B31"/>
  <rect x="17" y="12" width="1" height="1" fill="#FFFFFF"/>
  <rect x="18" y="12" width="1" height="1" fill="#E24B31"/>
  <rect x="19" y="12" width="1" height="1" fill="#FFFFFF"/>
  <rect x="14" y="13" width="1" height="1" fill="#FFFFFF"/>
  <rect x="15" y="13" width="4" height="1" fill="#E24B31"/>
  <rect x="19" y="13" width="1" height="1" fill="#FFFFFF"/>
  <rect x="7" y="14" width="2" height="1" fill="#FFFFFF"/>
  <rect x="13" y="14" width="2" height="1" fill="#FFFFFF"/>
  <rect x="15" y="14" width="1" height="1" fill="#E24B31"/>
  <rect x="16" y="14" width="1" height="1" fill="#FFFFFF"/>
  <rect x="17" y="14" width="1" height="1" fill="#E24B31"/>
  <rect x="18" y="14" width="2" height="1" fill="#FFFFFF"/>
  <rect x="22" y="14" width="3" height="1" fill="#FFFFFF"/>
  <rect x="26" y="14" width="1" height="1" fill="#FFFFFF"/>
  <rect x="28" y="14" width="1" height="1" fill="#FFFFFF"/>
  <rect x="2" y="15" width="13" height="1" fill="#FFFFFF"/>
  <rect x="15" y="15" width="3" height="1" fill="#E24B31"/>
  <rect x="18" y="15" width="12" height="1" fill="#FFFFFF"/>
  <rect x="2" y="16" width="1" height="1" fill="#FFFFFF"/>
  <rect x="3" y="16" width="3" height="1" fill="#E24B31"/>
  <rect x="6" y="16" width="1" height="1" fill="#FFFFFF"/>
  <rect x="7" y="16" width="2" height="1" fill="#E24B31"/>
  <rect x="9" y="16" width="1" height="1" fill="#FFFFFF"/>
  <rect x="10" y="16" width="1" height="1" fill="#E24B31"/>
  <rect x="11" y="16" width="1" height="1" fill="#FFFFFF"/>
  <rect x="12" y="16" width="2" height="1" fill="#E24B31"/>
  <rect x="14" y="16" width="1" height="1" fill="#FFFFFF"/>
  <rect x="15" y="16" width="4" height="1" fill="#E24B31"/>
  <rect x="19" y="16" width="2" height="1" fill="#FFFFFF"/>
  <rect x="21" y="16" width="3" height="1" fill="#E24B31"/>
  <rect x="24" y="16" width="2" height="1" fill="#FFFFFF"/>
  <rect x="26" y="16" width="3" height="1" fill="#E24B31"/>
  <rect x="29" y="16" width="1" height="1" fill="#FFFFFF"/>
  <rect x="0" y="17" width="3" height="1" fill="#FFFFFF"/>
  <rect x="3" y="17" width="1" height="1" fill="#E24B31"/>
  <rect x="4" y="17" width="1" height="1" fill="#FFFFFF"/>
  <rect x="5" y="17" width="1" height="1" fill="#E24B31"/>
  <rect x="6" y="17" width="1" height="1" fill="#FFFFFF"/>
  <rect x="7" y="17" width="7" height="1" fill="#E24B31"/>
  <rect x="14" y="17" width="1" height="1" fill="#FFFFFF"/>
  <rect x="15" y="17" width="2" height="1" fill="#E24B31"/>
  <rect x="17" y="17" width="1" height="1" fill="#FFFFFF"/>
  <rect x="18" y="17" width="1" height="1" fill="#E24B31"/>
  <rect x="19" y="17" width="2" height="1" fill="#FFFFFF"/>
  <rect x="21" y="17" width="1" height="1" fill="#E24B31"/>
  <rect x="22" y="17" width="1" height="1" fill="#FFFFFF"/>
  <rect x="23" y="17" width="1" height="1" fill="#E24B31"/>
  <rect x="24" y="17" width="1" height="1" fill="#FFFFFF"/>
  <rect x="25" y="17" width="4" height="1" fill="#E24B31"/>
  <rect x="29" y="17" width="3" height="1" fill="#FFFFFF"/>
  <rect x="0" y="18" width="2" height="1" fill="#FFFFFF"/>
  <rect x="2" y="18" width="2" height="1" fill="#E24B31"/>
  <rect x="4" y="18" width="1" height="1" fill="#FFFFFF"/>
  <rect x="5" y="18" width="1" height="1" fill="#E24B31"/>
  <rect x="6" y="18" width="1" height="1" fill="#FFFFFF"/>
  <rect x="7" y="18" width="6" height="1" fill="#E24B31"/>
  <rect x="13" y="18" width="2" height="1" fill="#FFFFFF"/>
  <rect x="15" y="18" width="1" height="1" fill="#E24B31"/>
  <rect x="16" y="18" width="2" height="1" fill="#FFFFFF"/>
  <rect x="18" y="18" width="1" height="1" fill="#E24B31"/>
  <rect x="19" y="18" width="1" height="1" fill="#FFFFFF"/>
  <rect x="20" y="18" width="2" height="1" fill="#E24B31"/>
  <rect x="22" y="18" width="1" height="1" fill="#FFFFFF"/>
  <rect x="23" y="18" width="1" height="1" fill="#E24B31"/>
  <rect x="24" y="18" width="1" height="1" fill="#FFFFFF"/>
  <rect x="25" y="18" width="4" height="1" fill="#E24B31"/>
  <rect x="29" y="18" width="1" height="1" fill="#FFFFFF"/>
  <rect x="30" y="18" width="1" height="1" fill="#E24B31"/>
  <rect x="31" y="18" width="1" height="1" fill="#FFFFFF"/>
  <rect x="0" y="19" width="1" height="1" fill="#FFFFFF"/>
  <rect x="1" y="19" width="4" height="1" fill="#E24B31"/>
  <rect x="5" y="19" width="2" height="1" fill="#FFFFFF"/>
  <rect x="7" y="19" width="6" height="1" fill="#E24B31"/>
  <rect x="13" y="19" width="2" height="1" fill="#FFFFFF"/>
  <rect x="15" y="19" width="1" height="1" fill="#E24B31"/>
  <rect x="16" y="19" width="2" height="1" fill="#FFFFFF"/>
  <rect x="18" y="19" width="1" height="1" fill="#E24B31"/>
  <rect x="19" y="19" width="1" height="1" fill="#FFFFFF"/>
  <rect x="20" y="19" width="3" height="1" fill="#E24B31"/>
  <rect x="23" y="19" width="2" height="1" fill="#FFFFFF"/>
  <rect x="25" y="19" width="2" height="1" fill="#E24B31"/>
  <rect x="27" y="19" width="1" height="1" fill="#FFFFFF"/>
  <rect x="28" y="19" width="3" height="1" fill="#E24B31"/>
  <rect x="31" y="19" width="1" height="1" fill="#FFFFFF"/>
  <rect x="0" y="20" width="3" height="1" fill="#FFFFFF"/>
  <rect x="3" y="20" width="6" height="1" fill="#E24B31"/>
  <rect x="9" y="20" width="1" height="1" fill="#FFFFFF"/>
  <rect x="10" y="20" width="1" height="1" fill="#E24B31"/>
  <rect x="11" y="20" width="1" height="1" fill="#FFFFFF"/>
  <rect x="12" y="20" width="4" height="1" fill="#E24B31"/>
  <rect x="16" y="20" width="1" height="1" fill="#FFFFFF"/>
  <rect x="17" y="20" width="10" height="1" fill="#E24B31"/>
  <rect x="27" y="20" width="5" height="1" fill="#FFFFFF"/>
  <rect x="1" y="21" width="2" height="1" fill="#FFFFFF"/>
  <rect x="3" y="21" width="3" height="1" fill="#E24B31"/>
  <rect x="6" y="21" width="1" height="1" fill="#FFFFFF"/>
  <rect x="7" y="21" width="1" height="1" fill="#E24B31"/>
  <rect x="8" y="21" width="2" height="1" fill="#FFFFFF"/>
  <rect x="10" y="21" width="1" height="1" fill="#E24B31"/>
  <rect x="11" y="21" width="2" height="1" fill="#FFFFFF"/>
  <rect x="13" y="21" width="1" height="1" fill="#E24B31"/>
  <rect x="14" y="21" width="1" height="1" fill="#FFFFFF"/>
  <rect x="15" y="21" width="3" height="1" fill="#E24B31"/>
  <rect x="18" y="21" width="4" height="1" fill="#FFFFFF"/>
  <rect x="22" y="21" width="2" height="1" fill="#E24B31"/>
  <rect x="24" y="21" width="1" height="1" fill="#FFFFFF"/>
  <rect x="25" y="21" width="1" height="1" fill="#E24B31"/>
  <rect x="26" y="21" width="2" height="1" fill="#FFFFFF"/>
  <rect x="2" y="22" width="17" height="1" fill="#FFFFFF"/>
  <rect x="20" y="22" width="7" height="1" fill="#FFFFFF"/>
  </svg>
);

EmberColor.displayName = "EmberColor";
