import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const KafkaColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="8" y="0" width="7" height="1" fill="#1A1919"/>
  <rect x="7" y="1" width="9" height="1" fill="#1A1919"/>
  <rect x="7" y="2" width="9" height="1" fill="#1A1919"/>
  <rect x="7" y="3" width="3" height="1" fill="#1A1919"/>
  <rect x="13" y="3" width="3" height="1" fill="#1A1919"/>
  <rect x="7" y="4" width="3" height="1" fill="#1A1919"/>
  <rect x="13" y="4" width="3" height="1" fill="#1A1919"/>
  <rect x="7" y="5" width="4" height="1" fill="#1A1919"/>
  <rect x="12" y="5" width="4" height="1" fill="#1A1919"/>
  <rect x="20" y="5" width="3" height="1" fill="#1A1919"/>
  <rect x="7" y="6" width="9" height="1" fill="#1A1919"/>
  <rect x="18" y="6" width="7" height="1" fill="#1A1919"/>
  <rect x="8" y="7" width="7" height="1" fill="#1A1919"/>
  <rect x="18" y="7" width="8" height="1" fill="#1A1919"/>
  <rect x="9" y="8" width="5" height="1" fill="#1A1919"/>
  <rect x="17" y="8" width="9" height="1" fill="#1A1919"/>
  <rect x="10" y="9" width="3" height="1" fill="#1A1919"/>
  <rect x="17" y="9" width="4" height="1" fill="#1A1919"/>
  <rect x="23" y="9" width="3" height="1" fill="#1A1919"/>
  <rect x="9" y="10" width="5" height="1" fill="#1A1919"/>
  <rect x="17" y="10" width="3" height="1" fill="#1A1919"/>
  <rect x="23" y="10" width="3" height="1" fill="#1A1919"/>
  <rect x="7" y="11" width="19" height="1" fill="#1A1919"/>
  <rect x="7" y="12" width="19" height="1" fill="#1A1919"/>
  <rect x="6" y="13" width="19" height="1" fill="#1A1919"/>
  <rect x="6" y="14" width="4" height="1" fill="#1A1919"/>
  <rect x="13" y="14" width="4" height="1" fill="#1A1919"/>
  <rect x="20" y="14" width="4" height="1" fill="#1A1919"/>
  <rect x="6" y="15" width="3" height="1" fill="#1A1919"/>
  <rect x="14" y="15" width="3" height="1" fill="#1A1919"/>
  <rect x="6" y="16" width="3" height="1" fill="#1A1919"/>
  <rect x="14" y="16" width="3" height="1" fill="#1A1919"/>
  <rect x="6" y="17" width="4" height="1" fill="#1A1919"/>
  <rect x="13" y="17" width="4" height="1" fill="#1A1919"/>
  <rect x="20" y="17" width="4" height="1" fill="#1A1919"/>
  <rect x="6" y="18" width="19" height="1" fill="#1A1919"/>
  <rect x="7" y="19" width="19" height="1" fill="#1A1919"/>
  <rect x="7" y="20" width="19" height="1" fill="#1A1919"/>
  <rect x="9" y="21" width="5" height="1" fill="#1A1919"/>
  <rect x="17" y="21" width="3" height="1" fill="#1A1919"/>
  <rect x="20" y="21" width="1" height="1" fill="#1A1A1A"/>
  <rect x="23" y="21" width="3" height="1" fill="#1A1919"/>
  <rect x="10" y="22" width="3" height="1" fill="#1A1919"/>
  <rect x="17" y="22" width="4" height="1" fill="#1A1919"/>
  <rect x="23" y="22" width="3" height="1" fill="#1A1919"/>
  <rect x="9" y="23" width="5" height="1" fill="#1A1919"/>
  <rect x="17" y="23" width="9" height="1" fill="#1A1919"/>
  <rect x="8" y="24" width="7" height="1" fill="#1A1919"/>
  <rect x="18" y="24" width="8" height="1" fill="#1A1919"/>
  <rect x="7" y="25" width="9" height="1" fill="#1A1919"/>
  <rect x="18" y="25" width="7" height="1" fill="#1A1919"/>
  <rect x="7" y="26" width="4" height="1" fill="#1A1919"/>
  <rect x="12" y="26" width="4" height="1" fill="#1A1919"/>
  <rect x="20" y="26" width="3" height="1" fill="#1A1919"/>
  <rect x="7" y="27" width="3" height="1" fill="#1A1919"/>
  <rect x="13" y="27" width="3" height="1" fill="#1A1919"/>
  <rect x="7" y="28" width="3" height="1" fill="#1A1919"/>
  <rect x="13" y="28" width="3" height="1" fill="#1A1919"/>
  <rect x="7" y="29" width="9" height="1" fill="#1A1919"/>
  <rect x="7" y="30" width="9" height="1" fill="#1A1919"/>
  <rect x="8" y="31" width="7" height="1" fill="#1A1919"/>
  </svg>
);

KafkaColor.displayName = "KafkaColor";
