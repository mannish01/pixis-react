import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const PusherColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="14" y="0" width="4" height="1" fill="#300D4F"/>
  <rect x="14" y="1" width="6" height="1" fill="#300D4F"/>
  <rect x="10" y="2" width="3" height="1" fill="#300D4F"/>
  <rect x="15" y="2" width="7" height="1" fill="#300D4F"/>
  <rect x="9" y="3" width="6" height="1" fill="#300D4F"/>
  <rect x="17" y="3" width="6" height="1" fill="#300D4F"/>
  <rect x="7" y="4" width="2" height="1" fill="#300D4F"/>
  <rect x="10" y="4" width="7" height="1" fill="#300D4F"/>
  <rect x="18" y="4" width="7" height="1" fill="#300D4F"/>
  <rect x="5" y="5" width="5" height="1" fill="#300D4F"/>
  <rect x="12" y="5" width="7" height="1" fill="#300D4F"/>
  <rect x="20" y="5" width="7" height="1" fill="#300D4F"/>
  <rect x="5" y="6" width="7" height="1" fill="#300D4F"/>
  <rect x="14" y="6" width="6" height="1" fill="#300D4F"/>
  <rect x="22" y="6" width="5" height="1" fill="#300D4F"/>
  <rect x="5" y="7" width="9" height="1" fill="#300D4F"/>
  <rect x="15" y="7" width="12" height="1" fill="#300D4F"/>
  <rect x="5" y="8" width="3" height="1" fill="#300D4F"/>
  <rect x="9" y="8" width="6" height="1" fill="#300D4F"/>
  <rect x="17" y="8" width="10" height="1" fill="#300D4F"/>
  <rect x="5" y="9" width="3" height="1" fill="#300D4F"/>
  <rect x="9" y="9" width="8" height="1" fill="#300D4F"/>
  <rect x="19" y="9" width="7" height="1" fill="#300D4F"/>
  <rect x="5" y="10" width="3" height="1" fill="#300D4F"/>
  <rect x="9" y="10" width="15" height="1" fill="#300D4F"/>
  <rect x="25" y="10" width="1" height="1" fill="#310C4F"/>
  <rect x="26" y="10" width="1" height="1" fill="#300D4F"/>
  <rect x="5" y="11" width="3" height="1" fill="#300D4F"/>
  <rect x="9" y="11" width="3" height="1" fill="#300D4F"/>
  <rect x="13" y="11" width="1" height="1" fill="#300E4E"/>
  <rect x="14" y="11" width="8" height="1" fill="#300D4F"/>
  <rect x="24" y="11" width="3" height="1" fill="#300D4F"/>
  <rect x="5" y="12" width="3" height="1" fill="#300D4F"/>
  <rect x="9" y="12" width="3" height="1" fill="#300D4F"/>
  <rect x="13" y="12" width="1" height="1" fill="#300E4E"/>
  <rect x="14" y="12" width="6" height="1" fill="#300D4F"/>
  <rect x="20" y="12" width="1" height="1" fill="#300D4E"/>
  <rect x="22" y="12" width="5" height="1" fill="#300D4F"/>
  <rect x="5" y="13" width="3" height="1" fill="#300D4F"/>
  <rect x="9" y="13" width="3" height="1" fill="#300D4F"/>
  <rect x="13" y="13" width="1" height="1" fill="#300E4E"/>
  <rect x="14" y="13" width="5" height="1" fill="#300D4F"/>
  <rect x="20" y="13" width="7" height="1" fill="#300D4F"/>
  <rect x="5" y="14" width="3" height="1" fill="#300D4F"/>
  <rect x="9" y="14" width="3" height="1" fill="#300D4F"/>
  <rect x="13" y="14" width="1" height="1" fill="#300E4E"/>
  <rect x="14" y="14" width="3" height="1" fill="#300D4F"/>
  <rect x="19" y="14" width="6" height="1" fill="#300D4F"/>
  <rect x="5" y="15" width="3" height="1" fill="#300D4F"/>
  <rect x="9" y="15" width="3" height="1" fill="#300D4F"/>
  <rect x="13" y="15" width="1" height="1" fill="#300E4E"/>
  <rect x="14" y="15" width="2" height="1" fill="#300D4F"/>
  <rect x="17" y="15" width="7" height="1" fill="#300D4F"/>
  <rect x="25" y="15" width="2" height="1" fill="#300D4F"/>
  <rect x="5" y="16" width="3" height="1" fill="#300D4F"/>
  <rect x="9" y="16" width="3" height="1" fill="#300D4F"/>
  <rect x="13" y="16" width="1" height="1" fill="#300E4E"/>
  <rect x="14" y="16" width="8" height="1" fill="#300D4F"/>
  <rect x="23" y="16" width="4" height="1" fill="#300D4F"/>
  <rect x="5" y="17" width="3" height="1" fill="#300D4F"/>
  <rect x="9" y="17" width="3" height="1" fill="#300D4F"/>
  <rect x="13" y="17" width="1" height="1" fill="#300E4E"/>
  <rect x="14" y="17" width="6" height="1" fill="#300D4F"/>
  <rect x="22" y="17" width="5" height="1" fill="#300D4F"/>
  <rect x="5" y="18" width="3" height="1" fill="#300D4F"/>
  <rect x="9" y="18" width="3" height="1" fill="#300D4F"/>
  <rect x="13" y="18" width="1" height="1" fill="#300E4E"/>
  <rect x="14" y="18" width="4" height="1" fill="#300D4F"/>
  <rect x="20" y="18" width="7" height="1" fill="#300D4F"/>
  <rect x="5" y="19" width="3" height="1" fill="#300D4F"/>
  <rect x="9" y="19" width="3" height="1" fill="#300D4F"/>
  <rect x="13" y="19" width="1" height="1" fill="#300E4E"/>
  <rect x="14" y="19" width="3" height="1" fill="#300D4F"/>
  <rect x="18" y="19" width="7" height="1" fill="#300D4F"/>
  <rect x="5" y="20" width="3" height="1" fill="#300D4F"/>
  <rect x="9" y="20" width="3" height="1" fill="#300D4F"/>
  <rect x="13" y="20" width="1" height="1" fill="#300E4E"/>
  <rect x="14" y="20" width="2" height="1" fill="#300D4F"/>
  <rect x="16" y="20" width="1" height="1" fill="#300E50"/>
  <rect x="17" y="20" width="6" height="1" fill="#300D4F"/>
  <rect x="5" y="21" width="3" height="1" fill="#300D4F"/>
  <rect x="9" y="21" width="3" height="1" fill="#300D4F"/>
  <rect x="13" y="21" width="1" height="1" fill="#300E4E"/>
  <rect x="14" y="21" width="7" height="1" fill="#300D4F"/>
  <rect x="5" y="22" width="3" height="1" fill="#300D4F"/>
  <rect x="9" y="22" width="3" height="1" fill="#300D4F"/>
  <rect x="13" y="22" width="1" height="1" fill="#300E4E"/>
  <rect x="14" y="22" width="6" height="1" fill="#300D4F"/>
  <rect x="5" y="23" width="3" height="1" fill="#300D4F"/>
  <rect x="9" y="23" width="3" height="1" fill="#300D4F"/>
  <rect x="13" y="23" width="1" height="1" fill="#300E4E"/>
  <rect x="14" y="23" width="4" height="1" fill="#300D4F"/>
  <rect x="5" y="24" width="3" height="1" fill="#300D4F"/>
  <rect x="9" y="24" width="3" height="1" fill="#300D4F"/>
  <rect x="13" y="24" width="1" height="1" fill="#300E4E"/>
  <rect x="14" y="24" width="2" height="1" fill="#300D4F"/>
  <rect x="5" y="25" width="3" height="1" fill="#300D4F"/>
  <rect x="9" y="25" width="3" height="1" fill="#300D4F"/>
  <rect x="13" y="25" width="1" height="1" fill="#300E4E"/>
  <rect x="14" y="25" width="2" height="1" fill="#300D4F"/>
  <rect x="5" y="26" width="3" height="1" fill="#300D4F"/>
  <rect x="9" y="26" width="3" height="1" fill="#300D4F"/>
  <rect x="13" y="26" width="1" height="1" fill="#300E4E"/>
  <rect x="14" y="26" width="2" height="1" fill="#300D4F"/>
  <rect x="7" y="27" width="1" height="1" fill="#300D4F"/>
  <rect x="9" y="27" width="3" height="1" fill="#300D4F"/>
  <rect x="13" y="27" width="1" height="1" fill="#300E4E"/>
  <rect x="14" y="27" width="2" height="1" fill="#300D4F"/>
  <rect x="9" y="28" width="3" height="1" fill="#300D4F"/>
  <rect x="13" y="28" width="1" height="1" fill="#300E4E"/>
  <rect x="14" y="28" width="2" height="1" fill="#300D4F"/>
  <rect x="10" y="29" width="2" height="1" fill="#300D4F"/>
  <rect x="13" y="29" width="1" height="1" fill="#300E4E"/>
  <rect x="14" y="29" width="2" height="1" fill="#300D4F"/>
  <rect x="13" y="30" width="3" height="1" fill="#300D4F"/>
  <rect x="14" y="31" width="2" height="1" fill="#300D4F"/>
  </svg>
);

PusherColor.displayName = "PusherColor";
