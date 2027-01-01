import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const MicrosoftTeams = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="16" y="1" width="3" height="1"/>
  <rect x="15" y="2" width="6" height="1"/>
  <rect x="14" y="3" width="8" height="1"/>
  <rect x="14" y="4" width="8" height="1"/>
  <rect x="25" y="4" width="4" height="1"/>
  <rect x="14" y="5" width="8" height="1"/>
  <rect x="24" y="5" width="6" height="1"/>
  <rect x="14" y="6" width="8" height="1"/>
  <rect x="24" y="6" width="6" height="1"/>
  <rect x="2" y="7" width="20" height="1"/>
  <rect x="24" y="7" width="6" height="1"/>
  <rect x="0" y="8" width="21" height="1"/>
  <rect x="25" y="8" width="5" height="1"/>
  <rect x="0" y="9" width="19" height="1"/>
  <rect x="26" y="9" width="2" height="1"/>
  <rect x="0" y="10" width="17" height="1"/>
  <rect x="0" y="11" width="5" height="1"/>
  <rect x="12" y="11" width="5" height="1"/>
  <rect x="0" y="12" width="8" height="1"/>
  <rect x="9" y="12" width="8" height="1"/>
  <rect x="20" y="12" width="4" height="1"/>
  <rect x="28" y="12" width="2" height="1"/>
  <rect x="0" y="13" width="8" height="1"/>
  <rect x="9" y="13" width="8" height="1"/>
  <rect x="20" y="13" width="5" height="1"/>
  <rect x="28" y="13" width="4" height="1"/>
  <rect x="0" y="14" width="8" height="1"/>
  <rect x="9" y="14" width="8" height="1"/>
  <rect x="20" y="14" width="6" height="1"/>
  <rect x="28" y="14" width="4" height="1"/>
  <rect x="0" y="15" width="8" height="1"/>
  <rect x="9" y="15" width="8" height="1"/>
  <rect x="20" y="15" width="6" height="1"/>
  <rect x="28" y="15" width="4" height="1"/>
  <rect x="0" y="16" width="8" height="1"/>
  <rect x="9" y="16" width="8" height="1"/>
  <rect x="20" y="16" width="6" height="1"/>
  <rect x="28" y="16" width="4" height="1"/>
  <rect x="0" y="17" width="8" height="1"/>
  <rect x="9" y="17" width="8" height="1"/>
  <rect x="20" y="17" width="6" height="1"/>
  <rect x="28" y="17" width="4" height="1"/>
  <rect x="0" y="18" width="8" height="1"/>
  <rect x="9" y="18" width="8" height="1"/>
  <rect x="20" y="18" width="6" height="1"/>
  <rect x="28" y="18" width="4" height="1"/>
  <rect x="0" y="19" width="8" height="1"/>
  <rect x="9" y="19" width="8" height="1"/>
  <rect x="20" y="19" width="6" height="1"/>
  <rect x="28" y="19" width="4" height="1"/>
  <rect x="0" y="20" width="8" height="1"/>
  <rect x="9" y="20" width="8" height="1"/>
  <rect x="20" y="20" width="6" height="1"/>
  <rect x="28" y="20" width="4" height="1"/>
  <rect x="0" y="21" width="17" height="1"/>
  <rect x="20" y="21" width="6" height="1"/>
  <rect x="28" y="21" width="4" height="1"/>
  <rect x="0" y="22" width="17" height="1"/>
  <rect x="20" y="22" width="6" height="1"/>
  <rect x="28" y="22" width="4" height="1"/>
  <rect x="0" y="23" width="17" height="1"/>
  <rect x="20" y="23" width="6" height="1"/>
  <rect x="28" y="23" width="3" height="1"/>
  <rect x="2" y="24" width="13" height="1"/>
  <rect x="19" y="24" width="7" height="1"/>
  <rect x="28" y="24" width="2" height="1"/>
  <rect x="18" y="25" width="7" height="1"/>
  <rect x="28" y="25" width="1" height="1"/>
  <rect x="17" y="26" width="8" height="1"/>
  <rect x="11" y="27" width="13" height="1"/>
  <rect x="12" y="28" width="11" height="1"/>
  <rect x="14" y="29" width="8" height="1"/>
  <rect x="16" y="30" width="4" height="1"/>
  </svg>
);

MicrosoftTeams.displayName = "MicrosoftTeams";
