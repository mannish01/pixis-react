import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Nvm = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="3" y="12" width="3" height="1"/>
  <rect x="20" y="12" width="3" height="1"/>
  <rect x="26" y="12" width="3" height="1"/>
  <rect x="1" y="13" width="7" height="1"/>
  <rect x="15" y="13" width="3" height="1"/>
  <rect x="19" y="13" width="12" height="1"/>
  <rect x="0" y="14" width="9" height="1"/>
  <rect x="15" y="14" width="17" height="1"/>
  <rect x="0" y="15" width="4" height="1"/>
  <rect x="5" y="15" width="7" height="1"/>
  <rect x="14" y="15" width="7" height="1"/>
  <rect x="22" y="15" width="5" height="1"/>
  <rect x="28" y="15" width="4" height="1"/>
  <rect x="0" y="16" width="3" height="1"/>
  <rect x="6" y="16" width="3" height="1"/>
  <rect x="10" y="16" width="6" height="1"/>
  <rect x="17" y="16" width="3" height="1"/>
  <rect x="23" y="16" width="3" height="1"/>
  <rect x="29" y="16" width="3" height="1"/>
  <rect x="0" y="17" width="3" height="1"/>
  <rect x="6" y="17" width="3" height="1"/>
  <rect x="10" y="17" width="6" height="1"/>
  <rect x="17" y="17" width="3" height="1"/>
  <rect x="23" y="17" width="3" height="1"/>
  <rect x="29" y="17" width="3" height="1"/>
  <rect x="0" y="18" width="3" height="1"/>
  <rect x="6" y="18" width="3" height="1"/>
  <rect x="11" y="18" width="4" height="1"/>
  <rect x="17" y="18" width="3" height="1"/>
  <rect x="23" y="18" width="3" height="1"/>
  <rect x="29" y="18" width="3" height="1"/>
  <rect x="0" y="19" width="3" height="1"/>
  <rect x="6" y="19" width="3" height="1"/>
  <rect x="12" y="19" width="3" height="1"/>
  <rect x="17" y="19" width="3" height="1"/>
  <rect x="23" y="19" width="3" height="1"/>
  <rect x="29" y="19" width="3" height="1"/>
  <rect x="0" y="20" width="1" height="1"/>
  <rect x="8" y="20" width="1" height="1"/>
  <rect x="12" y="20" width="2" height="1"/>
  <rect x="17" y="20" width="1" height="1"/>
  <rect x="25" y="20" width="1" height="1"/>
  <rect x="31" y="20" width="1" height="1"/>
  </svg>
);

Nvm.displayName = "Nvm";
