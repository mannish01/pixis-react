import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Elasticsearch = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="14" y="0" width="8" height="1"/>
  <rect x="11" y="1" width="14" height="1"/>
  <rect x="9" y="2" width="17" height="1"/>
  <rect x="8" y="3" width="20" height="1"/>
  <rect x="7" y="4" width="22" height="1"/>
  <rect x="6" y="5" width="24" height="1"/>
  <rect x="5" y="6" width="25" height="1"/>
  <rect x="4" y="7" width="25" height="1"/>
  <rect x="4" y="8" width="23" height="1"/>
  <rect x="2" y="12" width="22" height="1"/>
  <rect x="2" y="13" width="23" height="1"/>
  <rect x="2" y="14" width="23" height="1"/>
  <rect x="2" y="15" width="24" height="1"/>
  <rect x="2" y="16" width="24" height="1"/>
  <rect x="2" y="17" width="23" height="1"/>
  <rect x="2" y="18" width="23" height="1"/>
  <rect x="2" y="19" width="22" height="1"/>
  <rect x="4" y="23" width="23" height="1"/>
  <rect x="4" y="24" width="25" height="1"/>
  <rect x="5" y="25" width="25" height="1"/>
  <rect x="6" y="26" width="24" height="1"/>
  <rect x="7" y="27" width="22" height="1"/>
  <rect x="8" y="28" width="20" height="1"/>
  <rect x="9" y="29" width="17" height="1"/>
  <rect x="11" y="30" width="14" height="1"/>
  <rect x="14" y="31" width="8" height="1"/>
  </svg>
);

Elasticsearch.displayName = "Elasticsearch";
