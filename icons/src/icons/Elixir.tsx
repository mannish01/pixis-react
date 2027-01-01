import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Elixir = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="16" y="0" width="1" height="1"/>
  <rect x="15" y="1" width="2" height="1"/>
  <rect x="14" y="2" width="3" height="1"/>
  <rect x="13" y="3" width="4" height="1"/>
  <rect x="12" y="4" width="5" height="1"/>
  <rect x="11" y="5" width="7" height="1"/>
  <rect x="10" y="6" width="8" height="1"/>
  <rect x="10" y="7" width="8" height="1"/>
  <rect x="9" y="8" width="10" height="1"/>
  <rect x="9" y="9" width="11" height="1"/>
  <rect x="8" y="10" width="12" height="1"/>
  <rect x="8" y="11" width="13" height="1"/>
  <rect x="7" y="12" width="15" height="1"/>
  <rect x="7" y="13" width="16" height="1"/>
  <rect x="7" y="14" width="17" height="1"/>
  <rect x="6" y="15" width="19" height="1"/>
  <rect x="6" y="16" width="19" height="1"/>
  <rect x="6" y="17" width="20" height="1"/>
  <rect x="6" y="18" width="20" height="1"/>
  <rect x="6" y="19" width="20" height="1"/>
  <rect x="6" y="20" width="20" height="1"/>
  <rect x="6" y="21" width="20" height="1"/>
  <rect x="6" y="22" width="20" height="1"/>
  <rect x="6" y="23" width="20" height="1"/>
  <rect x="6" y="24" width="20" height="1"/>
  <rect x="6" y="25" width="20" height="1"/>
  <rect x="7" y="26" width="18" height="1"/>
  <rect x="7" y="27" width="18" height="1"/>
  <rect x="8" y="28" width="16" height="1"/>
  <rect x="9" y="29" width="14" height="1"/>
  <rect x="11" y="30" width="10" height="1"/>
  <rect x="13" y="31" width="6" height="1"/>
  </svg>
);

Elixir.displayName = "Elixir";
