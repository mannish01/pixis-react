import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const SvelteColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="15" y="0" width="9" height="1" fill="#FF3E00"/>
  <rect x="13" y="1" width="13" height="1" fill="#FF3E00"/>
  <rect x="12" y="2" width="15" height="1" fill="#FF3E00"/>
  <rect x="10" y="3" width="18" height="1" fill="#FF3E00"/>
  <rect x="8" y="4" width="1" height="1" fill="#FF3F00"/>
  <rect x="9" y="4" width="8" height="1" fill="#FF3E00"/>
  <rect x="17" y="4" width="6" height="1" fill="#FFFFFF"/>
  <rect x="23" y="4" width="6" height="1" fill="#FF3E00"/>
  <rect x="7" y="5" width="8" height="1" fill="#FF3E00"/>
  <rect x="15" y="5" width="9" height="1" fill="#FFFFFF"/>
  <rect x="24" y="5" width="5" height="1" fill="#FF3E00"/>
  <rect x="6" y="6" width="8" height="1" fill="#FF3E00"/>
  <rect x="14" y="6" width="11" height="1" fill="#FFFFFF"/>
  <rect x="25" y="6" width="4" height="1" fill="#FF3E00"/>
  <rect x="5" y="7" width="7" height="1" fill="#FF3E00"/>
  <rect x="12" y="7" width="13" height="1" fill="#FFFFFF"/>
  <rect x="25" y="7" width="5" height="1" fill="#FF3E00"/>
  <rect x="4" y="8" width="6" height="1" fill="#FF3E00"/>
  <rect x="10" y="8" width="8" height="1" fill="#FFFFFF"/>
  <rect x="18" y="8" width="3" height="1" fill="#FF3E00"/>
  <rect x="21" y="8" width="4" height="1" fill="#FFFFFF"/>
  <rect x="25" y="8" width="5" height="1" fill="#FF3E00"/>
  <rect x="3" y="9" width="6" height="1" fill="#FF3E00"/>
  <rect x="9" y="9" width="7" height="1" fill="#FFFFFF"/>
  <rect x="16" y="9" width="6" height="1" fill="#FF3E00"/>
  <rect x="22" y="9" width="4" height="1" fill="#FFFFFF"/>
  <rect x="26" y="9" width="4" height="1" fill="#FF3E00"/>
  <rect x="3" y="10" width="5" height="1" fill="#FF3E00"/>
  <rect x="8" y="10" width="7" height="1" fill="#FFFFFF"/>
  <rect x="15" y="10" width="9" height="1" fill="#FF3E00"/>
  <rect x="24" y="10" width="1" height="1" fill="#FFFFFF"/>
  <rect x="25" y="10" width="5" height="1" fill="#FF3E00"/>
  <rect x="3" y="11" width="4" height="1" fill="#FF3E00"/>
  <rect x="7" y="11" width="6" height="1" fill="#FFFFFF"/>
  <rect x="13" y="11" width="17" height="1" fill="#FF3E00"/>
  <rect x="3" y="12" width="4" height="1" fill="#FF3E00"/>
  <rect x="7" y="12" width="5" height="1" fill="#FFFFFF"/>
  <rect x="12" y="12" width="17" height="1" fill="#FF3E00"/>
  <rect x="3" y="13" width="4" height="1" fill="#FF3E00"/>
  <rect x="7" y="13" width="4" height="1" fill="#FFFFFF"/>
  <rect x="11" y="13" width="5" height="1" fill="#FF3E00"/>
  <rect x="16" y="13" width="6" height="1" fill="#FFFFFF"/>
  <rect x="22" y="13" width="7" height="1" fill="#FF3E00"/>
  <rect x="3" y="14" width="4" height="1" fill="#FF3E00"/>
  <rect x="7" y="14" width="4" height="1" fill="#FFFFFF"/>
  <rect x="11" y="14" width="4" height="1" fill="#FF3E00"/>
  <rect x="15" y="14" width="9" height="1" fill="#FFFFFF"/>
  <rect x="24" y="14" width="5" height="1" fill="#FF3E00"/>
  <rect x="3" y="15" width="4" height="1" fill="#FF3E00"/>
  <rect x="7" y="15" width="5" height="1" fill="#FFFFFF"/>
  <rect x="12" y="15" width="1" height="1" fill="#FF3E00"/>
  <rect x="13" y="15" width="11" height="1" fill="#FFFFFF"/>
  <rect x="24" y="15" width="5" height="1" fill="#FF3E00"/>
  <rect x="3" y="16" width="5" height="1" fill="#FF3E00"/>
  <rect x="8" y="16" width="11" height="1" fill="#FFFFFF"/>
  <rect x="19" y="16" width="1" height="1" fill="#FF3E00"/>
  <rect x="20" y="16" width="5" height="1" fill="#FFFFFF"/>
  <rect x="25" y="16" width="4" height="1" fill="#FF3E00"/>
  <rect x="3" y="17" width="5" height="1" fill="#FF3E00"/>
  <rect x="8" y="17" width="9" height="1" fill="#FFFFFF"/>
  <rect x="17" y="17" width="4" height="1" fill="#FF3E00"/>
  <rect x="21" y="17" width="4" height="1" fill="#FFFFFF"/>
  <rect x="25" y="17" width="4" height="1" fill="#FF3E00"/>
  <rect x="3" y="18" width="7" height="1" fill="#FF3E00"/>
  <rect x="10" y="18" width="6" height="1" fill="#FFFFFF"/>
  <rect x="16" y="18" width="5" height="1" fill="#FF3E00"/>
  <rect x="21" y="18" width="4" height="1" fill="#FFFFFF"/>
  <rect x="25" y="18" width="4" height="1" fill="#FF3E00"/>
  <rect x="3" y="19" width="17" height="1" fill="#FF3E00"/>
  <rect x="20" y="19" width="5" height="1" fill="#FFFFFF"/>
  <rect x="25" y="19" width="4" height="1" fill="#FF3E00"/>
  <rect x="2" y="20" width="17" height="1" fill="#FF3E00"/>
  <rect x="19" y="20" width="6" height="1" fill="#FFFFFF"/>
  <rect x="25" y="20" width="4" height="1" fill="#FF3E00"/>
  <rect x="2" y="21" width="5" height="1" fill="#FF3E00"/>
  <rect x="7" y="21" width="1" height="1" fill="#FFFFFF"/>
  <rect x="8" y="21" width="9" height="1" fill="#FF3E00"/>
  <rect x="17" y="21" width="7" height="1" fill="#FFFFFF"/>
  <rect x="24" y="21" width="5" height="1" fill="#FF3E00"/>
  <rect x="2" y="22" width="4" height="1" fill="#FF3E00"/>
  <rect x="6" y="22" width="4" height="1" fill="#FFFFFF"/>
  <rect x="10" y="22" width="6" height="1" fill="#FF3E00"/>
  <rect x="16" y="22" width="7" height="1" fill="#FFFFFF"/>
  <rect x="23" y="22" width="6" height="1" fill="#FF3E00"/>
  <rect x="2" y="23" width="5" height="1" fill="#FF3E00"/>
  <rect x="7" y="23" width="4" height="1" fill="#FFFFFF"/>
  <rect x="11" y="23" width="3" height="1" fill="#FF3E00"/>
  <rect x="14" y="23" width="8" height="1" fill="#FFFFFF"/>
  <rect x="22" y="23" width="6" height="1" fill="#FF3E00"/>
  <rect x="2" y="24" width="5" height="1" fill="#FF3E00"/>
  <rect x="7" y="24" width="13" height="1" fill="#FFFFFF"/>
  <rect x="20" y="24" width="7" height="1" fill="#FF3E00"/>
  <rect x="3" y="25" width="4" height="1" fill="#FF3E00"/>
  <rect x="7" y="25" width="11" height="1" fill="#FFFFFF"/>
  <rect x="18" y="25" width="8" height="1" fill="#FF3E00"/>
  <rect x="3" y="26" width="5" height="1" fill="#FF3E00"/>
  <rect x="8" y="26" width="9" height="1" fill="#FFFFFF"/>
  <rect x="17" y="26" width="8" height="1" fill="#FF3E00"/>
  <rect x="3" y="27" width="6" height="1" fill="#FF3E00"/>
  <rect x="9" y="27" width="6" height="1" fill="#FFFFFF"/>
  <rect x="15" y="27" width="9" height="1" fill="#FF3E00"/>
  <rect x="4" y="28" width="18" height="1" fill="#FF3E00"/>
  <rect x="5" y="29" width="15" height="1" fill="#FF3E00"/>
  <rect x="6" y="30" width="13" height="1" fill="#FF3E00"/>
  <rect x="8" y="31" width="9" height="1" fill="#FF3E00"/>
  </svg>
);

SvelteColor.displayName = "SvelteColor";
