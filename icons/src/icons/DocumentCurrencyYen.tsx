import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const DocumentCurrencyYen = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    width={size}
    height={size}
    fill="currentColor"
    color={color}
    shapeRendering="crispEdges"
    {...props}
  >
    <rect x="3" y="2" width="7" height="1"/>
  <rect x="3" y="3" width="8" height="1"/>
  <rect x="3" y="4" width="9" height="1"/>
  <rect x="3" y="5" width="2" height="1"/>
  <rect x="6" y="5" width="4" height="1"/>
  <rect x="11" y="5" width="2" height="1"/>
  <rect x="3" y="6" width="2" height="1"/>
  <rect x="7" y="6" width="2" height="1"/>
  <rect x="11" y="6" width="2" height="1"/>
  <rect x="3" y="7" width="3" height="1"/>
  <rect x="10" y="7" width="3" height="1"/>
  <rect x="3" y="8" width="1" height="1"/>
  <rect x="12" y="8" width="1" height="1"/>
  <rect x="3" y="9" width="2" height="1"/>
  <rect x="11" y="9" width="2" height="1"/>
  <rect x="3" y="10" width="2" height="1"/>
  <rect x="11" y="10" width="2" height="1"/>
  <rect x="3" y="11" width="1" height="1"/>
  <rect x="12" y="11" width="1" height="1"/>
  <rect x="3" y="12" width="4" height="1"/>
  <rect x="9" y="12" width="4" height="1"/>
  <rect x="3" y="13" width="10" height="1"/>
  </svg>
);

DocumentCurrencyYen.displayName = "DocumentCurrencyYen";
