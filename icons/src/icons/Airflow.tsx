import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const Airflow = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="23" y="15" width="1" height="1"/>
  <rect x="14" y="16" width="2" height="1"/>
  <rect x="19" y="16" width="1" height="1"/>
  <rect x="21" y="16" width="1" height="1"/>
  <rect x="23" y="16" width="1" height="1"/>
  <rect x="25" y="16" width="2" height="1"/>
  <rect x="14" y="17" width="1" height="1"/>
  <rect x="17" y="17" width="1" height="1"/>
  <rect x="21" y="17" width="1" height="1"/>
  <rect x="23" y="17" width="1" height="1"/>
  <rect x="28" y="17" width="2" height="1"/>
  <rect x="31" y="17" width="1" height="1"/>
  <rect x="16" y="18" width="2" height="1"/>
  <rect x="21" y="18" width="1" height="1"/>
  <rect x="23" y="18" width="1" height="1"/>
  <rect x="28" y="18" width="1" height="1"/>
  <rect x="30" y="18" width="1" height="1"/>
  </svg>
);

Airflow.displayName = "Airflow";
