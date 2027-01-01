import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Codex = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="11" y="0" width="6" height="1"/>
  <rect x="9" y="1" width="10" height="1"/>
  <rect x="8" y="2" width="16" height="1"/>
  <rect x="7" y="3" width="19" height="1"/>
  <rect x="7" y="4" width="20" height="1"/>
  <rect x="6" y="5" width="22" height="1"/>
  <rect x="5" y="6" width="24" height="1"/>
  <rect x="3" y="7" width="26" height="1"/>
  <rect x="2" y="8" width="28" height="1"/>
  <rect x="1" y="9" width="29" height="1"/>
  <rect x="1" y="10" width="29" height="1"/>
  <rect x="0" y="11" width="8" height="1"/>
  <rect x="10" y="11" width="20" height="1"/>
  <rect x="0" y="12" width="8" height="1"/>
  <rect x="11" y="12" width="19" height="1"/>
  <rect x="0" y="13" width="8" height="1"/>
  <rect x="11" y="13" width="20" height="1"/>
  <rect x="0" y="14" width="9" height="1"/>
  <rect x="12" y="14" width="19" height="1"/>
  <rect x="0" y="15" width="10" height="1"/>
  <rect x="12" y="15" width="20" height="1"/>
  <rect x="0" y="16" width="10" height="1"/>
  <rect x="12" y="16" width="20" height="1"/>
  <rect x="1" y="17" width="8" height="1"/>
  <rect x="12" y="17" width="20" height="1"/>
  <rect x="1" y="18" width="8" height="1"/>
  <rect x="11" y="18" width="21" height="1"/>
  <rect x="2" y="19" width="6" height="1"/>
  <rect x="11" y="19" width="6" height="1"/>
  <rect x="24" y="19" width="8" height="1"/>
  <rect x="2" y="20" width="6" height="1"/>
  <rect x="10" y="20" width="6" height="1"/>
  <rect x="25" y="20" width="7" height="1"/>
  <rect x="2" y="21" width="6" height="1"/>
  <rect x="9" y="21" width="7" height="1"/>
  <rect x="24" y="21" width="7" height="1"/>
  <rect x="2" y="22" width="29" height="1"/>
  <rect x="2" y="23" width="28" height="1"/>
  <rect x="3" y="24" width="26" height="1"/>
  <rect x="3" y="25" width="24" height="1"/>
  <rect x="4" y="26" width="22" height="1"/>
  <rect x="4" y="27" width="21" height="1"/>
  <rect x="6" y="28" width="19" height="1"/>
  <rect x="8" y="29" width="16" height="1"/>
  <rect x="13" y="30" width="10" height="1"/>
  <rect x="15" y="31" width="6" height="1"/>
  </svg>
);

Codex.displayName = "Codex";
