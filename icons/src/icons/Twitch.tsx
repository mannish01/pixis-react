import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Twitch = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="8" y="0" width="22" height="1"/>
  <rect x="7" y="1" width="23" height="1"/>
  <rect x="6" y="2" width="3" height="1"/>
  <rect x="27" y="2" width="3" height="1"/>
  <rect x="5" y="3" width="4" height="1"/>
  <rect x="27" y="3" width="3" height="1"/>
  <rect x="4" y="4" width="5" height="1"/>
  <rect x="27" y="4" width="3" height="1"/>
  <rect x="3" y="5" width="6" height="1"/>
  <rect x="27" y="5" width="3" height="1"/>
  <rect x="2" y="6" width="7" height="1"/>
  <rect x="16" y="6" width="2" height="1"/>
  <rect x="22" y="6" width="2" height="1"/>
  <rect x="27" y="6" width="3" height="1"/>
  <rect x="2" y="7" width="7" height="1"/>
  <rect x="15" y="7" width="3" height="1"/>
  <rect x="22" y="7" width="2" height="1"/>
  <rect x="27" y="7" width="3" height="1"/>
  <rect x="2" y="8" width="7" height="1"/>
  <rect x="15" y="8" width="3" height="1"/>
  <rect x="22" y="8" width="2" height="1"/>
  <rect x="27" y="8" width="3" height="1"/>
  <rect x="2" y="9" width="7" height="1"/>
  <rect x="15" y="9" width="3" height="1"/>
  <rect x="22" y="9" width="2" height="1"/>
  <rect x="27" y="9" width="3" height="1"/>
  <rect x="2" y="10" width="7" height="1"/>
  <rect x="15" y="10" width="3" height="1"/>
  <rect x="22" y="10" width="2" height="1"/>
  <rect x="27" y="10" width="3" height="1"/>
  <rect x="2" y="11" width="7" height="1"/>
  <rect x="15" y="11" width="3" height="1"/>
  <rect x="22" y="11" width="2" height="1"/>
  <rect x="27" y="11" width="3" height="1"/>
  <rect x="2" y="12" width="7" height="1"/>
  <rect x="15" y="12" width="3" height="1"/>
  <rect x="22" y="12" width="2" height="1"/>
  <rect x="27" y="12" width="3" height="1"/>
  <rect x="2" y="13" width="7" height="1"/>
  <rect x="27" y="13" width="3" height="1"/>
  <rect x="2" y="14" width="7" height="1"/>
  <rect x="27" y="14" width="3" height="1"/>
  <rect x="2" y="15" width="7" height="1"/>
  <rect x="27" y="15" width="3" height="1"/>
  <rect x="2" y="16" width="7" height="1"/>
  <rect x="26" y="16" width="3" height="1"/>
  <rect x="2" y="17" width="7" height="1"/>
  <rect x="25" y="17" width="3" height="1"/>
  <rect x="2" y="18" width="7" height="1"/>
  <rect x="24" y="18" width="3" height="1"/>
  <rect x="2" y="19" width="12" height="1"/>
  <rect x="18" y="19" width="8" height="1"/>
  <rect x="2" y="20" width="12" height="1"/>
  <rect x="17" y="20" width="8" height="1"/>
  <rect x="2" y="21" width="12" height="1"/>
  <rect x="16" y="21" width="8" height="1"/>
  <rect x="2" y="22" width="12" height="1"/>
  <rect x="15" y="22" width="8" height="1"/>
  <rect x="2" y="23" width="20" height="1"/>
  <rect x="2" y="24" width="19" height="1"/>
  <rect x="2" y="25" width="18" height="1"/>
  <rect x="9" y="26" width="6" height="1"/>
  <rect x="9" y="27" width="5" height="1"/>
  <rect x="9" y="28" width="4" height="1"/>
  <rect x="9" y="29" width="3" height="1"/>
  <rect x="9" y="30" width="2" height="1"/>
  </svg>
);

Twitch.displayName = "Twitch";
