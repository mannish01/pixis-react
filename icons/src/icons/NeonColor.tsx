import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const NeonColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="0" width="25" height="1" fill="#00E0D9"/>
  <rect x="27" y="0" width="3" height="1" fill="#63F655"/>
  <rect x="1" y="1" width="27" height="1" fill="#00E0D9"/>
  <rect x="28" y="1" width="3" height="1" fill="#63F655"/>
  <rect x="0" y="2" width="28" height="1" fill="#00E0D9"/>
  <rect x="28" y="2" width="4" height="1" fill="#63F655"/>
  <rect x="0" y="3" width="28" height="1" fill="#00E0D9"/>
  <rect x="28" y="3" width="4" height="1" fill="#63F655"/>
  <rect x="0" y="4" width="27" height="1" fill="#00E0D9"/>
  <rect x="27" y="4" width="5" height="1" fill="#63F655"/>
  <rect x="0" y="5" width="5" height="1" fill="#00E0D9"/>
  <rect x="27" y="5" width="5" height="1" fill="#63F655"/>
  <rect x="0" y="6" width="5" height="1" fill="#00E0D9"/>
  <rect x="27" y="6" width="5" height="1" fill="#63F655"/>
  <rect x="0" y="7" width="5" height="1" fill="#00E0D9"/>
  <rect x="27" y="7" width="5" height="1" fill="#63F655"/>
  <rect x="0" y="8" width="5" height="1" fill="#00E0D9"/>
  <rect x="27" y="8" width="5" height="1" fill="#63F655"/>
  <rect x="0" y="9" width="5" height="1" fill="#00E0D9"/>
  <rect x="27" y="9" width="5" height="1" fill="#63F655"/>
  <rect x="0" y="10" width="5" height="1" fill="#00E0D9"/>
  <rect x="27" y="10" width="5" height="1" fill="#63F655"/>
  <rect x="0" y="11" width="5" height="1" fill="#00E0D9"/>
  <rect x="16" y="11" width="6" height="1" fill="#63F655"/>
  <rect x="27" y="11" width="5" height="1" fill="#63F655"/>
  <rect x="0" y="12" width="5" height="1" fill="#00E0D9"/>
  <rect x="15" y="12" width="7" height="1" fill="#63F655"/>
  <rect x="22" y="12" width="1" height="1" fill="#39ED8F"/>
  <rect x="27" y="12" width="5" height="1" fill="#63F655"/>
  <rect x="0" y="13" width="5" height="1" fill="#00E0D9"/>
  <rect x="15" y="13" width="8" height="1" fill="#63F655"/>
  <rect x="27" y="13" width="5" height="1" fill="#63F655"/>
  <rect x="0" y="14" width="5" height="1" fill="#00E0D9"/>
  <rect x="15" y="14" width="9" height="1" fill="#63F655"/>
  <rect x="27" y="14" width="5" height="1" fill="#63F655"/>
  <rect x="0" y="15" width="5" height="1" fill="#00E0D9"/>
  <rect x="15" y="15" width="10" height="1" fill="#63F655"/>
  <rect x="27" y="15" width="5" height="1" fill="#63F655"/>
  <rect x="0" y="16" width="5" height="1" fill="#00E0D9"/>
  <rect x="15" y="16" width="11" height="1" fill="#63F655"/>
  <rect x="27" y="16" width="5" height="1" fill="#63F655"/>
  <rect x="0" y="17" width="5" height="1" fill="#00E0D9"/>
  <rect x="15" y="17" width="11" height="1" fill="#63F655"/>
  <rect x="27" y="17" width="5" height="1" fill="#63F655"/>
  <rect x="0" y="18" width="5" height="1" fill="#00E0D9"/>
  <rect x="15" y="18" width="17" height="1" fill="#63F655"/>
  <rect x="0" y="19" width="5" height="1" fill="#00E0D9"/>
  <rect x="15" y="19" width="5" height="1" fill="#63F655"/>
  <rect x="20" y="19" width="1" height="1" fill="#42EE80"/>
  <rect x="21" y="19" width="11" height="1" fill="#63F655"/>
  <rect x="0" y="20" width="5" height="1" fill="#00E0D9"/>
  <rect x="15" y="20" width="5" height="1" fill="#63F655"/>
  <rect x="20" y="20" width="1" height="1" fill="#42EE80"/>
  <rect x="21" y="20" width="11" height="1" fill="#63F655"/>
  <rect x="0" y="21" width="5" height="1" fill="#00E0D9"/>
  <rect x="15" y="21" width="5" height="1" fill="#63F655"/>
  <rect x="20" y="21" width="1" height="1" fill="#42EE80"/>
  <rect x="22" y="21" width="10" height="1" fill="#63F655"/>
  <rect x="0" y="22" width="5" height="1" fill="#00E0D9"/>
  <rect x="15" y="22" width="5" height="1" fill="#63F655"/>
  <rect x="20" y="22" width="1" height="1" fill="#42EE80"/>
  <rect x="23" y="22" width="9" height="1" fill="#63F655"/>
  <rect x="0" y="23" width="5" height="1" fill="#00E0D9"/>
  <rect x="15" y="23" width="5" height="1" fill="#63F655"/>
  <rect x="20" y="23" width="1" height="1" fill="#42EE80"/>
  <rect x="24" y="23" width="8" height="1" fill="#63F655"/>
  <rect x="0" y="24" width="5" height="1" fill="#00E0D9"/>
  <rect x="15" y="24" width="5" height="1" fill="#63F655"/>
  <rect x="20" y="24" width="1" height="1" fill="#42EE80"/>
  <rect x="25" y="24" width="7" height="1" fill="#63F655"/>
  <rect x="0" y="25" width="5" height="1" fill="#00E0D9"/>
  <rect x="15" y="25" width="5" height="1" fill="#63F655"/>
  <rect x="20" y="25" width="1" height="1" fill="#42EE80"/>
  <rect x="25" y="25" width="7" height="1" fill="#63F655"/>
  <rect x="0" y="26" width="5" height="1" fill="#00E0D9"/>
  <rect x="15" y="26" width="5" height="1" fill="#63F655"/>
  <rect x="20" y="26" width="1" height="1" fill="#42EE80"/>
  <rect x="26" y="26" width="5" height="1" fill="#63F655"/>
  <rect x="0" y="27" width="15" height="1" fill="#00E0D9"/>
  <rect x="15" y="27" width="5" height="1" fill="#63F655"/>
  <rect x="20" y="27" width="1" height="1" fill="#42EE80"/>
  <rect x="0" y="28" width="16" height="1" fill="#00E0D9"/>
  <rect x="16" y="28" width="4" height="1" fill="#63F655"/>
  <rect x="0" y="29" width="16" height="1" fill="#00E0D9"/>
  <rect x="16" y="29" width="4" height="1" fill="#63F655"/>
  <rect x="1" y="30" width="15" height="1" fill="#00E0D9"/>
  <rect x="16" y="30" width="3" height="1" fill="#63F655"/>
  <rect x="19" y="30" width="1" height="1" fill="#45F07C"/>
  <rect x="2" y="31" width="14" height="1" fill="#00E0D9"/>
  <rect x="16" y="31" width="2" height="1" fill="#63F655"/>
  <rect x="18" y="31" width="1" height="1" fill="#40F084"/>
  </svg>
);

NeonColor.displayName = "NeonColor";
