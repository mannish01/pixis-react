import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const BloggerColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="1" y="0" width="30" height="1" fill="#F06A35"/>
  <rect x="0" y="1" width="32" height="1" fill="#F06A35"/>
  <rect x="0" y="2" width="32" height="1" fill="#F06A35"/>
  <rect x="0" y="3" width="32" height="1" fill="#F06A35"/>
  <rect x="0" y="4" width="32" height="1" fill="#F06A35"/>
  <rect x="0" y="5" width="32" height="1" fill="#F06A35"/>
  <rect x="0" y="6" width="10" height="1" fill="#F06A35"/>
  <rect x="10" y="6" width="8" height="1" fill="#FFFFFF"/>
  <rect x="18" y="6" width="14" height="1" fill="#F06A35"/>
  <rect x="0" y="7" width="8" height="1" fill="#F06A35"/>
  <rect x="8" y="7" width="12" height="1" fill="#FFFFFF"/>
  <rect x="20" y="7" width="12" height="1" fill="#F06A35"/>
  <rect x="0" y="8" width="7" height="1" fill="#F06A35"/>
  <rect x="7" y="8" width="14" height="1" fill="#FFFFFF"/>
  <rect x="21" y="8" width="11" height="1" fill="#F06A35"/>
  <rect x="0" y="9" width="7" height="1" fill="#F06A35"/>
  <rect x="7" y="9" width="15" height="1" fill="#FFFFFF"/>
  <rect x="22" y="9" width="10" height="1" fill="#F06A35"/>
  <rect x="0" y="10" width="6" height="1" fill="#F06A35"/>
  <rect x="6" y="10" width="16" height="1" fill="#FFFFFF"/>
  <rect x="22" y="10" width="10" height="1" fill="#F06A35"/>
  <rect x="0" y="11" width="6" height="1" fill="#F06A35"/>
  <rect x="6" y="11" width="6" height="1" fill="#FFFFFF"/>
  <rect x="12" y="11" width="4" height="1" fill="#F06A35"/>
  <rect x="16" y="11" width="6" height="1" fill="#FFFFFF"/>
  <rect x="22" y="11" width="10" height="1" fill="#F06A35"/>
  <rect x="0" y="12" width="6" height="1" fill="#F06A35"/>
  <rect x="6" y="12" width="5" height="1" fill="#FFFFFF"/>
  <rect x="11" y="12" width="6" height="1" fill="#F06A35"/>
  <rect x="17" y="12" width="5" height="1" fill="#FFFFFF"/>
  <rect x="22" y="12" width="10" height="1" fill="#F06A35"/>
  <rect x="0" y="13" width="6" height="1" fill="#F06A35"/>
  <rect x="6" y="13" width="6" height="1" fill="#FFFFFF"/>
  <rect x="12" y="13" width="4" height="1" fill="#F06A35"/>
  <rect x="16" y="13" width="7" height="1" fill="#FFFFFF"/>
  <rect x="23" y="13" width="9" height="1" fill="#F06A35"/>
  <rect x="0" y="14" width="6" height="1" fill="#F06A35"/>
  <rect x="6" y="14" width="20" height="1" fill="#FFFFFF"/>
  <rect x="26" y="14" width="6" height="1" fill="#F06A35"/>
  <rect x="0" y="15" width="6" height="1" fill="#F06A35"/>
  <rect x="6" y="15" width="20" height="1" fill="#FFFFFF"/>
  <rect x="26" y="15" width="6" height="1" fill="#F06A35"/>
  <rect x="0" y="16" width="6" height="1" fill="#F06A35"/>
  <rect x="6" y="16" width="20" height="1" fill="#FFFFFF"/>
  <rect x="26" y="16" width="6" height="1" fill="#F06A35"/>
  <rect x="0" y="17" width="6" height="1" fill="#F06A35"/>
  <rect x="6" y="17" width="20" height="1" fill="#FFFFFF"/>
  <rect x="26" y="17" width="6" height="1" fill="#F06A35"/>
  <rect x="0" y="18" width="6" height="1" fill="#F06A35"/>
  <rect x="6" y="18" width="7" height="1" fill="#FFFFFF"/>
  <rect x="13" y="18" width="6" height="1" fill="#F06A35"/>
  <rect x="19" y="18" width="7" height="1" fill="#FFFFFF"/>
  <rect x="26" y="18" width="6" height="1" fill="#F06A35"/>
  <rect x="0" y="19" width="6" height="1" fill="#F06A35"/>
  <rect x="6" y="19" width="5" height="1" fill="#FFFFFF"/>
  <rect x="11" y="19" width="10" height="1" fill="#F06A35"/>
  <rect x="21" y="19" width="5" height="1" fill="#FFFFFF"/>
  <rect x="26" y="19" width="6" height="1" fill="#F06A35"/>
  <rect x="0" y="20" width="6" height="1" fill="#F06A35"/>
  <rect x="6" y="20" width="6" height="1" fill="#FFFFFF"/>
  <rect x="12" y="20" width="8" height="1" fill="#F06A35"/>
  <rect x="20" y="20" width="6" height="1" fill="#FFFFFF"/>
  <rect x="26" y="20" width="6" height="1" fill="#F06A35"/>
  <rect x="0" y="21" width="6" height="1" fill="#F06A35"/>
  <rect x="6" y="21" width="20" height="1" fill="#FFFFFF"/>
  <rect x="26" y="21" width="6" height="1" fill="#F06A35"/>
  <rect x="0" y="22" width="7" height="1" fill="#F06A35"/>
  <rect x="7" y="22" width="18" height="1" fill="#FFFFFF"/>
  <rect x="25" y="22" width="7" height="1" fill="#F06A35"/>
  <rect x="0" y="23" width="7" height="1" fill="#F06A35"/>
  <rect x="7" y="23" width="18" height="1" fill="#FFFFFF"/>
  <rect x="25" y="23" width="7" height="1" fill="#F06A35"/>
  <rect x="0" y="24" width="8" height="1" fill="#F06A35"/>
  <rect x="8" y="24" width="16" height="1" fill="#FFFFFF"/>
  <rect x="24" y="24" width="8" height="1" fill="#F06A35"/>
  <rect x="0" y="25" width="10" height="1" fill="#F06A35"/>
  <rect x="10" y="25" width="12" height="1" fill="#FFFFFF"/>
  <rect x="22" y="25" width="10" height="1" fill="#F06A35"/>
  <rect x="0" y="26" width="32" height="1" fill="#F06A35"/>
  <rect x="0" y="27" width="32" height="1" fill="#F06A35"/>
  <rect x="0" y="28" width="32" height="1" fill="#F06A35"/>
  <rect x="0" y="29" width="32" height="1" fill="#F06A35"/>
  <rect x="0" y="30" width="32" height="1" fill="#F06A35"/>
  <rect x="1" y="31" width="30" height="1" fill="#F06A35"/>
  </svg>
);

BloggerColor.displayName = "BloggerColor";
