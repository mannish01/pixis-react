import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const AnthropicColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="8" y="5" width="7" height="1" fill="#181818"/>
  <rect x="18" y="5" width="6" height="1" fill="#181818"/>
  <rect x="7" y="6" width="8" height="1" fill="#181818"/>
  <rect x="18" y="6" width="7" height="1" fill="#181818"/>
  <rect x="7" y="7" width="8" height="1" fill="#181818"/>
  <rect x="19" y="7" width="6" height="1" fill="#181818"/>
  <rect x="7" y="8" width="9" height="1" fill="#181818"/>
  <rect x="19" y="8" width="6" height="1" fill="#181818"/>
  <rect x="6" y="9" width="10" height="1" fill="#181818"/>
  <rect x="20" y="9" width="6" height="1" fill="#181818"/>
  <rect x="6" y="10" width="11" height="1" fill="#181818"/>
  <rect x="20" y="10" width="6" height="1" fill="#181818"/>
  <rect x="6" y="11" width="11" height="1" fill="#181818"/>
  <rect x="20" y="11" width="6" height="1" fill="#181818"/>
  <rect x="5" y="12" width="12" height="1" fill="#181818"/>
  <rect x="21" y="12" width="6" height="1" fill="#181818"/>
  <rect x="5" y="13" width="6" height="1" fill="#181818"/>
  <rect x="12" y="13" width="6" height="1" fill="#181818"/>
  <rect x="21" y="13" width="6" height="1" fill="#181818"/>
  <rect x="4" y="14" width="6" height="1" fill="#181818"/>
  <rect x="12" y="14" width="6" height="1" fill="#181818"/>
  <rect x="22" y="14" width="6" height="1" fill="#181818"/>
  <rect x="4" y="15" width="6" height="1" fill="#181818"/>
  <rect x="13" y="15" width="6" height="1" fill="#181818"/>
  <rect x="22" y="15" width="6" height="1" fill="#181818"/>
  <rect x="4" y="16" width="6" height="1" fill="#181818"/>
  <rect x="13" y="16" width="6" height="1" fill="#181818"/>
  <rect x="22" y="16" width="6" height="1" fill="#181818"/>
  <rect x="3" y="17" width="6" height="1" fill="#181818"/>
  <rect x="13" y="17" width="6" height="1" fill="#181818"/>
  <rect x="23" y="17" width="6" height="1" fill="#181818"/>
  <rect x="3" y="18" width="17" height="1" fill="#181818"/>
  <rect x="23" y="18" width="6" height="1" fill="#181818"/>
  <rect x="2" y="19" width="18" height="1" fill="#181818"/>
  <rect x="24" y="19" width="6" height="1" fill="#181818"/>
  <rect x="2" y="20" width="19" height="1" fill="#181818"/>
  <rect x="24" y="20" width="6" height="1" fill="#181818"/>
  <rect x="2" y="21" width="19" height="1" fill="#181818"/>
  <rect x="24" y="21" width="6" height="1" fill="#181818"/>
  <rect x="1" y="22" width="20" height="1" fill="#181818"/>
  <rect x="25" y="22" width="6" height="1" fill="#181818"/>
  <rect x="1" y="23" width="6" height="1" fill="#181818"/>
  <rect x="16" y="23" width="6" height="1" fill="#181818"/>
  <rect x="25" y="23" width="6" height="1" fill="#181818"/>
  <rect x="0" y="24" width="7" height="1" fill="#181818"/>
  <rect x="16" y="24" width="6" height="1" fill="#181818"/>
  <rect x="26" y="24" width="6" height="1" fill="#181818"/>
  <rect x="0" y="25" width="6" height="1" fill="#181818"/>
  <rect x="16" y="25" width="7" height="1" fill="#181818"/>
  <rect x="26" y="25" width="6" height="1" fill="#181818"/>
  <rect x="0" y="26" width="6" height="1" fill="#181818"/>
  <rect x="17" y="26" width="6" height="1" fill="#181818"/>
  <rect x="26" y="26" width="6" height="1" fill="#181818"/>
  </svg>
);

AnthropicColor.displayName = "AnthropicColor";
