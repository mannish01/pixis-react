import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Mastodon = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="8" y="0" width="16" height="1"/>
  <rect x="5" y="1" width="22" height="1"/>
  <rect x="4" y="2" width="24" height="1"/>
  <rect x="3" y="3" width="26" height="1"/>
  <rect x="2" y="4" width="28" height="1"/>
  <rect x="2" y="5" width="7" height="1"/>
  <rect x="14" y="5" width="5" height="1"/>
  <rect x="23" y="5" width="8" height="1"/>
  <rect x="1" y="6" width="7" height="1"/>
  <rect x="15" y="6" width="3" height="1"/>
  <rect x="25" y="6" width="6" height="1"/>
  <rect x="1" y="7" width="6" height="1"/>
  <rect x="16" y="7" width="1" height="1"/>
  <rect x="25" y="7" width="6" height="1"/>
  <rect x="1" y="8" width="6" height="1"/>
  <rect x="11" y="8" width="2" height="1"/>
  <rect x="20" y="8" width="1" height="1"/>
  <rect x="26" y="8" width="5" height="1"/>
  <rect x="1" y="9" width="6" height="1"/>
  <rect x="10" y="9" width="4" height="1"/>
  <rect x="18" y="9" width="4" height="1"/>
  <rect x="26" y="9" width="5" height="1"/>
  <rect x="1" y="10" width="5" height="1"/>
  <rect x="10" y="10" width="4" height="1"/>
  <rect x="18" y="10" width="5" height="1"/>
  <rect x="26" y="10" width="5" height="1"/>
  <rect x="1" y="11" width="5" height="1"/>
  <rect x="10" y="11" width="5" height="1"/>
  <rect x="18" y="11" width="5" height="1"/>
  <rect x="26" y="11" width="5" height="1"/>
  <rect x="1" y="12" width="5" height="1"/>
  <rect x="10" y="12" width="5" height="1"/>
  <rect x="18" y="12" width="5" height="1"/>
  <rect x="26" y="12" width="5" height="1"/>
  <rect x="1" y="13" width="5" height="1"/>
  <rect x="10" y="13" width="5" height="1"/>
  <rect x="18" y="13" width="5" height="1"/>
  <rect x="26" y="13" width="5" height="1"/>
  <rect x="1" y="14" width="5" height="1"/>
  <rect x="10" y="14" width="5" height="1"/>
  <rect x="18" y="14" width="5" height="1"/>
  <rect x="26" y="14" width="5" height="1"/>
  <rect x="1" y="15" width="5" height="1"/>
  <rect x="10" y="15" width="5" height="1"/>
  <rect x="18" y="15" width="5" height="1"/>
  <rect x="26" y="15" width="5" height="1"/>
  <rect x="1" y="16" width="5" height="1"/>
  <rect x="10" y="16" width="13" height="1"/>
  <rect x="26" y="16" width="5" height="1"/>
  <rect x="1" y="17" width="5" height="1"/>
  <rect x="10" y="17" width="13" height="1"/>
  <rect x="26" y="17" width="5" height="1"/>
  <rect x="1" y="18" width="5" height="1"/>
  <rect x="10" y="18" width="13" height="1"/>
  <rect x="26" y="18" width="5" height="1"/>
  <rect x="1" y="19" width="29" height="1"/>
  <rect x="1" y="20" width="29" height="1"/>
  <rect x="1" y="21" width="28" height="1"/>
  <rect x="2" y="22" width="26" height="1"/>
  <rect x="2" y="23" width="25" height="1"/>
  <rect x="2" y="24" width="8" height="1"/>
  <rect x="13" y="24" width="9" height="1"/>
  <rect x="2" y="25" width="8" height="1"/>
  <rect x="3" y="26" width="8" height="1"/>
  <rect x="4" y="27" width="8" height="1"/>
  <rect x="5" y="28" width="17" height="1"/>
  <rect x="6" y="29" width="16" height="1"/>
  <rect x="7" y="30" width="14" height="1"/>
  <rect x="10" y="31" width="9" height="1"/>
  </svg>
);

Mastodon.displayName = "Mastodon";
