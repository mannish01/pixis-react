import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const DatadogColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="18" y="0" width="1" height="1" fill="#632BA7"/>
  <rect x="19" y="0" width="9" height="1" fill="#632CA6"/>
  <rect x="10" y="1" width="18" height="1" fill="#632CA6"/>
  <rect x="1" y="2" width="27" height="1" fill="#632CA6"/>
  <rect x="1" y="3" width="27" height="1" fill="#632CA6"/>
  <rect x="1" y="4" width="18" height="1" fill="#632CA6"/>
  <rect x="20" y="4" width="8" height="1" fill="#632CA6"/>
  <rect x="1" y="5" width="5" height="1" fill="#632CA6"/>
  <rect x="8" y="5" width="5" height="1" fill="#632CA6"/>
  <rect x="18" y="5" width="1" height="1" fill="#642CA6"/>
  <rect x="19" y="5" width="3" height="1" fill="#632CA6"/>
  <rect x="23" y="5" width="5" height="1" fill="#632CA6"/>
  <rect x="1" y="6" width="4" height="1" fill="#632CA6"/>
  <rect x="9" y="6" width="1" height="1" fill="#632CA6"/>
  <rect x="19" y="6" width="9" height="1" fill="#632CA6"/>
  <rect x="1" y="7" width="4" height="1" fill="#632CA6"/>
  <rect x="9" y="7" width="2" height="1" fill="#632CA6"/>
  <rect x="20" y="7" width="9" height="1" fill="#632CA6"/>
  <rect x="1" y="8" width="4" height="1" fill="#632CA6"/>
  <rect x="9" y="8" width="2" height="1" fill="#632CA6"/>
  <rect x="19" y="8" width="1" height="1" fill="#632BA7"/>
  <rect x="20" y="8" width="9" height="1" fill="#632CA6"/>
  <rect x="1" y="9" width="5" height="1" fill="#632CA6"/>
  <rect x="9" y="9" width="2" height="1" fill="#632CA6"/>
  <rect x="13" y="9" width="3" height="1" fill="#632CA6"/>
  <rect x="20" y="9" width="9" height="1" fill="#632CA6"/>
  <rect x="1" y="10" width="6" height="1" fill="#632CA6"/>
  <rect x="8" y="10" width="3" height="1" fill="#632CA6"/>
  <rect x="13" y="10" width="4" height="1" fill="#632CA6"/>
  <rect x="20" y="10" width="9" height="1" fill="#632CA6"/>
  <rect x="2" y="11" width="9" height="1" fill="#632CA6"/>
  <rect x="13" y="11" width="4" height="1" fill="#632CA6"/>
  <rect x="22" y="11" width="7" height="1" fill="#632CA6"/>
  <rect x="2" y="12" width="6" height="1" fill="#632CA6"/>
  <rect x="13" y="12" width="2" height="1" fill="#632CA6"/>
  <rect x="22" y="12" width="7" height="1" fill="#632CA6"/>
  <rect x="2" y="13" width="6" height="1" fill="#632CA6"/>
  <rect x="20" y="13" width="9" height="1" fill="#632CA6"/>
  <rect x="2" y="14" width="6" height="1" fill="#632CA6"/>
  <rect x="19" y="14" width="10" height="1" fill="#632CA6"/>
  <rect x="2" y="15" width="7" height="1" fill="#632CA6"/>
  <rect x="19" y="15" width="11" height="1" fill="#632CA6"/>
  <rect x="2" y="16" width="8" height="1" fill="#632CA6"/>
  <rect x="13" y="16" width="2" height="1" fill="#632CA6"/>
  <rect x="21" y="16" width="1" height="1" fill="#632CA6"/>
  <rect x="23" y="16" width="7" height="1" fill="#632CA6"/>
  <rect x="2" y="17" width="8" height="1" fill="#632CA6"/>
  <rect x="13" y="17" width="4" height="1" fill="#632CA6"/>
  <rect x="19" y="17" width="11" height="1" fill="#632CA6"/>
  <rect x="2" y="18" width="9" height="1" fill="#632CA6"/>
  <rect x="13" y="18" width="10" height="1" fill="#632CA6"/>
  <rect x="27" y="18" width="3" height="1" fill="#632CA6"/>
  <rect x="3" y="19" width="8" height="1" fill="#632CA6"/>
  <rect x="13" y="19" width="8" height="1" fill="#632CA6"/>
  <rect x="27" y="19" width="4" height="1" fill="#632CA6"/>
  <rect x="3" y="20" width="8" height="1" fill="#632CA6"/>
  <rect x="13" y="20" width="2" height="1" fill="#632CA6"/>
  <rect x="23" y="20" width="1" height="1" fill="#632CA5"/>
  <rect x="26" y="20" width="5" height="1" fill="#632CA6"/>
  <rect x="3" y="21" width="7" height="1" fill="#632CA6"/>
  <rect x="14" y="21" width="1" height="1" fill="#632CA6"/>
  <rect x="22" y="21" width="3" height="1" fill="#632CA6"/>
  <rect x="26" y="21" width="5" height="1" fill="#632CA6"/>
  <rect x="3" y="22" width="6" height="1" fill="#632CA6"/>
  <rect x="14" y="22" width="1" height="1" fill="#632CA6"/>
  <rect x="22" y="22" width="9" height="1" fill="#632CA6"/>
  <rect x="3" y="23" width="9" height="1" fill="#632CA6"/>
  <rect x="14" y="23" width="2" height="1" fill="#632CA6"/>
  <rect x="18" y="23" width="1" height="1" fill="#632CA6"/>
  <rect x="21" y="23" width="10" height="1" fill="#632CA6"/>
  <rect x="3" y="24" width="4" height="1" fill="#632CA6"/>
  <rect x="11" y="24" width="2" height="1" fill="#632CA6"/>
  <rect x="14" y="24" width="2" height="1" fill="#632CA6"/>
  <rect x="17" y="24" width="14" height="1" fill="#632CA6"/>
  <rect x="3" y="25" width="3" height="1" fill="#632CA6"/>
  <rect x="12" y="25" width="4" height="1" fill="#632CA6"/>
  <rect x="17" y="25" width="14" height="1" fill="#632CA6"/>
  <rect x="3" y="26" width="3" height="1" fill="#632CA6"/>
  <rect x="12" y="26" width="19" height="1" fill="#632CA6"/>
  <rect x="4" y="27" width="3" height="1" fill="#632CA6"/>
  <rect x="12" y="27" width="19" height="1" fill="#632CA6"/>
  <rect x="4" y="28" width="4" height="1" fill="#632CA6"/>
  <rect x="13" y="28" width="18" height="1" fill="#632CA6"/>
  <rect x="4" y="29" width="3" height="1" fill="#632CA6"/>
  <rect x="12" y="29" width="2" height="1" fill="#632CA6"/>
  <rect x="15" y="29" width="11" height="1" fill="#632CA6"/>
  <rect x="8" y="30" width="2" height="1" fill="#632CA6"/>
  <rect x="11" y="30" width="3" height="1" fill="#632CA6"/>
  <rect x="15" y="30" width="2" height="1" fill="#632CA6"/>
  <rect x="8" y="31" width="6" height="1" fill="#632CA6"/>
  </svg>
);

DatadogColor.displayName = "DatadogColor";
