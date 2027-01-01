import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const AwsColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="6" width="6" height="1" fill="#252F3E"/>
  <rect x="10" y="6" width="2" height="1" fill="#252F3E"/>
  <rect x="15" y="6" width="3" height="1" fill="#252F3E"/>
  <rect x="21" y="6" width="2" height="1" fill="#252F3E"/>
  <rect x="25" y="6" width="5" height="1" fill="#252F3E"/>
  <rect x="1" y="7" width="8" height="1" fill="#252F3E"/>
  <rect x="10" y="7" width="3" height="1" fill="#252F3E"/>
  <rect x="15" y="7" width="3" height="1" fill="#252F3E"/>
  <rect x="20" y="7" width="3" height="1" fill="#252F3E"/>
  <rect x="24" y="7" width="7" height="1" fill="#252F3E"/>
  <rect x="1" y="8" width="3" height="1" fill="#252F3E"/>
  <rect x="6" y="8" width="3" height="1" fill="#252F3E"/>
  <rect x="10" y="8" width="3" height="1" fill="#252F3E"/>
  <rect x="15" y="8" width="3" height="1" fill="#252F3E"/>
  <rect x="20" y="8" width="7" height="1" fill="#252F3E"/>
  <rect x="28" y="8" width="3" height="1" fill="#252F3E"/>
  <rect x="7" y="9" width="2" height="1" fill="#252F3E"/>
  <rect x="10" y="9" width="3" height="1" fill="#252F3E"/>
  <rect x="14" y="9" width="5" height="1" fill="#252F3E"/>
  <rect x="20" y="9" width="6" height="1" fill="#252F3E"/>
  <rect x="2" y="10" width="1" height="1" fill="#252F3F"/>
  <rect x="3" y="10" width="6" height="1" fill="#252F3E"/>
  <rect x="10" y="10" width="3" height="1" fill="#252F3E"/>
  <rect x="14" y="10" width="5" height="1" fill="#252F3E"/>
  <rect x="20" y="10" width="2" height="1" fill="#252F3E"/>
  <rect x="23" y="10" width="6" height="1" fill="#252F3E"/>
  <rect x="1" y="11" width="8" height="1" fill="#252F3E"/>
  <rect x="11" y="11" width="11" height="1" fill="#252F3E"/>
  <rect x="24" y="11" width="7" height="1" fill="#252F3E"/>
  <rect x="1" y="12" width="4" height="1" fill="#252F3E"/>
  <rect x="7" y="12" width="2" height="1" fill="#252F3E"/>
  <rect x="11" y="12" width="5" height="1" fill="#252F3E"/>
  <rect x="17" y="12" width="5" height="1" fill="#252F3E"/>
  <rect x="26" y="12" width="5" height="1" fill="#252F3E"/>
  <rect x="1" y="13" width="3" height="1" fill="#252F3E"/>
  <rect x="6" y="13" width="4" height="1" fill="#252F3E"/>
  <rect x="11" y="13" width="5" height="1" fill="#252F3E"/>
  <rect x="17" y="13" width="5" height="1" fill="#252F3E"/>
  <rect x="28" y="13" width="3" height="1" fill="#252F3E"/>
  <rect x="1" y="14" width="9" height="1" fill="#252F3E"/>
  <rect x="12" y="14" width="4" height="1" fill="#252F3E"/>
  <rect x="17" y="14" width="4" height="1" fill="#252F3E"/>
  <rect x="23" y="14" width="8" height="1" fill="#252F3E"/>
  <rect x="1" y="15" width="9" height="1" fill="#252F3E"/>
  <rect x="12" y="15" width="3" height="1" fill="#252F3E"/>
  <rect x="17" y="15" width="4" height="1" fill="#252F3E"/>
  <rect x="23" y="15" width="8" height="1" fill="#252F3E"/>
  <rect x="2" y="16" width="4" height="1" fill="#252F3E"/>
  <rect x="8" y="16" width="1" height="1" fill="#252F3E"/>
  <rect x="12" y="16" width="3" height="1" fill="#252F3E"/>
  <rect x="18" y="16" width="3" height="1" fill="#252F3E"/>
  <rect x="24" y="16" width="5" height="1" fill="#252F3E"/>
  <rect x="26" y="18" width="6" height="1" fill="#FF9900"/>
  <rect x="0" y="19" width="3" height="1" fill="#FF9900"/>
  <rect x="26" y="19" width="6" height="1" fill="#FF9900"/>
  <rect x="0" y="20" width="5" height="1" fill="#FF9900"/>
  <rect x="28" y="20" width="4" height="1" fill="#FF9900"/>
  <rect x="1" y="21" width="1" height="1" fill="#FF9A00"/>
  <rect x="2" y="21" width="6" height="1" fill="#FF9900"/>
  <rect x="25" y="21" width="7" height="1" fill="#FF9900"/>
  <rect x="3" y="22" width="10" height="1" fill="#FF9900"/>
  <rect x="20" y="22" width="12" height="1" fill="#FF9900"/>
  <rect x="5" y="23" width="22" height="1" fill="#FF9900"/>
  <rect x="29" y="23" width="2" height="1" fill="#FF9900"/>
  <rect x="7" y="24" width="18" height="1" fill="#FF9900"/>
  <rect x="29" y="24" width="2" height="1" fill="#FF9900"/>
  <rect x="10" y="25" width="11" height="1" fill="#FF9900"/>
  </svg>
);

AwsColor.displayName = "AwsColor";
