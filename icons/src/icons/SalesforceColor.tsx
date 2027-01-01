import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const SalesforceColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="6" y="4" width="4" height="1" fill="#00A1E0"/>
  <rect x="4" y="5" width="8" height="1" fill="#00A1E0"/>
  <rect x="12" y="5" width="1" height="1" fill="#00A1DF"/>
  <rect x="15" y="5" width="5" height="1" fill="#00A1E0"/>
  <rect x="3" y="6" width="19" height="1" fill="#00A1E0"/>
  <rect x="2" y="7" width="1" height="1" fill="#00A1DF"/>
  <rect x="3" y="7" width="24" height="1" fill="#00A1E0"/>
  <rect x="2" y="8" width="27" height="1" fill="#00A1E0"/>
  <rect x="2" y="9" width="29" height="1" fill="#00A1E0"/>
  <rect x="2" y="10" width="29" height="1" fill="#00A1E0"/>
  <rect x="2" y="11" width="30" height="1" fill="#00A1E0"/>
  <rect x="2" y="12" width="30" height="1" fill="#00A1E0"/>
  <rect x="1" y="13" width="9" height="1" fill="#00A1E0"/>
  <rect x="10" y="13" width="1" height="1" fill="#FFFFFF"/>
  <rect x="11" y="13" width="6" height="1" fill="#00A1E0"/>
  <rect x="17" y="13" width="1" height="1" fill="#FFFFFF"/>
  <rect x="18" y="13" width="14" height="1" fill="#00A1E0"/>
  <rect x="1" y="14" width="4" height="1" fill="#00A1E0"/>
  <rect x="5" y="14" width="1" height="1" fill="#FFFFFF"/>
  <rect x="6" y="14" width="4" height="1" fill="#00A1E0"/>
  <rect x="10" y="14" width="1" height="1" fill="#FFFFFF"/>
  <rect x="11" y="14" width="2" height="1" fill="#00A1E0"/>
  <rect x="13" y="14" width="2" height="1" fill="#FFFFFF"/>
  <rect x="15" y="14" width="2" height="1" fill="#00A1E0"/>
  <rect x="17" y="14" width="1" height="1" fill="#FFFFFF"/>
  <rect x="18" y="14" width="1" height="1" fill="#00A1E0"/>
  <rect x="19" y="14" width="2" height="1" fill="#FFFFFF"/>
  <rect x="21" y="14" width="1" height="1" fill="#00A1E0"/>
  <rect x="22" y="14" width="1" height="1" fill="#FFFFFF"/>
  <rect x="23" y="14" width="1" height="1" fill="#00A1E0"/>
  <rect x="24" y="14" width="1" height="1" fill="#FFFFFF"/>
  <rect x="25" y="14" width="1" height="1" fill="#00A1E0"/>
  <rect x="26" y="14" width="1" height="1" fill="#FFFFFF"/>
  <rect x="27" y="14" width="1" height="1" fill="#00A1E0"/>
  <rect x="28" y="14" width="1" height="1" fill="#FFFFFF"/>
  <rect x="29" y="14" width="3" height="1" fill="#00A1E0"/>
  <rect x="0" y="15" width="6" height="1" fill="#00A1E0"/>
  <rect x="6" y="15" width="2" height="1" fill="#FFFFFF"/>
  <rect x="8" y="15" width="1" height="1" fill="#00A1E0"/>
  <rect x="9" y="15" width="3" height="1" fill="#FFFFFF"/>
  <rect x="12" y="15" width="3" height="1" fill="#00A1E0"/>
  <rect x="15" y="15" width="1" height="1" fill="#FFFFFF"/>
  <rect x="16" y="15" width="1" height="1" fill="#00A1E0"/>
  <rect x="17" y="15" width="1" height="1" fill="#FFFFFF"/>
  <rect x="18" y="15" width="4" height="1" fill="#00A1E0"/>
  <rect x="22" y="15" width="1" height="1" fill="#FFFFFF"/>
  <rect x="23" y="15" width="3" height="1" fill="#00A1E0"/>
  <rect x="26" y="15" width="1" height="1" fill="#FFFFFF"/>
  <rect x="27" y="15" width="5" height="1" fill="#00A1E0"/>
  <rect x="0" y="16" width="5" height="1" fill="#00A1E0"/>
  <rect x="5" y="16" width="1" height="1" fill="#FFFFFF"/>
  <rect x="6" y="16" width="6" height="1" fill="#00A1E0"/>
  <rect x="12" y="16" width="1" height="1" fill="#FFFFFF"/>
  <rect x="13" y="16" width="2" height="1" fill="#00A1E0"/>
  <rect x="15" y="16" width="1" height="1" fill="#FFFFFF"/>
  <rect x="16" y="16" width="1" height="1" fill="#00A1E0"/>
  <rect x="17" y="16" width="1" height="1" fill="#FFFFFF"/>
  <rect x="18" y="16" width="1" height="1" fill="#00A1E0"/>
  <rect x="19" y="16" width="2" height="1" fill="#FFFFFF"/>
  <rect x="21" y="16" width="3" height="1" fill="#00A1E0"/>
  <rect x="24" y="16" width="1" height="1" fill="#FFFFFF"/>
  <rect x="25" y="16" width="2" height="1" fill="#00A1E0"/>
  <rect x="27" y="16" width="1" height="1" fill="#FFFFFF"/>
  <rect x="28" y="16" width="4" height="1" fill="#00A1E0"/>
  <rect x="0" y="17" width="16" height="1" fill="#00A1E0"/>
  <rect x="16" y="17" width="1" height="1" fill="#FFFFFF"/>
  <rect x="17" y="17" width="15" height="1" fill="#00A1E0"/>
  <rect x="0" y="18" width="32" height="1" fill="#00A1E0"/>
  <rect x="0" y="19" width="31" height="1" fill="#00A1E0"/>
  <rect x="0" y="20" width="30" height="1" fill="#00A1E0"/>
  <rect x="0" y="21" width="29" height="1" fill="#00A1E0"/>
  <rect x="1" y="22" width="23" height="1" fill="#00A1E0"/>
  <rect x="3" y="23" width="20" height="1" fill="#00A1E0"/>
  <rect x="6" y="24" width="11" height="1" fill="#00A1E0"/>
  <rect x="18" y="24" width="3" height="1" fill="#00A1E0"/>
  <rect x="7" y="25" width="10" height="1" fill="#00A1E0"/>
  <rect x="8" y="26" width="8" height="1" fill="#00A1E0"/>
  <rect x="10" y="27" width="4" height="1" fill="#00A1E0"/>
  </svg>
);

SalesforceColor.displayName = "SalesforceColor";
