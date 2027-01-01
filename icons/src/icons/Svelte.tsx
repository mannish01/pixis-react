import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Svelte = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="16" y="0" width="7" height="1"/>
  <rect x="14" y="1" width="11" height="1"/>
  <rect x="13" y="2" width="13" height="1"/>
  <rect x="11" y="3" width="16" height="1"/>
  <rect x="10" y="4" width="7" height="1"/>
  <rect x="23" y="4" width="5" height="1"/>
  <rect x="8" y="5" width="7" height="1"/>
  <rect x="24" y="5" width="4" height="1"/>
  <rect x="7" y="6" width="7" height="1"/>
  <rect x="25" y="6" width="4" height="1"/>
  <rect x="5" y="7" width="7" height="1"/>
  <rect x="25" y="7" width="4" height="1"/>
  <rect x="5" y="8" width="5" height="1"/>
  <rect x="18" y="8" width="3" height="1"/>
  <rect x="25" y="8" width="4" height="1"/>
  <rect x="4" y="9" width="5" height="1"/>
  <rect x="16" y="9" width="6" height="1"/>
  <rect x="26" y="9" width="3" height="1"/>
  <rect x="4" y="10" width="4" height="1"/>
  <rect x="15" y="10" width="9" height="1"/>
  <rect x="25" y="10" width="4" height="1"/>
  <rect x="3" y="11" width="4" height="1"/>
  <rect x="13" y="11" width="16" height="1"/>
  <rect x="3" y="12" width="4" height="1"/>
  <rect x="12" y="12" width="17" height="1"/>
  <rect x="3" y="13" width="4" height="1"/>
  <rect x="11" y="13" width="5" height="1"/>
  <rect x="22" y="13" width="6" height="1"/>
  <rect x="3" y="14" width="4" height="1"/>
  <rect x="11" y="14" width="4" height="1"/>
  <rect x="24" y="14" width="4" height="1"/>
  <rect x="3" y="15" width="4" height="1"/>
  <rect x="12" y="15" width="1" height="1"/>
  <rect x="24" y="15" width="4" height="1"/>
  <rect x="4" y="16" width="4" height="1"/>
  <rect x="19" y="16" width="1" height="1"/>
  <rect x="25" y="16" width="4" height="1"/>
  <rect x="4" y="17" width="4" height="1"/>
  <rect x="17" y="17" width="4" height="1"/>
  <rect x="25" y="17" width="4" height="1"/>
  <rect x="4" y="18" width="6" height="1"/>
  <rect x="16" y="18" width="5" height="1"/>
  <rect x="25" y="18" width="4" height="1"/>
  <rect x="3" y="19" width="17" height="1"/>
  <rect x="25" y="19" width="4" height="1"/>
  <rect x="3" y="20" width="16" height="1"/>
  <rect x="25" y="20" width="4" height="1"/>
  <rect x="3" y="21" width="4" height="1"/>
  <rect x="8" y="21" width="9" height="1"/>
  <rect x="24" y="21" width="4" height="1"/>
  <rect x="3" y="22" width="3" height="1"/>
  <rect x="10" y="22" width="6" height="1"/>
  <rect x="23" y="22" width="5" height="1"/>
  <rect x="3" y="23" width="3" height="1"/>
  <rect x="11" y="23" width="3" height="1"/>
  <rect x="22" y="23" width="5" height="1"/>
  <rect x="3" y="24" width="4" height="1"/>
  <rect x="20" y="24" width="7" height="1"/>
  <rect x="3" y="25" width="4" height="1"/>
  <rect x="18" y="25" width="7" height="1"/>
  <rect x="4" y="26" width="4" height="1"/>
  <rect x="17" y="26" width="7" height="1"/>
  <rect x="4" y="27" width="5" height="1"/>
  <rect x="15" y="27" width="7" height="1"/>
  <rect x="5" y="28" width="16" height="1"/>
  <rect x="6" y="29" width="13" height="1"/>
  <rect x="7" y="30" width="11" height="1"/>
  <rect x="9" y="31" width="7" height="1"/>
  </svg>
);

Svelte.displayName = "Svelte";
