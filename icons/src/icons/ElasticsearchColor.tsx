import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const ElasticsearchColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="12" y="0" width="12" height="1" fill="#FEC514"/>
  <rect x="10" y="1" width="16" height="1" fill="#FEC514"/>
  <rect x="8" y="2" width="20" height="1" fill="#FEC514"/>
  <rect x="7" y="3" width="22" height="1" fill="#FEC514"/>
  <rect x="6" y="4" width="24" height="1" fill="#FEC514"/>
  <rect x="5" y="5" width="26" height="1" fill="#FEC514"/>
  <rect x="4" y="6" width="27" height="1" fill="#FEC514"/>
  <rect x="3" y="7" width="1" height="1" fill="#FEC614"/>
  <rect x="4" y="7" width="26" height="1" fill="#FEC514"/>
  <rect x="3" y="8" width="26" height="1" fill="#FEC514"/>
  <rect x="2" y="12" width="23" height="1" fill="#343741"/>
  <rect x="1" y="13" width="25" height="1" fill="#343741"/>
  <rect x="1" y="14" width="25" height="1" fill="#343741"/>
  <rect x="1" y="15" width="25" height="1" fill="#343741"/>
  <rect x="1" y="16" width="25" height="1" fill="#343741"/>
  <rect x="1" y="17" width="25" height="1" fill="#343741"/>
  <rect x="1" y="18" width="25" height="1" fill="#343741"/>
  <rect x="2" y="19" width="23" height="1" fill="#343741"/>
  <rect x="3" y="23" width="26" height="1" fill="#00BFB3"/>
  <rect x="3" y="24" width="27" height="1" fill="#00BFB3"/>
  <rect x="4" y="25" width="27" height="1" fill="#00BFB3"/>
  <rect x="5" y="26" width="26" height="1" fill="#00BFB3"/>
  <rect x="6" y="27" width="24" height="1" fill="#00BFB3"/>
  <rect x="7" y="28" width="22" height="1" fill="#00BFB3"/>
  <rect x="8" y="29" width="20" height="1" fill="#00BFB3"/>
  <rect x="10" y="30" width="16" height="1" fill="#00BFB3"/>
  <rect x="12" y="31" width="12" height="1" fill="#00BFB3"/>
  </svg>
);

ElasticsearchColor.displayName = "ElasticsearchColor";
