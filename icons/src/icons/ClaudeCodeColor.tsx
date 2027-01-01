import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const ClaudeCodeColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="4" y="6" width="24" height="1" fill="#D97757"/>
  <rect x="4" y="7" width="24" height="1" fill="#D97757"/>
  <rect x="4" y="8" width="24" height="1" fill="#D97757"/>
  <rect x="4" y="9" width="24" height="1" fill="#D97757"/>
  <rect x="4" y="10" width="24" height="1" fill="#D97757"/>
  <rect x="4" y="11" width="4" height="1" fill="#D97757"/>
  <rect x="10" y="11" width="12" height="1" fill="#D97757"/>
  <rect x="24" y="11" width="4" height="1" fill="#D97757"/>
  <rect x="4" y="12" width="4" height="1" fill="#D97757"/>
  <rect x="10" y="12" width="12" height="1" fill="#D97757"/>
  <rect x="24" y="12" width="4" height="1" fill="#D97757"/>
  <rect x="4" y="13" width="4" height="1" fill="#D97757"/>
  <rect x="10" y="13" width="12" height="1" fill="#D97757"/>
  <rect x="24" y="13" width="4" height="1" fill="#D97757"/>
  <rect x="0" y="14" width="32" height="1" fill="#D97757"/>
  <rect x="0" y="15" width="32" height="1" fill="#D97757"/>
  <rect x="0" y="16" width="32" height="1" fill="#D97757"/>
  <rect x="0" y="17" width="32" height="1" fill="#D97757"/>
  <rect x="0" y="18" width="32" height="1" fill="#D97757"/>
  <rect x="4" y="19" width="24" height="1" fill="#D97757"/>
  <rect x="4" y="20" width="24" height="1" fill="#D97757"/>
  <rect x="4" y="21" width="24" height="1" fill="#D97757"/>
  <rect x="4" y="22" width="24" height="1" fill="#D97757"/>
  <rect x="6" y="23" width="2" height="1" fill="#D97757"/>
  <rect x="10" y="23" width="2" height="1" fill="#D97757"/>
  <rect x="20" y="23" width="2" height="1" fill="#D97757"/>
  <rect x="24" y="23" width="2" height="1" fill="#D97757"/>
  <rect x="6" y="24" width="2" height="1" fill="#D97757"/>
  <rect x="10" y="24" width="2" height="1" fill="#D97757"/>
  <rect x="20" y="24" width="2" height="1" fill="#D97757"/>
  <rect x="24" y="24" width="2" height="1" fill="#D97757"/>
  <rect x="6" y="25" width="2" height="1" fill="#D97757"/>
  <rect x="10" y="25" width="2" height="1" fill="#D97757"/>
  <rect x="20" y="25" width="2" height="1" fill="#D97757"/>
  <rect x="24" y="25" width="2" height="1" fill="#D97757"/>
  <rect x="6" y="26" width="2" height="1" fill="#D97757"/>
  <rect x="10" y="26" width="2" height="1" fill="#D97757"/>
  <rect x="20" y="26" width="2" height="1" fill="#D97757"/>
  <rect x="24" y="26" width="2" height="1" fill="#D97757"/>
  </svg>
);

ClaudeCodeColor.displayName = "ClaudeCodeColor";
