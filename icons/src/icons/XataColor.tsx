import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const XataColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="0" width="3" height="1" fill="#FF0075"/>
  <rect x="27" y="0" width="3" height="1" fill="#0076FF"/>
  <rect x="2" y="1" width="4" height="1" fill="#FF0075"/>
  <rect x="26" y="1" width="4" height="1" fill="#0076FF"/>
  <rect x="1" y="2" width="6" height="1" fill="#FF0075"/>
  <rect x="25" y="2" width="6" height="1" fill="#0076FF"/>
  <rect x="1" y="3" width="7" height="1" fill="#FF0075"/>
  <rect x="24" y="3" width="7" height="1" fill="#0076FF"/>
  <rect x="0" y="4" width="9" height="1" fill="#FF0075"/>
  <rect x="23" y="4" width="9" height="1" fill="#0076FF"/>
  <rect x="0" y="5" width="10" height="1" fill="#FF0075"/>
  <rect x="22" y="5" width="10" height="1" fill="#0076FF"/>
  <rect x="0" y="6" width="11" height="1" fill="#FF0075"/>
  <rect x="21" y="6" width="11" height="1" fill="#0076FF"/>
  <rect x="0" y="7" width="12" height="1" fill="#FF0075"/>
  <rect x="20" y="7" width="12" height="1" fill="#0076FF"/>
  <rect x="0" y="8" width="13" height="1" fill="#FF0075"/>
  <rect x="19" y="8" width="13" height="1" fill="#0076FF"/>
  <rect x="0" y="9" width="14" height="1" fill="#FF0075"/>
  <rect x="18" y="9" width="14" height="1" fill="#0076FF"/>
  <rect x="0" y="10" width="14" height="1" fill="#FF0075"/>
  <rect x="18" y="10" width="14" height="1" fill="#0076FF"/>
  <rect x="0" y="11" width="15" height="1" fill="#FF0075"/>
  <rect x="17" y="11" width="15" height="1" fill="#0076FF"/>
  <rect x="0" y="12" width="15" height="1" fill="#FF0075"/>
  <rect x="17" y="12" width="15" height="1" fill="#0076FF"/>
  <rect x="1" y="13" width="15" height="1" fill="#FF0075"/>
  <rect x="16" y="13" width="15" height="1" fill="#0076FF"/>
  <rect x="1" y="14" width="15" height="1" fill="#FF0075"/>
  <rect x="16" y="14" width="15" height="1" fill="#0076FF"/>
  <rect x="2" y="15" width="14" height="1" fill="#FF0075"/>
  <rect x="16" y="15" width="14" height="1" fill="#0076FF"/>
  <rect x="3" y="16" width="13" height="1" fill="#FF0075"/>
  <rect x="16" y="16" width="13" height="1" fill="#0076FF"/>
  <rect x="2" y="17" width="2" height="1" fill="#FFBE0B"/>
  <rect x="4" y="17" width="12" height="1" fill="#FF0075"/>
  <rect x="16" y="17" width="12" height="1" fill="#0076FF"/>
  <rect x="28" y="17" width="2" height="1" fill="#06D6A0"/>
  <rect x="1" y="18" width="4" height="1" fill="#FFBE0B"/>
  <rect x="5" y="18" width="11" height="1" fill="#FF0075"/>
  <rect x="16" y="18" width="11" height="1" fill="#0076FF"/>
  <rect x="27" y="18" width="4" height="1" fill="#06D6A0"/>
  <rect x="1" y="19" width="5" height="1" fill="#FFBE0B"/>
  <rect x="6" y="19" width="10" height="1" fill="#FF0075"/>
  <rect x="16" y="19" width="10" height="1" fill="#0076FF"/>
  <rect x="26" y="19" width="5" height="1" fill="#06D6A0"/>
  <rect x="1" y="20" width="6" height="1" fill="#FFBE0B"/>
  <rect x="7" y="20" width="8" height="1" fill="#FF0075"/>
  <rect x="17" y="20" width="8" height="1" fill="#0076FF"/>
  <rect x="25" y="20" width="6" height="1" fill="#06D6A0"/>
  <rect x="0" y="21" width="8" height="1" fill="#FFBE0B"/>
  <rect x="8" y="21" width="7" height="1" fill="#FF0075"/>
  <rect x="17" y="21" width="7" height="1" fill="#0076FF"/>
  <rect x="24" y="21" width="8" height="1" fill="#06D6A0"/>
  <rect x="0" y="22" width="9" height="1" fill="#FFBE0B"/>
  <rect x="9" y="22" width="6" height="1" fill="#FF0075"/>
  <rect x="17" y="22" width="6" height="1" fill="#0076FF"/>
  <rect x="23" y="22" width="9" height="1" fill="#06D6A0"/>
  <rect x="0" y="23" width="10" height="1" fill="#FFBE0B"/>
  <rect x="10" y="23" width="4" height="1" fill="#FF0075"/>
  <rect x="18" y="23" width="4" height="1" fill="#0076FF"/>
  <rect x="22" y="23" width="10" height="1" fill="#06D6A0"/>
  <rect x="0" y="24" width="11" height="1" fill="#FFBE0B"/>
  <rect x="11" y="24" width="2" height="1" fill="#FF0075"/>
  <rect x="19" y="24" width="2" height="1" fill="#0076FF"/>
  <rect x="21" y="24" width="11" height="1" fill="#06D6A0"/>
  <rect x="1" y="25" width="11" height="1" fill="#FFBE0B"/>
  <rect x="12" y="25" width="1" height="1" fill="#FF0076"/>
  <rect x="20" y="25" width="11" height="1" fill="#06D6A0"/>
  <rect x="1" y="26" width="11" height="1" fill="#FFBE0B"/>
  <rect x="21" y="26" width="10" height="1" fill="#06D6A0"/>
  <rect x="1" y="27" width="10" height="1" fill="#FFBE0B"/>
  <rect x="22" y="27" width="9" height="1" fill="#06D6A0"/>
  <rect x="2" y="28" width="8" height="1" fill="#FFBE0B"/>
  <rect x="23" y="28" width="7" height="1" fill="#06D6A0"/>
  <rect x="2" y="29" width="7" height="1" fill="#FFBE0B"/>
  <rect x="24" y="29" width="6" height="1" fill="#06D6A0"/>
  <rect x="3" y="30" width="5" height="1" fill="#FFBE0B"/>
  <rect x="25" y="30" width="4" height="1" fill="#06D6A0"/>
  <rect x="4" y="31" width="2" height="1" fill="#FFBE0B"/>
  <rect x="6" y="31" width="1" height="1" fill="#FFBD0A"/>
  <rect x="25" y="31" width="3" height="1" fill="#06D6A0"/>
  </svg>
);

XataColor.displayName = "XataColor";
