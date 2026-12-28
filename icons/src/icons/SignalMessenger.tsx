import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const SignalMessenger = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="14" y="0" width="4" height="1"/>
  <rect x="9" y="1" width="3" height="1"/>
  <rect x="14" y="1" width="4" height="1"/>
  <rect x="20" y="1" width="3" height="1"/>
  <rect x="8" y="2" width="3" height="1"/>
  <rect x="21" y="2" width="3" height="1"/>
  <rect x="6" y="3" width="1" height="1"/>
  <rect x="12" y="3" width="8" height="1"/>
  <rect x="25" y="3" width="1" height="1"/>
  <rect x="5" y="4" width="2" height="1"/>
  <rect x="10" y="4" width="12" height="1"/>
  <rect x="25" y="4" width="2" height="1"/>
  <rect x="4" y="5" width="2" height="1"/>
  <rect x="8" y="5" width="16" height="1"/>
  <rect x="26" y="5" width="2" height="1"/>
  <rect x="3" y="6" width="2" height="1"/>
  <rect x="7" y="6" width="18" height="1"/>
  <rect x="27" y="6" width="2" height="1"/>
  <rect x="6" y="7" width="20" height="1"/>
  <rect x="2" y="8" width="1" height="1"/>
  <rect x="5" y="8" width="22" height="1"/>
  <rect x="29" y="8" width="1" height="1"/>
  <rect x="1" y="9" width="2" height="1"/>
  <rect x="5" y="9" width="22" height="1"/>
  <rect x="29" y="9" width="2" height="1"/>
  <rect x="1" y="10" width="2" height="1"/>
  <rect x="4" y="10" width="24" height="1"/>
  <rect x="29" y="10" width="2" height="1"/>
  <rect x="1" y="11" width="1" height="1"/>
  <rect x="4" y="11" width="24" height="1"/>
  <rect x="30" y="11" width="1" height="1"/>
  <rect x="3" y="12" width="26" height="1"/>
  <rect x="3" y="13" width="26" height="1"/>
  <rect x="0" y="14" width="2" height="1"/>
  <rect x="3" y="14" width="26" height="1"/>
  <rect x="30" y="14" width="2" height="1"/>
  <rect x="0" y="15" width="2" height="1"/>
  <rect x="3" y="15" width="26" height="1"/>
  <rect x="30" y="15" width="2" height="1"/>
  <rect x="0" y="16" width="2" height="1"/>
  <rect x="3" y="16" width="26" height="1"/>
  <rect x="30" y="16" width="2" height="1"/>
  <rect x="0" y="17" width="2" height="1"/>
  <rect x="3" y="17" width="26" height="1"/>
  <rect x="30" y="17" width="2" height="1"/>
  <rect x="3" y="18" width="26" height="1"/>
  <rect x="3" y="19" width="26" height="1"/>
  <rect x="1" y="20" width="1" height="1"/>
  <rect x="4" y="20" width="24" height="1"/>
  <rect x="30" y="20" width="1" height="1"/>
  <rect x="1" y="21" width="2" height="1"/>
  <rect x="4" y="21" width="24" height="1"/>
  <rect x="29" y="21" width="2" height="1"/>
  <rect x="1" y="22" width="2" height="1"/>
  <rect x="5" y="22" width="22" height="1"/>
  <rect x="29" y="22" width="2" height="1"/>
  <rect x="2" y="23" width="1" height="1"/>
  <rect x="5" y="23" width="22" height="1"/>
  <rect x="29" y="23" width="1" height="1"/>
  <rect x="2" y="24" width="1" height="1"/>
  <rect x="4" y="24" width="22" height="1"/>
  <rect x="4" y="25" width="21" height="1"/>
  <rect x="27" y="25" width="2" height="1"/>
  <rect x="1" y="26" width="1" height="1"/>
  <rect x="4" y="26" width="20" height="1"/>
  <rect x="26" y="26" width="2" height="1"/>
  <rect x="1" y="27" width="1" height="1"/>
  <rect x="4" y="27" width="4" height="1"/>
  <rect x="10" y="27" width="12" height="1"/>
  <rect x="25" y="27" width="2" height="1"/>
  <rect x="1" y="28" width="1" height="1"/>
  <rect x="12" y="28" width="8" height="1"/>
  <rect x="25" y="28" width="1" height="1"/>
  <rect x="0" y="29" width="2" height="1"/>
  <rect x="7" y="29" width="4" height="1"/>
  <rect x="21" y="29" width="3" height="1"/>
  <rect x="1" y="30" width="5" height="1"/>
  <rect x="9" y="30" width="3" height="1"/>
  <rect x="14" y="30" width="4" height="1"/>
  <rect x="20" y="30" width="3" height="1"/>
  <rect x="2" y="31" width="1" height="1"/>
  <rect x="14" y="31" width="4" height="1"/>
  </svg>
);

SignalMessenger.displayName = "SignalMessenger";
