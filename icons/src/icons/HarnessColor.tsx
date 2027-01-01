import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const HarnessColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="12" y="0" width="8" height="1" fill="#00ADE5"/>
  <rect x="11" y="1" width="10" height="1" fill="#00ADE5"/>
  <rect x="9" y="2" width="13" height="1" fill="#00ADE5"/>
  <rect x="8" y="3" width="15" height="1" fill="#00ADE5"/>
  <rect x="23" y="3" width="1" height="1" fill="#00ACE6"/>
  <rect x="7" y="4" width="18" height="1" fill="#00ADE5"/>
  <rect x="6" y="5" width="9" height="1" fill="#00ADE5"/>
  <rect x="17" y="5" width="9" height="1" fill="#00ADE5"/>
  <rect x="5" y="6" width="1" height="1" fill="#00ACE6"/>
  <rect x="6" y="6" width="8" height="1" fill="#00ADE5"/>
  <rect x="18" y="6" width="9" height="1" fill="#00ADE5"/>
  <rect x="4" y="7" width="9" height="1" fill="#00ADE5"/>
  <rect x="19" y="7" width="9" height="1" fill="#00ADE5"/>
  <rect x="3" y="8" width="10" height="1" fill="#00ADE5"/>
  <rect x="19" y="8" width="9" height="1" fill="#00ADE5"/>
  <rect x="28" y="8" width="1" height="1" fill="#00AEE5"/>
  <rect x="2" y="9" width="12" height="1" fill="#00ADE5"/>
  <rect x="18" y="9" width="12" height="1" fill="#00ADE5"/>
  <rect x="1" y="10" width="14" height="1" fill="#00ADE5"/>
  <rect x="17" y="10" width="14" height="1" fill="#00ADE5"/>
  <rect x="1" y="11" width="30" height="1" fill="#00ADE5"/>
  <rect x="0" y="12" width="32" height="1" fill="#00ADE5"/>
  <rect x="0" y="13" width="7" height="1" fill="#00ADE5"/>
  <rect x="9" y="13" width="14" height="1" fill="#00ADE5"/>
  <rect x="25" y="13" width="7" height="1" fill="#00ADE5"/>
  <rect x="0" y="14" width="6" height="1" fill="#00ADE5"/>
  <rect x="10" y="14" width="12" height="1" fill="#00ADE5"/>
  <rect x="26" y="14" width="6" height="1" fill="#00ADE5"/>
  <rect x="0" y="15" width="5" height="1" fill="#00ADE5"/>
  <rect x="11" y="15" width="10" height="1" fill="#00ADE5"/>
  <rect x="27" y="15" width="5" height="1" fill="#00ADE5"/>
  <rect x="0" y="16" width="5" height="1" fill="#00ADE5"/>
  <rect x="11" y="16" width="10" height="1" fill="#00ADE5"/>
  <rect x="27" y="16" width="5" height="1" fill="#00ADE5"/>
  <rect x="0" y="17" width="6" height="1" fill="#00ADE5"/>
  <rect x="10" y="17" width="12" height="1" fill="#00ADE5"/>
  <rect x="26" y="17" width="6" height="1" fill="#00ADE5"/>
  <rect x="0" y="18" width="7" height="1" fill="#00ADE5"/>
  <rect x="9" y="18" width="14" height="1" fill="#00ADE5"/>
  <rect x="25" y="18" width="7" height="1" fill="#00ADE5"/>
  <rect x="0" y="19" width="32" height="1" fill="#00ADE5"/>
  <rect x="1" y="20" width="30" height="1" fill="#00ADE5"/>
  <rect x="1" y="21" width="1" height="1" fill="#00AEE5"/>
  <rect x="2" y="21" width="13" height="1" fill="#00ADE5"/>
  <rect x="17" y="21" width="13" height="1" fill="#00ADE5"/>
  <rect x="2" y="22" width="12" height="1" fill="#00ADE5"/>
  <rect x="18" y="22" width="12" height="1" fill="#00ADE5"/>
  <rect x="3" y="23" width="10" height="1" fill="#00ADE5"/>
  <rect x="19" y="23" width="9" height="1" fill="#00ADE5"/>
  <rect x="28" y="23" width="1" height="1" fill="#00AEE5"/>
  <rect x="4" y="24" width="1" height="1" fill="#00ADE6"/>
  <rect x="5" y="24" width="8" height="1" fill="#00ADE5"/>
  <rect x="19" y="24" width="8" height="1" fill="#00ADE5"/>
  <rect x="5" y="25" width="9" height="1" fill="#00ADE5"/>
  <rect x="18" y="25" width="8" height="1" fill="#00ADE5"/>
  <rect x="6" y="26" width="9" height="1" fill="#00ADE5"/>
  <rect x="17" y="26" width="8" height="1" fill="#00ADE5"/>
  <rect x="7" y="27" width="17" height="1" fill="#00ADE5"/>
  <rect x="8" y="28" width="15" height="1" fill="#00ADE5"/>
  <rect x="9" y="29" width="13" height="1" fill="#00ADE5"/>
  <rect x="11" y="30" width="10" height="1" fill="#00ADE5"/>
  <rect x="12" y="31" width="8" height="1" fill="#00ADE5"/>
  </svg>
);

HarnessColor.displayName = "HarnessColor";
