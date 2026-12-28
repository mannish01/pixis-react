import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const ProtonMail = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="3" width="2" height="1"/>
  <rect x="30" y="3" width="2" height="1"/>
  <rect x="0" y="4" width="3" height="1"/>
  <rect x="29" y="4" width="3" height="1"/>
  <rect x="0" y="5" width="4" height="1"/>
  <rect x="28" y="5" width="4" height="1"/>
  <rect x="0" y="6" width="5" height="1"/>
  <rect x="27" y="6" width="5" height="1"/>
  <rect x="0" y="7" width="6" height="1"/>
  <rect x="27" y="7" width="5" height="1"/>
  <rect x="1" y="8" width="7" height="1"/>
  <rect x="24" y="8" width="1" height="1"/>
  <rect x="27" y="8" width="5" height="1"/>
  <rect x="2" y="9" width="7" height="1"/>
  <rect x="23" y="9" width="2" height="1"/>
  <rect x="27" y="9" width="5" height="1"/>
  <rect x="0" y="10" width="1" height="1"/>
  <rect x="4" y="10" width="6" height="1"/>
  <rect x="22" y="10" width="3" height="1"/>
  <rect x="27" y="10" width="5" height="1"/>
  <rect x="0" y="11" width="3" height="1"/>
  <rect x="5" y="11" width="6" height="1"/>
  <rect x="21" y="11" width="4" height="1"/>
  <rect x="27" y="11" width="5" height="1"/>
  <rect x="0" y="12" width="4" height="1"/>
  <rect x="6" y="12" width="6" height="1"/>
  <rect x="20" y="12" width="5" height="1"/>
  <rect x="27" y="12" width="5" height="1"/>
  <rect x="0" y="13" width="5" height="1"/>
  <rect x="7" y="13" width="6" height="1"/>
  <rect x="19" y="13" width="6" height="1"/>
  <rect x="27" y="13" width="5" height="1"/>
  <rect x="0" y="14" width="6" height="1"/>
  <rect x="8" y="14" width="7" height="1"/>
  <rect x="18" y="14" width="7" height="1"/>
  <rect x="27" y="14" width="5" height="1"/>
  <rect x="0" y="15" width="7" height="1"/>
  <rect x="9" y="15" width="5" height="1"/>
  <rect x="16" y="15" width="9" height="1"/>
  <rect x="27" y="15" width="5" height="1"/>
  <rect x="0" y="16" width="9" height="1"/>
  <rect x="11" y="16" width="2" height="1"/>
  <rect x="15" y="16" width="10" height="1"/>
  <rect x="27" y="16" width="5" height="1"/>
  <rect x="0" y="17" width="10" height="1"/>
  <rect x="14" y="17" width="11" height="1"/>
  <rect x="27" y="17" width="5" height="1"/>
  <rect x="0" y="18" width="25" height="1"/>
  <rect x="27" y="18" width="5" height="1"/>
  <rect x="0" y="19" width="25" height="1"/>
  <rect x="27" y="19" width="5" height="1"/>
  <rect x="0" y="20" width="25" height="1"/>
  <rect x="27" y="20" width="5" height="1"/>
  <rect x="0" y="21" width="25" height="1"/>
  <rect x="27" y="21" width="5" height="1"/>
  <rect x="0" y="22" width="25" height="1"/>
  <rect x="27" y="22" width="5" height="1"/>
  <rect x="0" y="23" width="25" height="1"/>
  <rect x="27" y="23" width="5" height="1"/>
  <rect x="0" y="24" width="25" height="1"/>
  <rect x="27" y="24" width="5" height="1"/>
  <rect x="0" y="25" width="25" height="1"/>
  <rect x="27" y="25" width="5" height="1"/>
  <rect x="0" y="26" width="25" height="1"/>
  <rect x="27" y="26" width="5" height="1"/>
  <rect x="1" y="27" width="24" height="1"/>
  <rect x="27" y="27" width="4" height="1"/>
  <rect x="2" y="28" width="23" height="1"/>
  <rect x="27" y="28" width="3" height="1"/>
  </svg>
);

ProtonMail.displayName = "ProtonMail";
