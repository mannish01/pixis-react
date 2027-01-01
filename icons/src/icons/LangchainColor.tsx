import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const LangchainColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="0" width="2" height="1" fill="#7FC8FF"/>
  <rect x="1" y="1" width="4" height="1" fill="#7FC8FF"/>
  <rect x="0" y="2" width="6" height="1" fill="#7FC8FF"/>
  <rect x="0" y="3" width="7" height="1" fill="#7FC8FF"/>
  <rect x="0" y="4" width="8" height="1" fill="#7FC8FF"/>
  <rect x="0" y="5" width="9" height="1" fill="#7FC8FF"/>
  <rect x="0" y="6" width="10" height="1" fill="#7FC8FF"/>
  <rect x="0" y="7" width="11" height="1" fill="#7FC8FF"/>
  <rect x="0" y="8" width="12" height="1" fill="#7FC8FF"/>
  <rect x="17" y="8" width="7" height="1" fill="#7FC8FF"/>
  <rect x="0" y="9" width="13" height="1" fill="#7FC8FF"/>
  <rect x="15" y="9" width="11" height="1" fill="#7FC8FF"/>
  <rect x="0" y="10" width="13" height="1" fill="#7FC8FF"/>
  <rect x="13" y="10" width="1" height="1" fill="#80C8FF"/>
  <rect x="14" y="10" width="14" height="1" fill="#7FC8FF"/>
  <rect x="0" y="11" width="28" height="1" fill="#7FC8FF"/>
  <rect x="1" y="12" width="12" height="1" fill="#7FC8FF"/>
  <rect x="14" y="12" width="13" height="1" fill="#7FC8FF"/>
  <rect x="27" y="12" width="1" height="1" fill="#80C8FF"/>
  <rect x="1" y="13" width="1" height="1" fill="#80C8FF"/>
  <rect x="2" y="13" width="11" height="1" fill="#7FC8FF"/>
  <rect x="15" y="13" width="12" height="1" fill="#7FC8FF"/>
  <rect x="2" y="14" width="11" height="1" fill="#7FC8FF"/>
  <rect x="16" y="14" width="10" height="1" fill="#7FC8FF"/>
  <rect x="3" y="15" width="10" height="1" fill="#7FC8FF"/>
  <rect x="17" y="15" width="7" height="1" fill="#7FC8FF"/>
  <rect x="24" y="15" width="1" height="1" fill="#7FC7FF"/>
  <rect x="4" y="16" width="9" height="1" fill="#7FC8FF"/>
  <rect x="18" y="16" width="5" height="1" fill="#7FC8FF"/>
  <rect x="23" y="16" width="1" height="1" fill="#80C8FF"/>
  <rect x="5" y="17" width="8" height="1" fill="#7FC8FF"/>
  <rect x="19" y="17" width="4" height="1" fill="#7FC8FF"/>
  <rect x="6" y="18" width="7" height="1" fill="#7FC8FF"/>
  <rect x="20" y="18" width="2" height="1" fill="#7FC8FF"/>
  <rect x="7" y="19" width="5" height="1" fill="#7FC8FF"/>
  <rect x="13" y="19" width="10" height="1" fill="#7FC8FF"/>
  <rect x="8" y="20" width="16" height="1" fill="#7FC8FF"/>
  <rect x="0" y="21" width="25" height="1" fill="#7FC8FF"/>
  <rect x="0" y="22" width="26" height="1" fill="#7FC8FF"/>
  <rect x="0" y="23" width="27" height="1" fill="#7FC8FF"/>
  <rect x="0" y="24" width="11" height="1" fill="#7FC8FF"/>
  <rect x="12" y="24" width="16" height="1" fill="#7FC8FF"/>
  <rect x="0" y="25" width="11" height="1" fill="#7FC8FF"/>
  <rect x="13" y="25" width="16" height="1" fill="#7FC8FF"/>
  <rect x="0" y="26" width="11" height="1" fill="#7FC8FF"/>
  <rect x="14" y="26" width="16" height="1" fill="#7FC8FF"/>
  <rect x="1" y="27" width="10" height="1" fill="#7FC8FF"/>
  <rect x="15" y="27" width="16" height="1" fill="#7FC8FF"/>
  <rect x="2" y="28" width="9" height="1" fill="#7FC8FF"/>
  <rect x="16" y="28" width="16" height="1" fill="#7FC8FF"/>
  <rect x="2" y="29" width="1" height="1" fill="#7EC8FF"/>
  <rect x="3" y="29" width="8" height="1" fill="#7FC8FF"/>
  <rect x="17" y="29" width="15" height="1" fill="#7FC8FF"/>
  <rect x="4" y="30" width="7" height="1" fill="#7FC8FF"/>
  <rect x="18" y="30" width="13" height="1" fill="#7FC8FF"/>
  <rect x="5" y="31" width="6" height="1" fill="#7FC8FF"/>
  <rect x="20" y="31" width="10" height="1" fill="#7FC8FF"/>
  </svg>
);

LangchainColor.displayName = "LangchainColor";
