import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const JunieColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="10" y="0" width="12" height="1" fill="#48E054"/>
  <rect x="10" y="1" width="12" height="1" fill="#48E054"/>
  <rect x="10" y="2" width="12" height="1" fill="#48E054"/>
  <rect x="10" y="3" width="12" height="1" fill="#48E054"/>
  <rect x="10" y="4" width="12" height="1" fill="#48E054"/>
  <rect x="10" y="5" width="12" height="1" fill="#48E054"/>
  <rect x="10" y="6" width="12" height="1" fill="#48E054"/>
  <rect x="10" y="7" width="12" height="1" fill="#48E054"/>
  <rect x="10" y="8" width="12" height="1" fill="#48E054"/>
  <rect x="10" y="9" width="12" height="1" fill="#48E054"/>
  <rect x="0" y="10" width="32" height="1" fill="#48E054"/>
  <rect x="0" y="11" width="11" height="1" fill="#48E054"/>
  <rect x="21" y="11" width="11" height="1" fill="#48E054"/>
  <rect x="0" y="12" width="11" height="1" fill="#48E054"/>
  <rect x="21" y="12" width="11" height="1" fill="#48E054"/>
  <rect x="0" y="13" width="11" height="1" fill="#48E054"/>
  <rect x="21" y="13" width="11" height="1" fill="#48E054"/>
  <rect x="0" y="14" width="11" height="1" fill="#48E054"/>
  <rect x="21" y="14" width="11" height="1" fill="#48E054"/>
  <rect x="0" y="15" width="11" height="1" fill="#48E054"/>
  <rect x="20" y="15" width="12" height="1" fill="#48E054"/>
  <rect x="0" y="16" width="11" height="1" fill="#48E054"/>
  <rect x="20" y="16" width="12" height="1" fill="#48E054"/>
  <rect x="0" y="17" width="11" height="1" fill="#48E054"/>
  <rect x="20" y="17" width="12" height="1" fill="#48E054"/>
  <rect x="0" y="18" width="11" height="1" fill="#48E054"/>
  <rect x="19" y="18" width="13" height="1" fill="#48E054"/>
  <rect x="0" y="19" width="11" height="1" fill="#48E054"/>
  <rect x="18" y="19" width="14" height="1" fill="#48E054"/>
  <rect x="0" y="20" width="11" height="1" fill="#48E054"/>
  <rect x="15" y="20" width="1" height="1" fill="#48E053"/>
  <rect x="16" y="20" width="16" height="1" fill="#48E054"/>
  <rect x="0" y="21" width="31" height="1" fill="#48E054"/>
  <rect x="10" y="22" width="21" height="1" fill="#48E054"/>
  <rect x="10" y="23" width="21" height="1" fill="#48E054"/>
  <rect x="10" y="24" width="20" height="1" fill="#48E054"/>
  <rect x="10" y="25" width="19" height="1" fill="#48E054"/>
  <rect x="10" y="26" width="19" height="1" fill="#48E054"/>
  <rect x="10" y="27" width="18" height="1" fill="#48E054"/>
  <rect x="10" y="28" width="17" height="1" fill="#48E054"/>
  <rect x="10" y="29" width="15" height="1" fill="#48E054"/>
  <rect x="10" y="30" width="14" height="1" fill="#48E054"/>
  <rect x="10" y="31" width="11" height="1" fill="#48E054"/>
  </svg>
);

JunieColor.displayName = "JunieColor";
