import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Notion = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="15" y="0" width="9" height="1"/>
  <rect x="2" y="1" width="23" height="1"/>
  <rect x="1" y="2" width="11" height="1"/>
  <rect x="24" y="2" width="3" height="1"/>
  <rect x="1" y="3" width="3" height="1"/>
  <rect x="25" y="3" width="3" height="1"/>
  <rect x="1" y="4" width="4" height="1"/>
  <rect x="26" y="4" width="3" height="1"/>
  <rect x="1" y="5" width="5" height="1"/>
  <rect x="21" y="5" width="10" height="1"/>
  <rect x="1" y="6" width="30" height="1"/>
  <rect x="1" y="7" width="24" height="1"/>
  <rect x="29" y="7" width="2" height="1"/>
  <rect x="1" y="8" width="7" height="1"/>
  <rect x="29" y="8" width="2" height="1"/>
  <rect x="1" y="9" width="6" height="1"/>
  <rect x="29" y="9" width="2" height="1"/>
  <rect x="1" y="10" width="6" height="1"/>
  <rect x="29" y="10" width="2" height="1"/>
  <rect x="1" y="11" width="6" height="1"/>
  <rect x="13" y="11" width="3" height="1"/>
  <rect x="21" y="11" width="5" height="1"/>
  <rect x="29" y="11" width="2" height="1"/>
  <rect x="1" y="12" width="6" height="1"/>
  <rect x="10" y="12" width="7" height="1"/>
  <rect x="22" y="12" width="3" height="1"/>
  <rect x="29" y="12" width="2" height="1"/>
  <rect x="1" y="13" width="6" height="1"/>
  <rect x="12" y="13" width="6" height="1"/>
  <rect x="22" y="13" width="3" height="1"/>
  <rect x="29" y="13" width="2" height="1"/>
  <rect x="1" y="14" width="6" height="1"/>
  <rect x="12" y="14" width="6" height="1"/>
  <rect x="22" y="14" width="3" height="1"/>
  <rect x="29" y="14" width="2" height="1"/>
  <rect x="1" y="15" width="6" height="1"/>
  <rect x="12" y="15" width="7" height="1"/>
  <rect x="22" y="15" width="3" height="1"/>
  <rect x="29" y="15" width="2" height="1"/>
  <rect x="1" y="16" width="6" height="1"/>
  <rect x="12" y="16" width="2" height="1"/>
  <rect x="15" y="16" width="5" height="1"/>
  <rect x="22" y="16" width="3" height="1"/>
  <rect x="29" y="16" width="2" height="1"/>
  <rect x="1" y="17" width="6" height="1"/>
  <rect x="12" y="17" width="2" height="1"/>
  <rect x="16" y="17" width="4" height="1"/>
  <rect x="22" y="17" width="3" height="1"/>
  <rect x="29" y="17" width="2" height="1"/>
  <rect x="1" y="18" width="6" height="1"/>
  <rect x="12" y="18" width="2" height="1"/>
  <rect x="16" y="18" width="5" height="1"/>
  <rect x="22" y="18" width="3" height="1"/>
  <rect x="29" y="18" width="2" height="1"/>
  <rect x="1" y="19" width="6" height="1"/>
  <rect x="12" y="19" width="2" height="1"/>
  <rect x="17" y="19" width="4" height="1"/>
  <rect x="22" y="19" width="3" height="1"/>
  <rect x="29" y="19" width="2" height="1"/>
  <rect x="1" y="20" width="6" height="1"/>
  <rect x="12" y="20" width="2" height="1"/>
  <rect x="17" y="20" width="8" height="1"/>
  <rect x="29" y="20" width="2" height="1"/>
  <rect x="1" y="21" width="6" height="1"/>
  <rect x="12" y="21" width="2" height="1"/>
  <rect x="18" y="21" width="7" height="1"/>
  <rect x="29" y="21" width="2" height="1"/>
  <rect x="1" y="22" width="6" height="1"/>
  <rect x="12" y="22" width="2" height="1"/>
  <rect x="19" y="22" width="6" height="1"/>
  <rect x="29" y="22" width="2" height="1"/>
  <rect x="1" y="23" width="6" height="1"/>
  <rect x="12" y="23" width="2" height="1"/>
  <rect x="19" y="23" width="6" height="1"/>
  <rect x="29" y="23" width="2" height="1"/>
  <rect x="1" y="24" width="6" height="1"/>
  <rect x="12" y="24" width="2" height="1"/>
  <rect x="20" y="24" width="5" height="1"/>
  <rect x="29" y="24" width="2" height="1"/>
  <rect x="2" y="25" width="5" height="1"/>
  <rect x="12" y="25" width="4" height="1"/>
  <rect x="21" y="25" width="4" height="1"/>
  <rect x="29" y="25" width="2" height="1"/>
  <rect x="2" y="26" width="5" height="1"/>
  <rect x="11" y="26" width="3" height="1"/>
  <rect x="29" y="26" width="2" height="1"/>
  <rect x="3" y="27" width="4" height="1"/>
  <rect x="29" y="27" width="2" height="1"/>
  <rect x="4" y="28" width="3" height="1"/>
  <rect x="27" y="28" width="4" height="1"/>
  <rect x="5" y="29" width="3" height="1"/>
  <rect x="10" y="29" width="21" height="1"/>
  <rect x="6" y="30" width="24" height="1"/>
  <rect x="6" y="31" width="11" height="1"/>
  </svg>
);

Notion.displayName = "Notion";
