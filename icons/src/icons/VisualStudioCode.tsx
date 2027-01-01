import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const VisualStudioCode = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="22" y="0" width="3" height="1"/>
  <rect x="21" y="1" width="6" height="1"/>
  <rect x="20" y="2" width="9" height="1"/>
  <rect x="19" y="3" width="12" height="1"/>
  <rect x="18" y="4" width="14" height="1"/>
  <rect x="17" y="5" width="15" height="1"/>
  <rect x="16" y="6" width="16" height="1"/>
  <rect x="15" y="7" width="17" height="1"/>
  <rect x="2" y="8" width="3" height="1"/>
  <rect x="13" y="8" width="19" height="1"/>
  <rect x="1" y="9" width="5" height="1"/>
  <rect x="12" y="9" width="11" height="1"/>
  <rect x="24" y="9" width="8" height="1"/>
  <rect x="0" y="10" width="7" height="1"/>
  <rect x="11" y="10" width="11" height="1"/>
  <rect x="24" y="10" width="8" height="1"/>
  <rect x="0" y="11" width="9" height="1"/>
  <rect x="10" y="11" width="10" height="1"/>
  <rect x="24" y="11" width="8" height="1"/>
  <rect x="1" y="12" width="18" height="1"/>
  <rect x="24" y="12" width="8" height="1"/>
  <rect x="2" y="13" width="16" height="1"/>
  <rect x="24" y="13" width="8" height="1"/>
  <rect x="4" y="14" width="12" height="1"/>
  <rect x="24" y="14" width="8" height="1"/>
  <rect x="5" y="15" width="10" height="1"/>
  <rect x="24" y="15" width="8" height="1"/>
  <rect x="5" y="16" width="10" height="1"/>
  <rect x="24" y="16" width="8" height="1"/>
  <rect x="4" y="17" width="12" height="1"/>
  <rect x="24" y="17" width="8" height="1"/>
  <rect x="2" y="18" width="16" height="1"/>
  <rect x="24" y="18" width="8" height="1"/>
  <rect x="1" y="19" width="18" height="1"/>
  <rect x="24" y="19" width="8" height="1"/>
  <rect x="0" y="20" width="9" height="1"/>
  <rect x="10" y="20" width="10" height="1"/>
  <rect x="24" y="20" width="8" height="1"/>
  <rect x="0" y="21" width="7" height="1"/>
  <rect x="11" y="21" width="11" height="1"/>
  <rect x="24" y="21" width="8" height="1"/>
  <rect x="1" y="22" width="5" height="1"/>
  <rect x="12" y="22" width="11" height="1"/>
  <rect x="24" y="22" width="8" height="1"/>
  <rect x="2" y="23" width="3" height="1"/>
  <rect x="13" y="23" width="19" height="1"/>
  <rect x="15" y="24" width="17" height="1"/>
  <rect x="16" y="25" width="16" height="1"/>
  <rect x="17" y="26" width="15" height="1"/>
  <rect x="18" y="27" width="14" height="1"/>
  <rect x="19" y="28" width="12" height="1"/>
  <rect x="20" y="29" width="9" height="1"/>
  <rect x="21" y="30" width="6" height="1"/>
  <rect x="22" y="31" width="3" height="1"/>
  </svg>
);

VisualStudioCode.displayName = "VisualStudioCode";
