import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const RiderColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="8" y="0" width="2" height="1" fill="#DD1265"/>
  <rect x="10" y="0" width="2" height="1" fill="#FDB60D"/>
  <rect x="19" y="0" width="2" height="1" fill="#087CFA"/>
  <rect x="6" y="1" width="5" height="1" fill="#DD1265"/>
  <rect x="11" y="1" width="3" height="1" fill="#FDB60D"/>
  <rect x="18" y="1" width="3" height="1" fill="#087CFA"/>
  <rect x="5" y="2" width="6" height="1" fill="#DD1265"/>
  <rect x="11" y="2" width="4" height="1" fill="#FDB60D"/>
  <rect x="17" y="2" width="5" height="1" fill="#087CFA"/>
  <rect x="3" y="3" width="9" height="1" fill="#DD1265"/>
  <rect x="12" y="3" width="5" height="1" fill="#FDB60D"/>
  <rect x="17" y="3" width="5" height="1" fill="#087CFA"/>
  <rect x="2" y="4" width="11" height="1" fill="#DD1265"/>
  <rect x="13" y="4" width="3" height="1" fill="#FDB60D"/>
  <rect x="16" y="4" width="7" height="1" fill="#087CFA"/>
  <rect x="0" y="5" width="13" height="1" fill="#DD1265"/>
  <rect x="13" y="5" width="2" height="1" fill="#FDB60D"/>
  <rect x="15" y="5" width="8" height="1" fill="#087CFA"/>
  <rect x="0" y="6" width="6" height="1" fill="#DD1265"/>
  <rect x="6" y="6" width="20" height="1" fill="#000000"/>
  <rect x="0" y="7" width="6" height="1" fill="#DD1265"/>
  <rect x="6" y="7" width="20" height="1" fill="#000000"/>
  <rect x="0" y="8" width="6" height="1" fill="#DD1265"/>
  <rect x="6" y="8" width="20" height="1" fill="#000000"/>
  <rect x="0" y="9" width="6" height="1" fill="#DD1265"/>
  <rect x="6" y="9" width="2" height="1" fill="#000000"/>
  <rect x="8" y="9" width="6" height="1" fill="#FFFFFF"/>
  <rect x="14" y="9" width="2" height="1" fill="#000000"/>
  <rect x="16" y="9" width="6" height="1" fill="#FFFFFF"/>
  <rect x="22" y="9" width="4" height="1" fill="#000000"/>
  <rect x="26" y="9" width="2" height="1" fill="#FDB60D"/>
  <rect x="0" y="10" width="6" height="1" fill="#DD1265"/>
  <rect x="6" y="10" width="2" height="1" fill="#000000"/>
  <rect x="8" y="10" width="2" height="1" fill="#FFFFFF"/>
  <rect x="10" y="10" width="3" height="1" fill="#000000"/>
  <rect x="13" y="10" width="2" height="1" fill="#FFFFFF"/>
  <rect x="15" y="10" width="1" height="1" fill="#000000"/>
  <rect x="16" y="10" width="2" height="1" fill="#FFFFFF"/>
  <rect x="18" y="10" width="3" height="1" fill="#000000"/>
  <rect x="21" y="10" width="2" height="1" fill="#FFFFFF"/>
  <rect x="23" y="10" width="3" height="1" fill="#000000"/>
  <rect x="26" y="10" width="4" height="1" fill="#FDB60D"/>
  <rect x="0" y="11" width="6" height="1" fill="#DD1265"/>
  <rect x="6" y="11" width="2" height="1" fill="#000000"/>
  <rect x="8" y="11" width="2" height="1" fill="#FFFFFF"/>
  <rect x="10" y="11" width="3" height="1" fill="#000000"/>
  <rect x="13" y="11" width="2" height="1" fill="#FFFFFF"/>
  <rect x="15" y="11" width="1" height="1" fill="#000000"/>
  <rect x="16" y="11" width="2" height="1" fill="#FFFFFF"/>
  <rect x="18" y="11" width="3" height="1" fill="#000000"/>
  <rect x="21" y="11" width="2" height="1" fill="#FFFFFF"/>
  <rect x="23" y="11" width="3" height="1" fill="#000000"/>
  <rect x="26" y="11" width="6" height="1" fill="#FDB60D"/>
  <rect x="0" y="12" width="6" height="1" fill="#DD1265"/>
  <rect x="6" y="12" width="2" height="1" fill="#000000"/>
  <rect x="8" y="12" width="6" height="1" fill="#FFFFFF"/>
  <rect x="14" y="12" width="2" height="1" fill="#000000"/>
  <rect x="16" y="12" width="2" height="1" fill="#FFFFFF"/>
  <rect x="18" y="12" width="3" height="1" fill="#000000"/>
  <rect x="21" y="12" width="2" height="1" fill="#FFFFFF"/>
  <rect x="23" y="12" width="3" height="1" fill="#000000"/>
  <rect x="26" y="12" width="6" height="1" fill="#FDB60D"/>
  <rect x="1" y="13" width="5" height="1" fill="#DD1265"/>
  <rect x="6" y="13" width="2" height="1" fill="#000000"/>
  <rect x="8" y="13" width="5" height="1" fill="#FFFFFF"/>
  <rect x="13" y="13" width="3" height="1" fill="#000000"/>
  <rect x="16" y="13" width="2" height="1" fill="#FFFFFF"/>
  <rect x="18" y="13" width="3" height="1" fill="#000000"/>
  <rect x="21" y="13" width="2" height="1" fill="#FFFFFF"/>
  <rect x="23" y="13" width="3" height="1" fill="#000000"/>
  <rect x="26" y="13" width="6" height="1" fill="#FDB60D"/>
  <rect x="1" y="14" width="5" height="1" fill="#DD1265"/>
  <rect x="6" y="14" width="3" height="1" fill="#000000"/>
  <rect x="9" y="14" width="1" height="1" fill="#FFFFFF"/>
  <rect x="10" y="14" width="2" height="1" fill="#000000"/>
  <rect x="12" y="14" width="2" height="1" fill="#FFFFFF"/>
  <rect x="14" y="14" width="2" height="1" fill="#000000"/>
  <rect x="16" y="14" width="2" height="1" fill="#FFFFFF"/>
  <rect x="18" y="14" width="1" height="1" fill="#000000"/>
  <rect x="19" y="14" width="3" height="1" fill="#FFFFFF"/>
  <rect x="22" y="14" width="4" height="1" fill="#000000"/>
  <rect x="26" y="14" width="6" height="1" fill="#FDB60D"/>
  <rect x="1" y="15" width="5" height="1" fill="#DD1265"/>
  <rect x="6" y="15" width="3" height="1" fill="#000000"/>
  <rect x="9" y="15" width="1" height="1" fill="#FFFFFF"/>
  <rect x="10" y="15" width="3" height="1" fill="#000000"/>
  <rect x="13" y="15" width="2" height="1" fill="#FFFFFF"/>
  <rect x="15" y="15" width="1" height="1" fill="#000000"/>
  <rect x="16" y="15" width="5" height="1" fill="#FFFFFF"/>
  <rect x="21" y="15" width="5" height="1" fill="#000000"/>
  <rect x="26" y="15" width="1" height="1" fill="#087CFA"/>
  <rect x="27" y="15" width="4" height="1" fill="#FDB60D"/>
  <rect x="1" y="16" width="5" height="1" fill="#DD1265"/>
  <rect x="6" y="16" width="20" height="1" fill="#000000"/>
  <rect x="26" y="16" width="1" height="1" fill="#087CFA"/>
  <rect x="27" y="16" width="3" height="1" fill="#FDB60D"/>
  <rect x="30" y="16" width="1" height="1" fill="#FEB60C"/>
  <rect x="1" y="17" width="5" height="1" fill="#DD1265"/>
  <rect x="6" y="17" width="20" height="1" fill="#000000"/>
  <rect x="26" y="17" width="2" height="1" fill="#087CFA"/>
  <rect x="28" y="17" width="2" height="1" fill="#FDB60D"/>
  <rect x="1" y="18" width="5" height="1" fill="#DD1265"/>
  <rect x="6" y="18" width="20" height="1" fill="#000000"/>
  <rect x="26" y="18" width="2" height="1" fill="#087CFA"/>
  <rect x="28" y="18" width="1" height="1" fill="#FDB60D"/>
  <rect x="2" y="19" width="4" height="1" fill="#DD1265"/>
  <rect x="6" y="19" width="20" height="1" fill="#000000"/>
  <rect x="26" y="19" width="3" height="1" fill="#087CFA"/>
  <rect x="2" y="20" width="4" height="1" fill="#DD1265"/>
  <rect x="6" y="20" width="20" height="1" fill="#000000"/>
  <rect x="26" y="20" width="4" height="1" fill="#087CFA"/>
  <rect x="2" y="21" width="4" height="1" fill="#DD1265"/>
  <rect x="6" y="21" width="20" height="1" fill="#000000"/>
  <rect x="26" y="21" width="4" height="1" fill="#087CFA"/>
  <rect x="2" y="22" width="4" height="1" fill="#DD1265"/>
  <rect x="6" y="22" width="3" height="1" fill="#000000"/>
  <rect x="9" y="22" width="7" height="1" fill="#FFFFFF"/>
  <rect x="16" y="22" width="10" height="1" fill="#000000"/>
  <rect x="26" y="22" width="5" height="1" fill="#087CFA"/>
  <rect x="2" y="23" width="4" height="1" fill="#DD1265"/>
  <rect x="6" y="23" width="3" height="1" fill="#000000"/>
  <rect x="9" y="23" width="7" height="1" fill="#FFFFFF"/>
  <rect x="16" y="23" width="10" height="1" fill="#000000"/>
  <rect x="26" y="23" width="5" height="1" fill="#087CFA"/>
  <rect x="2" y="24" width="4" height="1" fill="#DD1265"/>
  <rect x="6" y="24" width="20" height="1" fill="#000000"/>
  <rect x="26" y="24" width="6" height="1" fill="#087CFA"/>
  <rect x="3" y="25" width="3" height="1" fill="#DD1265"/>
  <rect x="6" y="25" width="20" height="1" fill="#000000"/>
  <rect x="26" y="25" width="6" height="1" fill="#087CFA"/>
  <rect x="3" y="26" width="16" height="1" fill="#DD1265"/>
  <rect x="19" y="26" width="13" height="1" fill="#087CFA"/>
  <rect x="3" y="27" width="15" height="1" fill="#DD1265"/>
  <rect x="18" y="27" width="14" height="1" fill="#087CFA"/>
  <rect x="3" y="28" width="14" height="1" fill="#DD1265"/>
  <rect x="17" y="28" width="13" height="1" fill="#087CFA"/>
  <rect x="5" y="29" width="12" height="1" fill="#DD1265"/>
  <rect x="17" y="29" width="11" height="1" fill="#087CFA"/>
  <rect x="7" y="30" width="9" height="1" fill="#DD1265"/>
  <rect x="18" y="30" width="8" height="1" fill="#087CFA"/>
  <rect x="10" y="31" width="4" height="1" fill="#DD1265"/>
  <rect x="20" y="31" width="5" height="1" fill="#087CFA"/>
  </svg>
);

RiderColor.displayName = "RiderColor";
