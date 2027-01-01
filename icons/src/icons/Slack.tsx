import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Slack = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="10" y="0" width="3" height="1"/>
  <rect x="19" y="0" width="3" height="1"/>
  <rect x="9" y="1" width="6" height="1"/>
  <rect x="17" y="1" width="6" height="1"/>
  <rect x="9" y="2" width="6" height="1"/>
  <rect x="17" y="2" width="6" height="1"/>
  <rect x="8" y="3" width="7" height="1"/>
  <rect x="17" y="3" width="7" height="1"/>
  <rect x="9" y="4" width="6" height="1"/>
  <rect x="17" y="4" width="7" height="1"/>
  <rect x="9" y="5" width="6" height="1"/>
  <rect x="17" y="5" width="7" height="1"/>
  <rect x="11" y="6" width="4" height="1"/>
  <rect x="17" y="6" width="7" height="1"/>
  <rect x="17" y="7" width="7" height="1"/>
  <rect x="3" y="8" width="9" height="1"/>
  <rect x="17" y="8" width="7" height="1"/>
  <rect x="28" y="8" width="1" height="1"/>
  <rect x="1" y="9" width="13" height="1"/>
  <rect x="17" y="9" width="7" height="1"/>
  <rect x="26" y="9" width="5" height="1"/>
  <rect x="0" y="10" width="15" height="1"/>
  <rect x="17" y="10" width="7" height="1"/>
  <rect x="26" y="10" width="6" height="1"/>
  <rect x="0" y="11" width="15" height="1"/>
  <rect x="17" y="11" width="7" height="1"/>
  <rect x="25" y="11" width="7" height="1"/>
  <rect x="0" y="12" width="15" height="1"/>
  <rect x="17" y="12" width="6" height="1"/>
  <rect x="25" y="12" width="7" height="1"/>
  <rect x="0" y="13" width="15" height="1"/>
  <rect x="17" y="13" width="6" height="1"/>
  <rect x="25" y="13" width="6" height="1"/>
  <rect x="1" y="14" width="13" height="1"/>
  <rect x="18" y="14" width="4" height="1"/>
  <rect x="25" y="14" width="6" height="1"/>
  <rect x="1" y="17" width="6" height="1"/>
  <rect x="10" y="17" width="4" height="1"/>
  <rect x="18" y="17" width="13" height="1"/>
  <rect x="1" y="18" width="6" height="1"/>
  <rect x="9" y="18" width="6" height="1"/>
  <rect x="17" y="18" width="14" height="1"/>
  <rect x="0" y="19" width="7" height="1"/>
  <rect x="9" y="19" width="6" height="1"/>
  <rect x="17" y="19" width="15" height="1"/>
  <rect x="0" y="20" width="7" height="1"/>
  <rect x="8" y="20" width="7" height="1"/>
  <rect x="17" y="20" width="15" height="1"/>
  <rect x="0" y="21" width="6" height="1"/>
  <rect x="8" y="21" width="7" height="1"/>
  <rect x="17" y="21" width="15" height="1"/>
  <rect x="1" y="22" width="5" height="1"/>
  <rect x="8" y="22" width="7" height="1"/>
  <rect x="18" y="22" width="13" height="1"/>
  <rect x="3" y="23" width="1" height="1"/>
  <rect x="8" y="23" width="7" height="1"/>
  <rect x="20" y="23" width="9" height="1"/>
  <rect x="8" y="24" width="7" height="1"/>
  <rect x="8" y="25" width="7" height="1"/>
  <rect x="17" y="25" width="4" height="1"/>
  <rect x="8" y="26" width="7" height="1"/>
  <rect x="17" y="26" width="6" height="1"/>
  <rect x="8" y="27" width="7" height="1"/>
  <rect x="17" y="27" width="6" height="1"/>
  <rect x="8" y="28" width="7" height="1"/>
  <rect x="17" y="28" width="7" height="1"/>
  <rect x="9" y="29" width="6" height="1"/>
  <rect x="17" y="29" width="6" height="1"/>
  <rect x="9" y="30" width="6" height="1"/>
  <rect x="17" y="30" width="6" height="1"/>
  <rect x="10" y="31" width="3" height="1"/>
  <rect x="19" y="31" width="3" height="1"/>
  </svg>
);

Slack.displayName = "Slack";
