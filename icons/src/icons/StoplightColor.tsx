import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const StoplightColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="10" y="0" width="12" height="1" fill="#3880F0"/>
  <rect x="8" y="1" width="6" height="1" fill="#3880F0"/>
  <rect x="14" y="1" width="4" height="1" fill="#FFFFFF"/>
  <rect x="18" y="1" width="6" height="1" fill="#3880F0"/>
  <rect x="6" y="2" width="4" height="1" fill="#3880F0"/>
  <rect x="10" y="2" width="12" height="1" fill="#FFFFFF"/>
  <rect x="22" y="2" width="4" height="1" fill="#3880F0"/>
  <rect x="5" y="3" width="3" height="1" fill="#3880F0"/>
  <rect x="8" y="3" width="16" height="1" fill="#FFFFFF"/>
  <rect x="24" y="3" width="3" height="1" fill="#3880F0"/>
  <rect x="4" y="4" width="3" height="1" fill="#3880F0"/>
  <rect x="7" y="4" width="18" height="1" fill="#FFFFFF"/>
  <rect x="25" y="4" width="3" height="1" fill="#3880F0"/>
  <rect x="3" y="5" width="3" height="1" fill="#3880F0"/>
  <rect x="6" y="5" width="20" height="1" fill="#FFFFFF"/>
  <rect x="26" y="5" width="3" height="1" fill="#3880F0"/>
  <rect x="2" y="6" width="3" height="1" fill="#3880F0"/>
  <rect x="5" y="6" width="10" height="1" fill="#FFFFFF"/>
  <rect x="15" y="6" width="2" height="1" fill="#3880F0"/>
  <rect x="17" y="6" width="10" height="1" fill="#FFFFFF"/>
  <rect x="27" y="6" width="3" height="1" fill="#3880F0"/>
  <rect x="2" y="7" width="2" height="1" fill="#3880F0"/>
  <rect x="4" y="7" width="10" height="1" fill="#FFFFFF"/>
  <rect x="14" y="7" width="3" height="1" fill="#3880F0"/>
  <rect x="17" y="7" width="11" height="1" fill="#FFFFFF"/>
  <rect x="28" y="7" width="2" height="1" fill="#3880F0"/>
  <rect x="1" y="8" width="2" height="1" fill="#3880F0"/>
  <rect x="3" y="8" width="12" height="1" fill="#FFFFFF"/>
  <rect x="15" y="8" width="2" height="1" fill="#3880F0"/>
  <rect x="17" y="8" width="12" height="1" fill="#FFFFFF"/>
  <rect x="29" y="8" width="2" height="1" fill="#3880F0"/>
  <rect x="1" y="9" width="2" height="1" fill="#3880F0"/>
  <rect x="3" y="9" width="6" height="1" fill="#FFFFFF"/>
  <rect x="9" y="9" width="13" height="1" fill="#3880F0"/>
  <rect x="22" y="9" width="7" height="1" fill="#FFFFFF"/>
  <rect x="29" y="9" width="2" height="1" fill="#3880F0"/>
  <rect x="0" y="10" width="2" height="1" fill="#3880F0"/>
  <rect x="2" y="10" width="7" height="1" fill="#FFFFFF"/>
  <rect x="9" y="10" width="2" height="1" fill="#3880F0"/>
  <rect x="11" y="10" width="10" height="1" fill="#FFFFFF"/>
  <rect x="21" y="10" width="2" height="1" fill="#3880F0"/>
  <rect x="23" y="10" width="7" height="1" fill="#FFFFFF"/>
  <rect x="30" y="10" width="2" height="1" fill="#3880F0"/>
  <rect x="0" y="11" width="2" height="1" fill="#3880F0"/>
  <rect x="2" y="11" width="7" height="1" fill="#FFFFFF"/>
  <rect x="9" y="11" width="1" height="1" fill="#3880F0"/>
  <rect x="10" y="11" width="12" height="1" fill="#FFFFFF"/>
  <rect x="22" y="11" width="1" height="1" fill="#3880F0"/>
  <rect x="23" y="11" width="7" height="1" fill="#FFFFFF"/>
  <rect x="30" y="11" width="2" height="1" fill="#3880F0"/>
  <rect x="0" y="12" width="2" height="1" fill="#3880F0"/>
  <rect x="2" y="12" width="7" height="1" fill="#FFFFFF"/>
  <rect x="9" y="12" width="1" height="1" fill="#3880F0"/>
  <rect x="10" y="12" width="12" height="1" fill="#FFFFFF"/>
  <rect x="22" y="12" width="1" height="1" fill="#3880F0"/>
  <rect x="23" y="12" width="7" height="1" fill="#FFFFFF"/>
  <rect x="30" y="12" width="2" height="1" fill="#3880F0"/>
  <rect x="0" y="13" width="2" height="1" fill="#3880F0"/>
  <rect x="2" y="13" width="7" height="1" fill="#FFFFFF"/>
  <rect x="9" y="13" width="1" height="1" fill="#3880F0"/>
  <rect x="10" y="13" width="3" height="1" fill="#FFFFFF"/>
  <rect x="13" y="13" width="2" height="1" fill="#3880F0"/>
  <rect x="15" y="13" width="2" height="1" fill="#FFFFFF"/>
  <rect x="17" y="13" width="2" height="1" fill="#3880F0"/>
  <rect x="19" y="13" width="3" height="1" fill="#FFFFFF"/>
  <rect x="22" y="13" width="1" height="1" fill="#3880F0"/>
  <rect x="23" y="13" width="7" height="1" fill="#FFFFFF"/>
  <rect x="30" y="13" width="2" height="1" fill="#3880F0"/>
  <rect x="0" y="14" width="1" height="1" fill="#3880F0"/>
  <rect x="1" y="14" width="8" height="1" fill="#FFFFFF"/>
  <rect x="9" y="14" width="1" height="1" fill="#3880F0"/>
  <rect x="10" y="14" width="12" height="1" fill="#FFFFFF"/>
  <rect x="22" y="14" width="1" height="1" fill="#3880F0"/>
  <rect x="23" y="14" width="8" height="1" fill="#FFFFFF"/>
  <rect x="31" y="14" width="1" height="1" fill="#3880F0"/>
  <rect x="0" y="15" width="1" height="1" fill="#3880F0"/>
  <rect x="1" y="15" width="8" height="1" fill="#FFFFFF"/>
  <rect x="9" y="15" width="1" height="1" fill="#3880F0"/>
  <rect x="10" y="15" width="12" height="1" fill="#FFFFFF"/>
  <rect x="22" y="15" width="1" height="1" fill="#3880F0"/>
  <rect x="23" y="15" width="8" height="1" fill="#FFFFFF"/>
  <rect x="31" y="15" width="1" height="1" fill="#3880F0"/>
  <rect x="0" y="16" width="1" height="1" fill="#3880F0"/>
  <rect x="1" y="16" width="8" height="1" fill="#FFFFFF"/>
  <rect x="9" y="16" width="1" height="1" fill="#3880F0"/>
  <rect x="10" y="16" width="21" height="1" fill="#FFFFFF"/>
  <rect x="31" y="16" width="1" height="1" fill="#3880F0"/>
  <rect x="0" y="17" width="1" height="1" fill="#3880F0"/>
  <rect x="1" y="17" width="8" height="1" fill="#FFFFFF"/>
  <rect x="9" y="17" width="1" height="1" fill="#3880F0"/>
  <rect x="10" y="17" width="21" height="1" fill="#FFFFFF"/>
  <rect x="31" y="17" width="1" height="1" fill="#3880F0"/>
  <rect x="0" y="18" width="2" height="1" fill="#3880F0"/>
  <rect x="2" y="18" width="7" height="1" fill="#FFFFFF"/>
  <rect x="9" y="18" width="12" height="1" fill="#3880F0"/>
  <rect x="21" y="18" width="9" height="1" fill="#FFFFFF"/>
  <rect x="30" y="18" width="2" height="1" fill="#3880F0"/>
  <rect x="0" y="19" width="2" height="1" fill="#3880F0"/>
  <rect x="2" y="19" width="18" height="1" fill="#FFFFFF"/>
  <rect x="20" y="19" width="1" height="1" fill="#3880F0"/>
  <rect x="21" y="19" width="9" height="1" fill="#FFFFFF"/>
  <rect x="30" y="19" width="2" height="1" fill="#3880F0"/>
  <rect x="0" y="20" width="2" height="1" fill="#3880F0"/>
  <rect x="2" y="20" width="18" height="1" fill="#FFFFFF"/>
  <rect x="20" y="20" width="1" height="1" fill="#3880F0"/>
  <rect x="21" y="20" width="9" height="1" fill="#FFFFFF"/>
  <rect x="30" y="20" width="2" height="1" fill="#3880F0"/>
  <rect x="0" y="21" width="2" height="1" fill="#3880F0"/>
  <rect x="2" y="21" width="18" height="1" fill="#FFFFFF"/>
  <rect x="20" y="21" width="1" height="1" fill="#3880F0"/>
  <rect x="21" y="21" width="9" height="1" fill="#FFFFFF"/>
  <rect x="30" y="21" width="2" height="1" fill="#3880F0"/>
  <rect x="1" y="22" width="2" height="1" fill="#3880F0"/>
  <rect x="3" y="22" width="8" height="1" fill="#FFFFFF"/>
  <rect x="11" y="22" width="1" height="1" fill="#3880F0"/>
  <rect x="12" y="22" width="8" height="1" fill="#FFFFFF"/>
  <rect x="20" y="22" width="1" height="1" fill="#3880F0"/>
  <rect x="21" y="22" width="8" height="1" fill="#FFFFFF"/>
  <rect x="29" y="22" width="2" height="1" fill="#3880F0"/>
  <rect x="1" y="23" width="2" height="1" fill="#3880F0"/>
  <rect x="3" y="23" width="8" height="1" fill="#FFFFFF"/>
  <rect x="11" y="23" width="1" height="1" fill="#3880F0"/>
  <rect x="12" y="23" width="8" height="1" fill="#FFFFFF"/>
  <rect x="20" y="23" width="1" height="1" fill="#3880F0"/>
  <rect x="21" y="23" width="8" height="1" fill="#FFFFFF"/>
  <rect x="29" y="23" width="2" height="1" fill="#3880F0"/>
  <rect x="2" y="24" width="2" height="1" fill="#3880F0"/>
  <rect x="4" y="24" width="7" height="1" fill="#FFFFFF"/>
  <rect x="11" y="24" width="10" height="1" fill="#3880F0"/>
  <rect x="21" y="24" width="7" height="1" fill="#FFFFFF"/>
  <rect x="28" y="24" width="2" height="1" fill="#3880F0"/>
  <rect x="2" y="25" width="3" height="1" fill="#3880F0"/>
  <rect x="5" y="25" width="9" height="1" fill="#FFFFFF"/>
  <rect x="14" y="25" width="1" height="1" fill="#3880F0"/>
  <rect x="15" y="25" width="2" height="1" fill="#FFFFFF"/>
  <rect x="17" y="25" width="1" height="1" fill="#3880F0"/>
  <rect x="18" y="25" width="9" height="1" fill="#FFFFFF"/>
  <rect x="27" y="25" width="3" height="1" fill="#3880F0"/>
  <rect x="3" y="26" width="3" height="1" fill="#3880F0"/>
  <rect x="6" y="26" width="20" height="1" fill="#FFFFFF"/>
  <rect x="26" y="26" width="3" height="1" fill="#3880F0"/>
  <rect x="4" y="27" width="3" height="1" fill="#3880F0"/>
  <rect x="7" y="27" width="18" height="1" fill="#FFFFFF"/>
  <rect x="25" y="27" width="3" height="1" fill="#3880F0"/>
  <rect x="5" y="28" width="3" height="1" fill="#3880F0"/>
  <rect x="8" y="28" width="16" height="1" fill="#FFFFFF"/>
  <rect x="24" y="28" width="3" height="1" fill="#3880F0"/>
  <rect x="6" y="29" width="4" height="1" fill="#3880F0"/>
  <rect x="10" y="29" width="12" height="1" fill="#FFFFFF"/>
  <rect x="22" y="29" width="4" height="1" fill="#3880F0"/>
  <rect x="8" y="30" width="6" height="1" fill="#3880F0"/>
  <rect x="14" y="30" width="4" height="1" fill="#FFFFFF"/>
  <rect x="18" y="30" width="6" height="1" fill="#3880F0"/>
  <rect x="10" y="31" width="12" height="1" fill="#3880F0"/>
  </svg>
);

StoplightColor.displayName = "StoplightColor";
