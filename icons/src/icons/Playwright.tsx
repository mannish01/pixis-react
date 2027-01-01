import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Playwright = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="13" y="4" width="2" height="1"/>
  <rect x="13" y="5" width="3" height="1"/>
  <rect x="12" y="6" width="5" height="1"/>
  <rect x="12" y="7" width="7" height="1"/>
  <rect x="11" y="8" width="11" height="1"/>
  <rect x="9" y="9" width="23" height="1"/>
  <rect x="0" y="10" width="32" height="1"/>
  <rect x="1" y="11" width="31" height="1"/>
  <rect x="1" y="12" width="13" height="1"/>
  <rect x="18" y="12" width="14" height="1"/>
  <rect x="1" y="13" width="6" height="1"/>
  <rect x="8" y="13" width="7" height="1"/>
  <rect x="19" y="13" width="12" height="1"/>
  <rect x="1" y="14" width="3" height="1"/>
  <rect x="8" y="14" width="16" height="1"/>
  <rect x="26" y="14" width="5" height="1"/>
  <rect x="1" y="15" width="4" height="1"/>
  <rect x="6" y="15" width="17" height="1"/>
  <rect x="27" y="15" width="4" height="1"/>
  <rect x="2" y="16" width="23" height="1"/>
  <rect x="28" y="16" width="2" height="1"/>
  <rect x="2" y="17" width="28" height="1"/>
  <rect x="3" y="18" width="6" height="1"/>
  <rect x="11" y="18" width="3" height="1"/>
  <rect x="17" y="18" width="13" height="1"/>
  <rect x="3" y="19" width="5" height="1"/>
  <rect x="11" y="19" width="4" height="1"/>
  <rect x="20" y="19" width="9" height="1"/>
  <rect x="4" y="20" width="3" height="1"/>
  <rect x="9" y="20" width="7" height="1"/>
  <rect x="24" y="20" width="5" height="1"/>
  <rect x="5" y="21" width="12" height="1"/>
  <rect x="23" y="21" width="5" height="1"/>
  <rect x="6" y="22" width="21" height="1"/>
  <rect x="8" y="23" width="19" height="1"/>
  <rect x="13" y="24" width="13" height="1"/>
  <rect x="15" y="25" width="9" height="1"/>
  <rect x="16" y="26" width="7" height="1"/>
  </svg>
);

Playwright.displayName = "Playwright";
