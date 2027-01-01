import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const JfrogColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="0" width="2" height="1" fill="#41BF47"/>
  <rect x="18" y="0" width="1" height="1" fill="#41C047"/>
  <rect x="19" y="0" width="1" height="1" fill="#41BF47"/>
  <rect x="0" y="1" width="2" height="1" fill="#41BF47"/>
  <rect x="6" y="1" width="2" height="1" fill="#41BF47"/>
  <rect x="8" y="1" width="1" height="1" fill="#42BF47"/>
  <rect x="18" y="1" width="2" height="1" fill="#41BF47"/>
  <rect x="29" y="1" width="3" height="1" fill="#41BF47"/>
  <rect x="0" y="2" width="4" height="1" fill="#41BF47"/>
  <rect x="7" y="2" width="2" height="1" fill="#41BF47"/>
  <rect x="18" y="2" width="2" height="1" fill="#41BF47"/>
  <rect x="29" y="2" width="3" height="1" fill="#41BF47"/>
  <rect x="2" y="3" width="3" height="1" fill="#41BF47"/>
  <rect x="6" y="3" width="1" height="1" fill="#41BF47"/>
  <rect x="8" y="3" width="2" height="1" fill="#41BF47"/>
  <rect x="18" y="3" width="2" height="1" fill="#41BF47"/>
  <rect x="27" y="3" width="3" height="1" fill="#41BF47"/>
  <rect x="2" y="4" width="5" height="1" fill="#41BF47"/>
  <rect x="8" y="4" width="3" height="1" fill="#41BF47"/>
  <rect x="17" y="4" width="1" height="1" fill="#40BF47"/>
  <rect x="18" y="4" width="2" height="1" fill="#41BF47"/>
  <rect x="27" y="4" width="3" height="1" fill="#41BF47"/>
  <rect x="4" y="5" width="17" height="1" fill="#41BF47"/>
  <rect x="22" y="5" width="2" height="1" fill="#41BF47"/>
  <rect x="26" y="5" width="5" height="1" fill="#41BF47"/>
  <rect x="5" y="6" width="26" height="1" fill="#41BF47"/>
  <rect x="6" y="7" width="23" height="1" fill="#41BF47"/>
  <rect x="7" y="8" width="6" height="1" fill="#41BF47"/>
  <rect x="15" y="8" width="4" height="1" fill="#41BF47"/>
  <rect x="21" y="8" width="6" height="1" fill="#41BF47"/>
  <rect x="5" y="9" width="2" height="1" fill="#41BF47"/>
  <rect x="7" y="9" width="1" height="1" fill="#41BE48"/>
  <rect x="8" y="9" width="3" height="1" fill="#41BF47"/>
  <rect x="17" y="9" width="3" height="1" fill="#41BF47"/>
  <rect x="22" y="9" width="4" height="1" fill="#41BF47"/>
  <rect x="3" y="10" width="4" height="1" fill="#41BF47"/>
  <rect x="8" y="10" width="5" height="1" fill="#41BF47"/>
  <rect x="15" y="10" width="11" height="1" fill="#41BF47"/>
  <rect x="27" y="10" width="1" height="1" fill="#41BF47"/>
  <rect x="3" y="11" width="5" height="1" fill="#41BF47"/>
  <rect x="9" y="11" width="17" height="1" fill="#41BF47"/>
  <rect x="27" y="11" width="2" height="1" fill="#41BF47"/>
  <rect x="3" y="12" width="5" height="1" fill="#41BF47"/>
  <rect x="10" y="12" width="15" height="1" fill="#41BF47"/>
  <rect x="27" y="12" width="5" height="1" fill="#41BF47"/>
  <rect x="3" y="13" width="6" height="1" fill="#41BF47"/>
  <rect x="11" y="13" width="14" height="1" fill="#41BF47"/>
  <rect x="26" y="13" width="6" height="1" fill="#41BF47"/>
  <rect x="4" y="14" width="1" height="1" fill="#41BF47"/>
  <rect x="6" y="14" width="5" height="1" fill="#41BF47"/>
  <rect x="13" y="14" width="9" height="1" fill="#41BF47"/>
  <rect x="23" y="14" width="1" height="1" fill="#40BF48"/>
  <rect x="24" y="14" width="5" height="1" fill="#41BF47"/>
  <rect x="29" y="14" width="1" height="1" fill="#41BF46"/>
  <rect x="30" y="14" width="2" height="1" fill="#41BF47"/>
  <rect x="7" y="15" width="25" height="1" fill="#41BF47"/>
  <rect x="8" y="16" width="24" height="1" fill="#41BF47"/>
  <rect x="12" y="17" width="11" height="1" fill="#41BF47"/>
  <rect x="24" y="17" width="7" height="1" fill="#41BF47"/>
  <rect x="4" y="18" width="8" height="1" fill="#41BF47"/>
  <rect x="22" y="18" width="6" height="1" fill="#41BF47"/>
  <rect x="4" y="19" width="9" height="1" fill="#41BF47"/>
  <rect x="4" y="20" width="6" height="1" fill="#41BF47"/>
  <rect x="13" y="20" width="4" height="1" fill="#41BF47"/>
  <rect x="18" y="20" width="1" height="1" fill="#42BF46"/>
  <rect x="19" y="20" width="2" height="1" fill="#41BF47"/>
  <rect x="25" y="20" width="3" height="1" fill="#41BF47"/>
  <rect x="29" y="20" width="2" height="1" fill="#41BF47"/>
  <rect x="4" y="21" width="6" height="1" fill="#41BF47"/>
  <rect x="12" y="21" width="19" height="1" fill="#41BF47"/>
  <rect x="4" y="22" width="27" height="1" fill="#41BF47"/>
  <rect x="4" y="23" width="11" height="1" fill="#41BF47"/>
  <rect x="16" y="23" width="3" height="1" fill="#41BF47"/>
  <rect x="20" y="23" width="6" height="1" fill="#41BF47"/>
  <rect x="27" y="23" width="3" height="1" fill="#41BF47"/>
  <rect x="4" y="24" width="11" height="1" fill="#41BF47"/>
  <rect x="16" y="24" width="3" height="1" fill="#41BF47"/>
  <rect x="20" y="24" width="10" height="1" fill="#41BF47"/>
  <rect x="4" y="25" width="6" height="1" fill="#41BF47"/>
  <rect x="12" y="25" width="3" height="1" fill="#41BF47"/>
  <rect x="16" y="25" width="3" height="1" fill="#41BF47"/>
  <rect x="20" y="25" width="3" height="1" fill="#41BF47"/>
  <rect x="23" y="25" width="1" height="1" fill="#41BE47"/>
  <rect x="24" y="25" width="5" height="1" fill="#41BF47"/>
  <rect x="4" y="26" width="6" height="1" fill="#41BF47"/>
  <rect x="12" y="26" width="3" height="1" fill="#41BF47"/>
  <rect x="16" y="26" width="13" height="1" fill="#41BF47"/>
  <rect x="4" y="27" width="6" height="1" fill="#41BF47"/>
  <rect x="12" y="27" width="3" height="1" fill="#41BF47"/>
  <rect x="17" y="27" width="13" height="1" fill="#41BF47"/>
  <rect x="4" y="28" width="6" height="1" fill="#41BF47"/>
  <rect x="12" y="28" width="3" height="1" fill="#41BF47"/>
  <rect x="17" y="28" width="5" height="1" fill="#41BF47"/>
  <rect x="23" y="28" width="7" height="1" fill="#41BF47"/>
  <rect x="3" y="29" width="4" height="1" fill="#41BF47"/>
  <rect x="23" y="29" width="7" height="1" fill="#41BF47"/>
  <rect x="3" y="30" width="3" height="1" fill="#41BF47"/>
  <rect x="23" y="30" width="7" height="1" fill="#41BF47"/>
  <rect x="24" y="31" width="5" height="1" fill="#41BF47"/>
  </svg>
);

JfrogColor.displayName = "JfrogColor";
