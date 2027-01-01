import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Disqus = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="16" y="0" width="2" height="1"/>
  <rect x="11" y="1" width="11" height="1"/>
  <rect x="9" y="2" width="15" height="1"/>
  <rect x="7" y="3" width="19" height="1"/>
  <rect x="6" y="4" width="21" height="1"/>
  <rect x="5" y="5" width="23" height="1"/>
  <rect x="4" y="6" width="25" height="1"/>
  <rect x="4" y="7" width="25" height="1"/>
  <rect x="3" y="8" width="8" height="1"/>
  <rect x="19" y="8" width="11" height="1"/>
  <rect x="3" y="9" width="7" height="1"/>
  <rect x="22" y="9" width="9" height="1"/>
  <rect x="2" y="10" width="8" height="1"/>
  <rect x="23" y="10" width="8" height="1"/>
  <rect x="2" y="11" width="8" height="1"/>
  <rect x="24" y="11" width="7" height="1"/>
  <rect x="2" y="12" width="8" height="1"/>
  <rect x="15" y="12" width="4" height="1"/>
  <rect x="24" y="12" width="8" height="1"/>
  <rect x="1" y="13" width="9" height="1"/>
  <rect x="15" y="13" width="5" height="1"/>
  <rect x="25" y="13" width="7" height="1"/>
  <rect x="1" y="14" width="9" height="1"/>
  <rect x="15" y="14" width="5" height="1"/>
  <rect x="25" y="14" width="7" height="1"/>
  <rect x="1" y="15" width="9" height="1"/>
  <rect x="15" y="15" width="6" height="1"/>
  <rect x="25" y="15" width="7" height="1"/>
  <rect x="1" y="16" width="9" height="1"/>
  <rect x="15" y="16" width="6" height="1"/>
  <rect x="25" y="16" width="7" height="1"/>
  <rect x="1" y="17" width="9" height="1"/>
  <rect x="15" y="17" width="5" height="1"/>
  <rect x="25" y="17" width="7" height="1"/>
  <rect x="1" y="18" width="9" height="1"/>
  <rect x="15" y="18" width="5" height="1"/>
  <rect x="25" y="18" width="7" height="1"/>
  <rect x="2" y="19" width="8" height="1"/>
  <rect x="15" y="19" width="4" height="1"/>
  <rect x="24" y="19" width="8" height="1"/>
  <rect x="2" y="20" width="8" height="1"/>
  <rect x="24" y="20" width="7" height="1"/>
  <rect x="2" y="21" width="8" height="1"/>
  <rect x="23" y="21" width="8" height="1"/>
  <rect x="2" y="22" width="8" height="1"/>
  <rect x="21" y="22" width="10" height="1"/>
  <rect x="2" y="23" width="9" height="1"/>
  <rect x="19" y="23" width="11" height="1"/>
  <rect x="2" y="24" width="27" height="1"/>
  <rect x="1" y="25" width="28" height="1"/>
  <rect x="1" y="26" width="27" height="1"/>
  <rect x="1" y="27" width="26" height="1"/>
  <rect x="0" y="28" width="2" height="1"/>
  <rect x="7" y="28" width="19" height="1"/>
  <rect x="9" y="29" width="15" height="1"/>
  <rect x="11" y="30" width="11" height="1"/>
  <rect x="16" y="31" width="2" height="1"/>
  </svg>
);

Disqus.displayName = "Disqus";
