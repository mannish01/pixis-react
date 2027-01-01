import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const AtlassianColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="14" y="0" width="4" height="1" fill="#2681FF"/>
  <rect x="14" y="1" width="4" height="1" fill="#2681FF"/>
  <rect x="13" y="2" width="5" height="1" fill="#2681FF"/>
  <rect x="18" y="2" width="1" height="1" fill="#2781FF"/>
  <rect x="13" y="3" width="6" height="1" fill="#2681FF"/>
  <rect x="13" y="4" width="6" height="1" fill="#2681FF"/>
  <rect x="19" y="4" width="1" height="1" fill="#2781FF"/>
  <rect x="12" y="5" width="8" height="1" fill="#2681FF"/>
  <rect x="12" y="6" width="9" height="1" fill="#2681FF"/>
  <rect x="12" y="7" width="9" height="1" fill="#2681FF"/>
  <rect x="12" y="8" width="10" height="1" fill="#2681FF"/>
  <rect x="12" y="9" width="10" height="1" fill="#2681FF"/>
  <rect x="11" y="10" width="12" height="1" fill="#2681FF"/>
  <rect x="11" y="11" width="12" height="1" fill="#2681FF"/>
  <rect x="11" y="12" width="13" height="1" fill="#2681FF"/>
  <rect x="11" y="13" width="13" height="1" fill="#2681FF"/>
  <rect x="7" y="14" width="3" height="1" fill="#136BE6"/>
  <rect x="12" y="14" width="13" height="1" fill="#2681FF"/>
  <rect x="7" y="15" width="4" height="1" fill="#136BE6"/>
  <rect x="12" y="15" width="13" height="1" fill="#2681FF"/>
  <rect x="6" y="16" width="1" height="1" fill="#126BE6"/>
  <rect x="7" y="16" width="5" height="1" fill="#136BE6"/>
  <rect x="12" y="16" width="14" height="1" fill="#2681FF"/>
  <rect x="6" y="17" width="6" height="1" fill="#136BE6"/>
  <rect x="12" y="17" width="14" height="1" fill="#2681FF"/>
  <rect x="5" y="18" width="1" height="1" fill="#126BE6"/>
  <rect x="6" y="18" width="7" height="1" fill="#136BE6"/>
  <rect x="13" y="18" width="13" height="1" fill="#2681FF"/>
  <rect x="26" y="18" width="1" height="1" fill="#2781FF"/>
  <rect x="5" y="19" width="8" height="1" fill="#136BE6"/>
  <rect x="13" y="19" width="14" height="1" fill="#2681FF"/>
  <rect x="4" y="20" width="1" height="1" fill="#126BE6"/>
  <rect x="5" y="20" width="8" height="1" fill="#136BE6"/>
  <rect x="13" y="20" width="15" height="1" fill="#2681FF"/>
  <rect x="4" y="21" width="10" height="1" fill="#136BE6"/>
  <rect x="14" y="21" width="14" height="1" fill="#2681FF"/>
  <rect x="3" y="22" width="1" height="1" fill="#126BE6"/>
  <rect x="4" y="22" width="10" height="1" fill="#136BE6"/>
  <rect x="14" y="22" width="15" height="1" fill="#2681FF"/>
  <rect x="3" y="23" width="11" height="1" fill="#136BE6"/>
  <rect x="15" y="23" width="14" height="1" fill="#2681FF"/>
  <rect x="2" y="24" width="1" height="1" fill="#126CE6"/>
  <rect x="3" y="24" width="2" height="1" fill="#136CE6"/>
  <rect x="5" y="24" width="9" height="1" fill="#136BE6"/>
  <rect x="15" y="24" width="15" height="1" fill="#2681FF"/>
  <rect x="2" y="25" width="4" height="1" fill="#136CE6"/>
  <rect x="6" y="25" width="8" height="1" fill="#136BE6"/>
  <rect x="16" y="25" width="14" height="1" fill="#2681FF"/>
  <rect x="1" y="26" width="6" height="1" fill="#136CE6"/>
  <rect x="7" y="26" width="7" height="1" fill="#136BE6"/>
  <rect x="16" y="26" width="14" height="1" fill="#2681FF"/>
  <rect x="30" y="26" width="1" height="1" fill="#2581FF"/>
  <rect x="1" y="27" width="7" height="1" fill="#136CE6"/>
  <rect x="8" y="27" width="6" height="1" fill="#136BE6"/>
  <rect x="17" y="27" width="14" height="1" fill="#2681FF"/>
  <rect x="0" y="28" width="2" height="1" fill="#146CE6"/>
  <rect x="2" y="28" width="7" height="1" fill="#136CE6"/>
  <rect x="9" y="28" width="5" height="1" fill="#136BE6"/>
  <rect x="17" y="28" width="15" height="1" fill="#2681FF"/>
  <rect x="0" y="29" width="3" height="1" fill="#146CE6"/>
  <rect x="3" y="29" width="7" height="1" fill="#136CE6"/>
  <rect x="10" y="29" width="4" height="1" fill="#136BE6"/>
  <rect x="18" y="29" width="14" height="1" fill="#2681FF"/>
  <rect x="0" y="30" width="4" height="1" fill="#146CE6"/>
  <rect x="4" y="30" width="7" height="1" fill="#136CE6"/>
  <rect x="11" y="30" width="3" height="1" fill="#136BE6"/>
  <rect x="18" y="30" width="14" height="1" fill="#2681FF"/>
  <rect x="0" y="31" width="5" height="1" fill="#146CE6"/>
  <rect x="5" y="31" width="7" height="1" fill="#136CE6"/>
  <rect x="12" y="31" width="1" height="1" fill="#136BE6"/>
  <rect x="19" y="31" width="13" height="1" fill="#2681FF"/>
  </svg>
);

AtlassianColor.displayName = "AtlassianColor";
