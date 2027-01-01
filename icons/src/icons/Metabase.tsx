import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Metabase = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="15" y="0" width="2" height="1"/>
  <rect x="14" y="1" width="4" height="1"/>
  <rect x="14" y="2" width="4" height="1"/>
  <rect x="15" y="3" width="2" height="1"/>
  <rect x="4" y="6" width="2" height="1"/>
  <rect x="10" y="6" width="2" height="1"/>
  <rect x="15" y="6" width="2" height="1"/>
  <rect x="20" y="6" width="2" height="1"/>
  <rect x="26" y="6" width="2" height="1"/>
  <rect x="3" y="7" width="4" height="1"/>
  <rect x="9" y="7" width="3" height="1"/>
  <rect x="14" y="7" width="4" height="1"/>
  <rect x="20" y="7" width="3" height="1"/>
  <rect x="25" y="7" width="4" height="1"/>
  <rect x="3" y="8" width="4" height="1"/>
  <rect x="9" y="8" width="3" height="1"/>
  <rect x="14" y="8" width="4" height="1"/>
  <rect x="20" y="8" width="3" height="1"/>
  <rect x="25" y="8" width="4" height="1"/>
  <rect x="4" y="9" width="3" height="1"/>
  <rect x="9" y="9" width="3" height="1"/>
  <rect x="15" y="9" width="2" height="1"/>
  <rect x="20" y="9" width="3" height="1"/>
  <rect x="25" y="9" width="3" height="1"/>
  <rect x="4" y="12" width="3" height="1"/>
  <rect x="9" y="12" width="3" height="1"/>
  <rect x="15" y="12" width="2" height="1"/>
  <rect x="20" y="12" width="3" height="1"/>
  <rect x="25" y="12" width="3" height="1"/>
  <rect x="3" y="13" width="4" height="1"/>
  <rect x="9" y="13" width="4" height="1"/>
  <rect x="14" y="13" width="4" height="1"/>
  <rect x="19" y="13" width="4" height="1"/>
  <rect x="25" y="13" width="4" height="1"/>
  <rect x="4" y="14" width="3" height="1"/>
  <rect x="9" y="14" width="3" height="1"/>
  <rect x="14" y="14" width="4" height="1"/>
  <rect x="20" y="14" width="3" height="1"/>
  <rect x="25" y="14" width="3" height="1"/>
  <rect x="5" y="15" width="1" height="1"/>
  <rect x="10" y="15" width="1" height="1"/>
  <rect x="15" y="15" width="2" height="1"/>
  <rect x="21" y="15" width="1" height="1"/>
  <rect x="26" y="15" width="1" height="1"/>
  <rect x="4" y="17" width="2" height="1"/>
  <rect x="10" y="17" width="2" height="1"/>
  <rect x="15" y="17" width="2" height="1"/>
  <rect x="20" y="17" width="2" height="1"/>
  <rect x="26" y="17" width="2" height="1"/>
  <rect x="3" y="18" width="4" height="1"/>
  <rect x="9" y="18" width="3" height="1"/>
  <rect x="14" y="18" width="4" height="1"/>
  <rect x="20" y="18" width="3" height="1"/>
  <rect x="25" y="18" width="4" height="1"/>
  <rect x="3" y="19" width="4" height="1"/>
  <rect x="9" y="19" width="3" height="1"/>
  <rect x="14" y="19" width="4" height="1"/>
  <rect x="20" y="19" width="3" height="1"/>
  <rect x="25" y="19" width="4" height="1"/>
  <rect x="4" y="20" width="3" height="1"/>
  <rect x="9" y="20" width="3" height="1"/>
  <rect x="15" y="20" width="2" height="1"/>
  <rect x="20" y="20" width="3" height="1"/>
  <rect x="25" y="20" width="3" height="1"/>
  <rect x="4" y="23" width="3" height="1"/>
  <rect x="9" y="23" width="3" height="1"/>
  <rect x="14" y="23" width="4" height="1"/>
  <rect x="20" y="23" width="3" height="1"/>
  <rect x="25" y="23" width="3" height="1"/>
  <rect x="3" y="24" width="4" height="1"/>
  <rect x="9" y="24" width="4" height="1"/>
  <rect x="14" y="24" width="4" height="1"/>
  <rect x="19" y="24" width="4" height="1"/>
  <rect x="25" y="24" width="4" height="1"/>
  <rect x="4" y="25" width="3" height="1"/>
  <rect x="9" y="25" width="3" height="1"/>
  <rect x="14" y="25" width="4" height="1"/>
  <rect x="20" y="25" width="3" height="1"/>
  <rect x="25" y="25" width="3" height="1"/>
  <rect x="10" y="26" width="1" height="1"/>
  <rect x="21" y="26" width="1" height="1"/>
  <rect x="26" y="26" width="1" height="1"/>
  <rect x="15" y="28" width="2" height="1"/>
  <rect x="14" y="29" width="4" height="1"/>
  <rect x="14" y="30" width="4" height="1"/>
  <rect x="15" y="31" width="2" height="1"/>
  </svg>
);

Metabase.displayName = "Metabase";
