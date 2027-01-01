import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const DirectusColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="0" width="8" height="1" fill="#A366F1"/>
  <rect x="8" y="0" width="24" height="1" fill="#B36EEE"/>
  <rect x="0" y="1" width="13" height="1" fill="#A366F1"/>
  <rect x="13" y="1" width="19" height="1" fill="#B36EEE"/>
  <rect x="0" y="2" width="18" height="1" fill="#A366F1"/>
  <rect x="18" y="2" width="14" height="1" fill="#B36EEE"/>
  <rect x="0" y="3" width="22" height="1" fill="#A366F1"/>
  <rect x="22" y="3" width="10" height="1" fill="#B36EEE"/>
  <rect x="0" y="4" width="25" height="1" fill="#A366F1"/>
  <rect x="25" y="4" width="7" height="1" fill="#B36EEE"/>
  <rect x="0" y="5" width="27" height="1" fill="#A366F1"/>
  <rect x="27" y="5" width="5" height="1" fill="#B36EEE"/>
  <rect x="0" y="6" width="4" height="1" fill="#945EF5"/>
  <rect x="4" y="6" width="25" height="1" fill="#A366F1"/>
  <rect x="29" y="6" width="3" height="1" fill="#B36EEE"/>
  <rect x="0" y="7" width="9" height="1" fill="#945EF5"/>
  <rect x="9" y="7" width="22" height="1" fill="#A366F1"/>
  <rect x="31" y="7" width="1" height="1" fill="#B36EEE"/>
  <rect x="0" y="8" width="14" height="1" fill="#945EF5"/>
  <rect x="14" y="8" width="1" height="1" fill="#A366F1"/>
  <rect x="15" y="8" width="3" height="1" fill="#FFFFFF"/>
  <rect x="18" y="8" width="14" height="1" fill="#A366F1"/>
  <rect x="0" y="9" width="15" height="1" fill="#945EF5"/>
  <rect x="15" y="9" width="7" height="1" fill="#FFFFFF"/>
  <rect x="22" y="9" width="10" height="1" fill="#A366F1"/>
  <rect x="0" y="10" width="14" height="1" fill="#945EF5"/>
  <rect x="14" y="10" width="10" height="1" fill="#FFFFFF"/>
  <rect x="24" y="10" width="8" height="1" fill="#A366F1"/>
  <rect x="0" y="11" width="15" height="1" fill="#945EF5"/>
  <rect x="15" y="11" width="10" height="1" fill="#FFFFFF"/>
  <rect x="25" y="11" width="2" height="1" fill="#945EF5"/>
  <rect x="27" y="11" width="5" height="1" fill="#A366F1"/>
  <rect x="0" y="12" width="2" height="1" fill="#8555F8"/>
  <rect x="2" y="12" width="6" height="1" fill="#945EF5"/>
  <rect x="8" y="12" width="2" height="1" fill="#FFFFFF"/>
  <rect x="10" y="12" width="10" height="1" fill="#945EF5"/>
  <rect x="20" y="12" width="6" height="1" fill="#FFFFFF"/>
  <rect x="26" y="12" width="3" height="1" fill="#945EF5"/>
  <rect x="29" y="12" width="3" height="1" fill="#A366F1"/>
  <rect x="0" y="13" width="6" height="1" fill="#8555F8"/>
  <rect x="6" y="13" width="2" height="1" fill="#945EF5"/>
  <rect x="8" y="13" width="6" height="1" fill="#FFFFFF"/>
  <rect x="14" y="13" width="6" height="1" fill="#945EF5"/>
  <rect x="20" y="13" width="7" height="1" fill="#FFFFFF"/>
  <rect x="27" y="13" width="3" height="1" fill="#945EF5"/>
  <rect x="30" y="13" width="2" height="1" fill="#A366F1"/>
  <rect x="0" y="14" width="9" height="1" fill="#8555F8"/>
  <rect x="9" y="14" width="17" height="1" fill="#FFFFFF"/>
  <rect x="26" y="14" width="6" height="1" fill="#945EF5"/>
  <rect x="0" y="15" width="9" height="1" fill="#8555F8"/>
  <rect x="9" y="15" width="14" height="1" fill="#FFFFFF"/>
  <rect x="23" y="15" width="9" height="1" fill="#945EF5"/>
  <rect x="0" y="16" width="9" height="1" fill="#8555F8"/>
  <rect x="9" y="16" width="14" height="1" fill="#FFFFFF"/>
  <rect x="23" y="16" width="1" height="1" fill="#8555F8"/>
  <rect x="24" y="16" width="8" height="1" fill="#945EF5"/>
  <rect x="0" y="17" width="8" height="1" fill="#8555F8"/>
  <rect x="8" y="17" width="15" height="1" fill="#FFFFFF"/>
  <rect x="23" y="17" width="3" height="1" fill="#8555F8"/>
  <rect x="26" y="17" width="6" height="1" fill="#945EF5"/>
  <rect x="0" y="18" width="7" height="1" fill="#8555F8"/>
  <rect x="7" y="18" width="6" height="1" fill="#FFFFFF"/>
  <rect x="13" y="18" width="2" height="1" fill="#8555F8"/>
  <rect x="15" y="18" width="11" height="1" fill="#FFFFFF"/>
  <rect x="26" y="18" width="3" height="1" fill="#8555F8"/>
  <rect x="29" y="18" width="3" height="1" fill="#945EF5"/>
  <rect x="0" y="19" width="6" height="1" fill="#8555F8"/>
  <rect x="6" y="19" width="6" height="1" fill="#FFFFFF"/>
  <rect x="12" y="19" width="5" height="1" fill="#8555F8"/>
  <rect x="17" y="19" width="10" height="1" fill="#FFFFFF"/>
  <rect x="27" y="19" width="3" height="1" fill="#8555F8"/>
  <rect x="30" y="19" width="2" height="1" fill="#945EF5"/>
  <rect x="0" y="20" width="4" height="1" fill="#754DFC"/>
  <rect x="4" y="20" width="1" height="1" fill="#8555F8"/>
  <rect x="5" y="20" width="3" height="1" fill="#FFFFFF"/>
  <rect x="8" y="20" width="13" height="1" fill="#8555F8"/>
  <rect x="21" y="20" width="3" height="1" fill="#FFFFFF"/>
  <rect x="24" y="20" width="2" height="1" fill="#8555F8"/>
  <rect x="26" y="20" width="2" height="1" fill="#FFFFFF"/>
  <rect x="28" y="20" width="4" height="1" fill="#8555F8"/>
  <rect x="0" y="21" width="5" height="1" fill="#754DFC"/>
  <rect x="5" y="21" width="2" height="1" fill="#FFFFFF"/>
  <rect x="7" y="21" width="4" height="1" fill="#754DFC"/>
  <rect x="11" y="21" width="16" height="1" fill="#8555F8"/>
  <rect x="27" y="21" width="1" height="1" fill="#FFFFFF"/>
  <rect x="28" y="21" width="4" height="1" fill="#8555F8"/>
  <rect x="0" y="22" width="4" height="1" fill="#754DFC"/>
  <rect x="4" y="22" width="2" height="1" fill="#FFFFFF"/>
  <rect x="6" y="22" width="13" height="1" fill="#754DFC"/>
  <rect x="19" y="22" width="13" height="1" fill="#8555F8"/>
  <rect x="0" y="23" width="4" height="1" fill="#754DFC"/>
  <rect x="4" y="23" width="1" height="1" fill="#FFFFFF"/>
  <rect x="5" y="23" width="19" height="1" fill="#754DFC"/>
  <rect x="24" y="23" width="8" height="1" fill="#8555F8"/>
  <rect x="0" y="24" width="27" height="1" fill="#754DFC"/>
  <rect x="27" y="24" width="5" height="1" fill="#8555F8"/>
  <rect x="0" y="25" width="30" height="1" fill="#754DFC"/>
  <rect x="30" y="25" width="2" height="1" fill="#8555F8"/>
  <rect x="0" y="26" width="31" height="1" fill="#754DFC"/>
  <rect x="31" y="26" width="1" height="1" fill="#8555F8"/>
  <rect x="0" y="27" width="5" height="1" fill="#6644FF"/>
  <rect x="5" y="27" width="27" height="1" fill="#754DFC"/>
  <rect x="0" y="28" width="15" height="1" fill="#6644FF"/>
  <rect x="15" y="28" width="17" height="1" fill="#754DFC"/>
  <rect x="0" y="29" width="24" height="1" fill="#6644FF"/>
  <rect x="24" y="29" width="8" height="1" fill="#754DFC"/>
  <rect x="0" y="30" width="27" height="1" fill="#6644FF"/>
  <rect x="27" y="30" width="5" height="1" fill="#754DFC"/>
  <rect x="0" y="31" width="30" height="1" fill="#6644FF"/>
  <rect x="30" y="31" width="2" height="1" fill="#754DFC"/>
  </svg>
);

DirectusColor.displayName = "DirectusColor";
