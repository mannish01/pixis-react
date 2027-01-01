import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Cypress = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="12" y="0" width="8" height="1"/>
  <rect x="9" y="1" width="14" height="1"/>
  <rect x="7" y="2" width="6" height="1"/>
  <rect x="19" y="2" width="6" height="1"/>
  <rect x="6" y="3" width="4" height="1"/>
  <rect x="22" y="3" width="4" height="1"/>
  <rect x="5" y="4" width="3" height="1"/>
  <rect x="24" y="4" width="3" height="1"/>
  <rect x="4" y="5" width="3" height="1"/>
  <rect x="25" y="5" width="3" height="1"/>
  <rect x="3" y="6" width="3" height="1"/>
  <rect x="26" y="6" width="3" height="1"/>
  <rect x="2" y="7" width="3" height="1"/>
  <rect x="27" y="7" width="3" height="1"/>
  <rect x="2" y="8" width="2" height="1"/>
  <rect x="28" y="8" width="2" height="1"/>
  <rect x="1" y="9" width="3" height="1"/>
  <rect x="28" y="9" width="3" height="1"/>
  <rect x="1" y="10" width="2" height="1"/>
  <rect x="29" y="10" width="2" height="1"/>
  <rect x="1" y="11" width="2" height="1"/>
  <rect x="8" y="11" width="6" height="1"/>
  <rect x="16" y="11" width="3" height="1"/>
  <rect x="24" y="11" width="3" height="1"/>
  <rect x="29" y="11" width="2" height="1"/>
  <rect x="0" y="12" width="3" height="1"/>
  <rect x="7" y="12" width="8" height="1"/>
  <rect x="17" y="12" width="2" height="1"/>
  <rect x="24" y="12" width="2" height="1"/>
  <rect x="29" y="12" width="3" height="1"/>
  <rect x="0" y="13" width="2" height="1"/>
  <rect x="6" y="13" width="3" height="1"/>
  <rect x="13" y="13" width="3" height="1"/>
  <rect x="17" y="13" width="3" height="1"/>
  <rect x="24" y="13" width="2" height="1"/>
  <rect x="30" y="13" width="2" height="1"/>
  <rect x="0" y="14" width="2" height="1"/>
  <rect x="6" y="14" width="2" height="1"/>
  <rect x="14" y="14" width="1" height="1"/>
  <rect x="18" y="14" width="2" height="1"/>
  <rect x="23" y="14" width="3" height="1"/>
  <rect x="30" y="14" width="2" height="1"/>
  <rect x="0" y="15" width="2" height="1"/>
  <rect x="6" y="15" width="2" height="1"/>
  <rect x="18" y="15" width="2" height="1"/>
  <rect x="23" y="15" width="2" height="1"/>
  <rect x="30" y="15" width="2" height="1"/>
  <rect x="0" y="16" width="2" height="1"/>
  <rect x="6" y="16" width="2" height="1"/>
  <rect x="18" y="16" width="3" height="1"/>
  <rect x="23" y="16" width="2" height="1"/>
  <rect x="30" y="16" width="2" height="1"/>
  <rect x="0" y="17" width="2" height="1"/>
  <rect x="6" y="17" width="2" height="1"/>
  <rect x="14" y="17" width="1" height="1"/>
  <rect x="19" y="17" width="2" height="1"/>
  <rect x="22" y="17" width="2" height="1"/>
  <rect x="30" y="17" width="2" height="1"/>
  <rect x="0" y="18" width="2" height="1"/>
  <rect x="6" y="18" width="3" height="1"/>
  <rect x="13" y="18" width="3" height="1"/>
  <rect x="19" y="18" width="5" height="1"/>
  <rect x="30" y="18" width="2" height="1"/>
  <rect x="0" y="19" width="3" height="1"/>
  <rect x="7" y="19" width="8" height="1"/>
  <rect x="20" y="19" width="4" height="1"/>
  <rect x="29" y="19" width="3" height="1"/>
  <rect x="1" y="20" width="2" height="1"/>
  <rect x="8" y="20" width="6" height="1"/>
  <rect x="20" y="20" width="3" height="1"/>
  <rect x="29" y="20" width="2" height="1"/>
  <rect x="1" y="21" width="2" height="1"/>
  <rect x="20" y="21" width="3" height="1"/>
  <rect x="29" y="21" width="2" height="1"/>
  <rect x="1" y="22" width="3" height="1"/>
  <rect x="20" y="22" width="2" height="1"/>
  <rect x="28" y="22" width="3" height="1"/>
  <rect x="2" y="23" width="2" height="1"/>
  <rect x="20" y="23" width="2" height="1"/>
  <rect x="28" y="23" width="2" height="1"/>
  <rect x="2" y="24" width="3" height="1"/>
  <rect x="19" y="24" width="3" height="1"/>
  <rect x="27" y="24" width="3" height="1"/>
  <rect x="3" y="25" width="3" height="1"/>
  <rect x="19" y="25" width="2" height="1"/>
  <rect x="26" y="25" width="3" height="1"/>
  <rect x="4" y="26" width="3" height="1"/>
  <rect x="18" y="26" width="3" height="1"/>
  <rect x="25" y="26" width="3" height="1"/>
  <rect x="5" y="27" width="3" height="1"/>
  <rect x="18" y="27" width="2" height="1"/>
  <rect x="24" y="27" width="3" height="1"/>
  <rect x="6" y="28" width="4" height="1"/>
  <rect x="17" y="28" width="3" height="1"/>
  <rect x="23" y="28" width="3" height="1"/>
  <rect x="7" y="29" width="6" height="1"/>
  <rect x="17" y="29" width="2" height="1"/>
  <rect x="23" y="29" width="2" height="1"/>
  <rect x="9" y="30" width="10" height="1"/>
  <rect x="12" y="31" width="6" height="1"/>
  </svg>
);

Cypress.displayName = "Cypress";
