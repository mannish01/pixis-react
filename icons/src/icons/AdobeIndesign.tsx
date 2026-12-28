import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const AdobeIndesign = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="5" y="0" width="22" height="1"/>
  <rect x="2" y="1" width="28" height="1"/>
  <rect x="1" y="2" width="30" height="1"/>
  <rect x="1" y="3" width="30" height="1"/>
  <rect x="0" y="4" width="32" height="1"/>
  <rect x="0" y="5" width="32" height="1"/>
  <rect x="0" y="6" width="32" height="1"/>
  <rect x="0" y="7" width="21" height="1"/>
  <rect x="23" y="7" width="9" height="1"/>
  <rect x="0" y="8" width="9" height="1"/>
  <rect x="11" y="8" width="10" height="1"/>
  <rect x="24" y="8" width="8" height="1"/>
  <rect x="0" y="9" width="9" height="1"/>
  <rect x="12" y="9" width="9" height="1"/>
  <rect x="24" y="9" width="8" height="1"/>
  <rect x="0" y="10" width="9" height="1"/>
  <rect x="12" y="10" width="9" height="1"/>
  <rect x="24" y="10" width="8" height="1"/>
  <rect x="0" y="11" width="9" height="1"/>
  <rect x="12" y="11" width="8" height="1"/>
  <rect x="24" y="11" width="8" height="1"/>
  <rect x="0" y="12" width="9" height="1"/>
  <rect x="12" y="12" width="4" height="1"/>
  <rect x="24" y="12" width="8" height="1"/>
  <rect x="0" y="13" width="9" height="1"/>
  <rect x="12" y="13" width="3" height="1"/>
  <rect x="24" y="13" width="8" height="1"/>
  <rect x="0" y="14" width="9" height="1"/>
  <rect x="12" y="14" width="2" height="1"/>
  <rect x="18" y="14" width="3" height="1"/>
  <rect x="24" y="14" width="8" height="1"/>
  <rect x="0" y="15" width="9" height="1"/>
  <rect x="12" y="15" width="2" height="1"/>
  <rect x="17" y="15" width="4" height="1"/>
  <rect x="24" y="15" width="8" height="1"/>
  <rect x="0" y="16" width="9" height="1"/>
  <rect x="12" y="16" width="2" height="1"/>
  <rect x="17" y="16" width="4" height="1"/>
  <rect x="24" y="16" width="8" height="1"/>
  <rect x="0" y="17" width="9" height="1"/>
  <rect x="12" y="17" width="2" height="1"/>
  <rect x="17" y="17" width="4" height="1"/>
  <rect x="24" y="17" width="8" height="1"/>
  <rect x="0" y="18" width="9" height="1"/>
  <rect x="12" y="18" width="2" height="1"/>
  <rect x="17" y="18" width="4" height="1"/>
  <rect x="24" y="18" width="8" height="1"/>
  <rect x="0" y="19" width="9" height="1"/>
  <rect x="12" y="19" width="2" height="1"/>
  <rect x="18" y="19" width="3" height="1"/>
  <rect x="24" y="19" width="8" height="1"/>
  <rect x="0" y="20" width="9" height="1"/>
  <rect x="12" y="20" width="3" height="1"/>
  <rect x="24" y="20" width="8" height="1"/>
  <rect x="0" y="21" width="9" height="1"/>
  <rect x="12" y="21" width="4" height="1"/>
  <rect x="24" y="21" width="8" height="1"/>
  <rect x="0" y="22" width="18" height="1"/>
  <rect x="21" y="22" width="11" height="1"/>
  <rect x="0" y="23" width="32" height="1"/>
  <rect x="0" y="24" width="32" height="1"/>
  <rect x="0" y="25" width="32" height="1"/>
  <rect x="0" y="26" width="32" height="1"/>
  <rect x="0" y="27" width="32" height="1"/>
  <rect x="1" y="28" width="30" height="1"/>
  <rect x="1" y="29" width="30" height="1"/>
  <rect x="2" y="30" width="28" height="1"/>
  <rect x="5" y="31" width="22" height="1"/>
  </svg>
);

AdobeIndesign.displayName = "AdobeIndesign";
