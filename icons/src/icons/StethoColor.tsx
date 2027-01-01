import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const StethoColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="10" y="0" width="12" height="1" fill="#4CAF50"/>
  <rect x="8" y="1" width="16" height="1" fill="#4CAF50"/>
  <rect x="6" y="2" width="20" height="1" fill="#4CAF50"/>
  <rect x="5" y="3" width="22" height="1" fill="#4CAF50"/>
  <rect x="4" y="4" width="24" height="1" fill="#4CAF50"/>
  <rect x="3" y="5" width="26" height="1" fill="#4CAF50"/>
  <rect x="2" y="6" width="15" height="1" fill="#4CAF50"/>
  <rect x="17" y="6" width="2" height="1" fill="#FFFFFF"/>
  <rect x="19" y="6" width="11" height="1" fill="#4CAF50"/>
  <rect x="2" y="7" width="14" height="1" fill="#4CAF50"/>
  <rect x="16" y="7" width="2" height="1" fill="#FFFFFF"/>
  <rect x="18" y="7" width="12" height="1" fill="#4CAF50"/>
  <rect x="1" y="8" width="15" height="1" fill="#4CAF50"/>
  <rect x="16" y="8" width="1" height="1" fill="#FFFFFF"/>
  <rect x="17" y="8" width="14" height="1" fill="#4CAF50"/>
  <rect x="1" y="9" width="15" height="1" fill="#4CAF50"/>
  <rect x="16" y="9" width="1" height="1" fill="#FFFFFF"/>
  <rect x="17" y="9" width="14" height="1" fill="#4CAF50"/>
  <rect x="0" y="10" width="15" height="1" fill="#4CAF50"/>
  <rect x="15" y="10" width="2" height="1" fill="#FFFFFF"/>
  <rect x="17" y="10" width="15" height="1" fill="#4CAF50"/>
  <rect x="0" y="11" width="12" height="1" fill="#4CAF50"/>
  <rect x="12" y="11" width="5" height="1" fill="#FFFFFF"/>
  <rect x="17" y="11" width="15" height="1" fill="#4CAF50"/>
  <rect x="0" y="12" width="10" height="1" fill="#4CAF50"/>
  <rect x="10" y="12" width="2" height="1" fill="#FFFFFF"/>
  <rect x="12" y="12" width="4" height="1" fill="#4CAF50"/>
  <rect x="16" y="12" width="2" height="1" fill="#FFFFFF"/>
  <rect x="18" y="12" width="14" height="1" fill="#4CAF50"/>
  <rect x="0" y="13" width="17" height="1" fill="#4CAF50"/>
  <rect x="17" y="13" width="1" height="1" fill="#FFFFFF"/>
  <rect x="18" y="13" width="14" height="1" fill="#4CAF50"/>
  <rect x="0" y="14" width="18" height="1" fill="#4CAF50"/>
  <rect x="18" y="14" width="1" height="1" fill="#FFFFFF"/>
  <rect x="19" y="14" width="13" height="1" fill="#4CAF50"/>
  <rect x="0" y="15" width="19" height="1" fill="#4CAF50"/>
  <rect x="19" y="15" width="1" height="1" fill="#FFFFFF"/>
  <rect x="20" y="15" width="12" height="1" fill="#4CAF50"/>
  <rect x="0" y="16" width="19" height="1" fill="#4CAF50"/>
  <rect x="19" y="16" width="2" height="1" fill="#FFFFFF"/>
  <rect x="21" y="16" width="11" height="1" fill="#4CAF50"/>
  <rect x="0" y="17" width="20" height="1" fill="#4CAF50"/>
  <rect x="20" y="17" width="1" height="1" fill="#FFFFFF"/>
  <rect x="21" y="17" width="11" height="1" fill="#4CAF50"/>
  <rect x="0" y="18" width="20" height="1" fill="#4CAF50"/>
  <rect x="20" y="18" width="1" height="1" fill="#FFFFFF"/>
  <rect x="21" y="18" width="11" height="1" fill="#4CAF50"/>
  <rect x="0" y="19" width="19" height="1" fill="#4CAF50"/>
  <rect x="19" y="19" width="2" height="1" fill="#FFFFFF"/>
  <rect x="21" y="19" width="11" height="1" fill="#4CAF50"/>
  <rect x="0" y="20" width="15" height="1" fill="#4CAF50"/>
  <rect x="15" y="20" width="2" height="1" fill="#FFFFFF"/>
  <rect x="17" y="20" width="1" height="1" fill="#4CAF50"/>
  <rect x="18" y="20" width="2" height="1" fill="#FFFFFF"/>
  <rect x="20" y="20" width="12" height="1" fill="#4CAF50"/>
  <rect x="0" y="21" width="13" height="1" fill="#4CAF50"/>
  <rect x="13" y="21" width="2" height="1" fill="#FFFFFF"/>
  <rect x="15" y="21" width="2" height="1" fill="#4CAF50"/>
  <rect x="17" y="21" width="2" height="1" fill="#FFFFFF"/>
  <rect x="19" y="21" width="13" height="1" fill="#4CAF50"/>
  <rect x="1" y="22" width="12" height="1" fill="#4CAF50"/>
  <rect x="13" y="22" width="1" height="1" fill="#FFFFFF"/>
  <rect x="14" y="22" width="1" height="1" fill="#4CAF50"/>
  <rect x="15" y="22" width="2" height="1" fill="#FFFFFF"/>
  <rect x="17" y="22" width="1" height="1" fill="#4CAF50"/>
  <rect x="18" y="22" width="1" height="1" fill="#FFFFFF"/>
  <rect x="19" y="22" width="12" height="1" fill="#4CAF50"/>
  <rect x="1" y="23" width="12" height="1" fill="#4CAF50"/>
  <rect x="13" y="23" width="4" height="1" fill="#FFFFFF"/>
  <rect x="17" y="23" width="1" height="1" fill="#4CAF50"/>
  <rect x="18" y="23" width="1" height="1" fill="#FFFFFF"/>
  <rect x="19" y="23" width="12" height="1" fill="#4CAF50"/>
  <rect x="2" y="24" width="11" height="1" fill="#4CAF50"/>
  <rect x="13" y="24" width="1" height="1" fill="#FFFFFF"/>
  <rect x="14" y="24" width="1" height="1" fill="#4CAF50"/>
  <rect x="15" y="24" width="2" height="1" fill="#FFFFFF"/>
  <rect x="17" y="24" width="1" height="1" fill="#4CAF50"/>
  <rect x="18" y="24" width="1" height="1" fill="#FFFFFF"/>
  <rect x="19" y="24" width="11" height="1" fill="#4CAF50"/>
  <rect x="2" y="25" width="11" height="1" fill="#4CAF50"/>
  <rect x="13" y="25" width="2" height="1" fill="#FFFFFF"/>
  <rect x="15" y="25" width="2" height="1" fill="#4CAF50"/>
  <rect x="17" y="25" width="1" height="1" fill="#FFFFFF"/>
  <rect x="18" y="25" width="12" height="1" fill="#4CAF50"/>
  <rect x="3" y="26" width="12" height="1" fill="#4CAF50"/>
  <rect x="15" y="26" width="2" height="1" fill="#FFFFFF"/>
  <rect x="17" y="26" width="12" height="1" fill="#4CAF50"/>
  <rect x="4" y="27" width="24" height="1" fill="#4CAF50"/>
  <rect x="5" y="28" width="22" height="1" fill="#4CAF50"/>
  <rect x="6" y="29" width="20" height="1" fill="#4CAF50"/>
  <rect x="8" y="30" width="16" height="1" fill="#4CAF50"/>
  <rect x="10" y="31" width="12" height="1" fill="#4CAF50"/>
  </svg>
);

StethoColor.displayName = "StethoColor";
