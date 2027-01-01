import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const DatasetteColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="13" width="8" height="1" fill="#0E0C82"/>
  <rect x="13" y="13" width="2" height="1" fill="#0E0C82"/>
  <rect x="25" y="13" width="3" height="1" fill="#0E0C82"/>
  <rect x="0" y="14" width="1" height="1" fill="#0E0C82"/>
  <rect x="1" y="14" width="3" height="1" fill="#0E0B82"/>
  <rect x="4" y="14" width="5" height="1" fill="#0E0C82"/>
  <rect x="10" y="14" width="11" height="1" fill="#0E0C82"/>
  <rect x="22" y="14" width="10" height="1" fill="#0E0C82"/>
  <rect x="0" y="15" width="7" height="1" fill="#0E0C82"/>
  <rect x="8" y="15" width="24" height="1" fill="#0E0C82"/>
  <rect x="0" y="16" width="7" height="1" fill="#0E0C82"/>
  <rect x="8" y="16" width="8" height="1" fill="#0E0C82"/>
  <rect x="17" y="16" width="15" height="1" fill="#0E0C82"/>
  <rect x="0" y="17" width="32" height="1" fill="#0E0C82"/>
  <rect x="0" y="18" width="8" height="1" fill="#0E0C82"/>
  <rect x="10" y="18" width="11" height="1" fill="#0E0C82"/>
  <rect x="22" y="18" width="6" height="1" fill="#0E0C82"/>
  <rect x="29" y="18" width="3" height="1" fill="#0E0C82"/>
  </svg>
);

DatasetteColor.displayName = "DatasetteColor";
