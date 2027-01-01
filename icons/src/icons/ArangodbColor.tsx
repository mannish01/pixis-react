import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const ArangodbColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="13" width="1" height="1" fill="#577138"/>
  <rect x="3" y="13" width="2" height="1" fill="#DDE072"/>
  <rect x="5" y="13" width="1" height="1" fill="#577138"/>
  <rect x="8" y="13" width="2" height="1" fill="#A3B34F"/>
  <rect x="25" y="13" width="7" height="1" fill="#577138"/>
  <rect x="1" y="14" width="1" height="1" fill="#577138"/>
  <rect x="2" y="14" width="4" height="1" fill="#DDE072"/>
  <rect x="6" y="14" width="1" height="1" fill="#577138"/>
  <rect x="8" y="14" width="2" height="1" fill="#A3B34F"/>
  <rect x="11" y="14" width="14" height="1" fill="#A3B34F"/>
  <rect x="25" y="14" width="7" height="1" fill="#577138"/>
  <rect x="0" y="15" width="1" height="1" fill="#DDE072"/>
  <rect x="1" y="15" width="2" height="1" fill="#5E3108"/>
  <rect x="3" y="15" width="1" height="1" fill="#DDE072"/>
  <rect x="4" y="15" width="1" height="1" fill="#A3B34F"/>
  <rect x="5" y="15" width="1" height="1" fill="#DDE072"/>
  <rect x="6" y="15" width="1" height="1" fill="#577138"/>
  <rect x="8" y="15" width="17" height="1" fill="#A3B34F"/>
  <rect x="25" y="15" width="7" height="1" fill="#577138"/>
  <rect x="0" y="16" width="3" height="1" fill="#DDE072"/>
  <rect x="3" y="16" width="1" height="1" fill="#577138"/>
  <rect x="4" y="16" width="3" height="1" fill="#DDE072"/>
  <rect x="7" y="16" width="18" height="1" fill="#A3B34F"/>
  <rect x="25" y="16" width="7" height="1" fill="#577138"/>
  <rect x="0" y="17" width="5" height="1" fill="#577138"/>
  <rect x="5" y="17" width="1" height="1" fill="#DDE072"/>
  <rect x="6" y="17" width="1" height="1" fill="#577138"/>
  <rect x="7" y="17" width="18" height="1" fill="#A3B34F"/>
  <rect x="25" y="17" width="7" height="1" fill="#577138"/>
  <rect x="19" y="18" width="3" height="1" fill="#A3B34F"/>
  </svg>
);

ArangodbColor.displayName = "ArangodbColor";
