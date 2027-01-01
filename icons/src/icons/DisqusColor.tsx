import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const DisqusColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="12" y="0" width="9" height="1" fill="#2E9FFF"/>
  <rect x="9" y="1" width="1" height="1" fill="#2F9FFF"/>
  <rect x="10" y="1" width="14" height="1" fill="#2E9FFF"/>
  <rect x="8" y="2" width="17" height="1" fill="#2E9FFF"/>
  <rect x="6" y="3" width="21" height="1" fill="#2E9FFF"/>
  <rect x="5" y="4" width="23" height="1" fill="#2E9FFF"/>
  <rect x="4" y="5" width="25" height="1" fill="#2E9FFF"/>
  <rect x="4" y="6" width="26" height="1" fill="#2E9FFF"/>
  <rect x="3" y="7" width="27" height="1" fill="#2E9FFF"/>
  <rect x="2" y="8" width="29" height="1" fill="#2E9FFF"/>
  <rect x="2" y="9" width="9" height="1" fill="#2E9FFF"/>
  <rect x="20" y="9" width="11" height="1" fill="#2E9FFF"/>
  <rect x="2" y="10" width="9" height="1" fill="#2E9FFF"/>
  <rect x="22" y="10" width="10" height="1" fill="#2E9FFF"/>
  <rect x="1" y="11" width="10" height="1" fill="#2E9FFF"/>
  <rect x="23" y="11" width="9" height="1" fill="#2E9FFF"/>
  <rect x="1" y="12" width="10" height="1" fill="#2E9FFF"/>
  <rect x="14" y="12" width="6" height="1" fill="#2E9FFF"/>
  <rect x="24" y="12" width="8" height="1" fill="#2E9FFF"/>
  <rect x="1" y="13" width="10" height="1" fill="#2E9FFF"/>
  <rect x="14" y="13" width="7" height="1" fill="#2E9FFF"/>
  <rect x="24" y="13" width="8" height="1" fill="#2E9FFF"/>
  <rect x="1" y="14" width="10" height="1" fill="#2E9FFF"/>
  <rect x="14" y="14" width="7" height="1" fill="#2E9FFF"/>
  <rect x="24" y="14" width="8" height="1" fill="#2E9FFF"/>
  <rect x="1" y="15" width="10" height="1" fill="#2E9FFF"/>
  <rect x="14" y="15" width="7" height="1" fill="#2E9FFF"/>
  <rect x="24" y="15" width="8" height="1" fill="#2E9FFF"/>
  <rect x="1" y="16" width="10" height="1" fill="#2E9FFF"/>
  <rect x="14" y="16" width="7" height="1" fill="#2E9FFF"/>
  <rect x="24" y="16" width="8" height="1" fill="#2E9FFF"/>
  <rect x="1" y="17" width="10" height="1" fill="#2E9FFF"/>
  <rect x="14" y="17" width="7" height="1" fill="#2E9FFF"/>
  <rect x="24" y="17" width="8" height="1" fill="#2E9FFF"/>
  <rect x="1" y="18" width="10" height="1" fill="#2E9FFF"/>
  <rect x="14" y="18" width="7" height="1" fill="#2E9FFF"/>
  <rect x="24" y="18" width="8" height="1" fill="#2E9FFF"/>
  <rect x="1" y="19" width="10" height="1" fill="#2E9FFF"/>
  <rect x="14" y="19" width="6" height="1" fill="#2E9FFF"/>
  <rect x="23" y="19" width="9" height="1" fill="#2E9FFF"/>
  <rect x="1" y="20" width="10" height="1" fill="#2E9FFF"/>
  <rect x="23" y="20" width="9" height="1" fill="#2E9FFF"/>
  <rect x="2" y="21" width="9" height="1" fill="#2E9FFF"/>
  <rect x="22" y="21" width="10" height="1" fill="#2E9FFF"/>
  <rect x="2" y="22" width="9" height="1" fill="#2E9FFF"/>
  <rect x="20" y="22" width="11" height="1" fill="#2E9FFF"/>
  <rect x="1" y="23" width="30" height="1" fill="#2E9FFF"/>
  <rect x="1" y="24" width="29" height="1" fill="#2E9FFF"/>
  <rect x="1" y="25" width="29" height="1" fill="#2E9FFF"/>
  <rect x="0" y="26" width="29" height="1" fill="#2E9FFF"/>
  <rect x="0" y="27" width="28" height="1" fill="#2E9FFF"/>
  <rect x="0" y="28" width="27" height="1" fill="#2E9FFF"/>
  <rect x="8" y="29" width="17" height="1" fill="#2E9FFF"/>
  <rect x="9" y="30" width="15" height="1" fill="#2E9FFF"/>
  <rect x="12" y="31" width="9" height="1" fill="#2E9FFF"/>
  </svg>
);

DisqusColor.displayName = "DisqusColor";
