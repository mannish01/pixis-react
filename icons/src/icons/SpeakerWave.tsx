import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const SpeakerWave = ({ size = 16, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="6" y="2" width="2" height="1"/>
  <rect x="5" y="3" width="3" height="1"/>
  <rect x="12" y="3" width="1" height="1"/>
  <rect x="4" y="4" width="4" height="1"/>
  <rect x="12" y="4" width="2" height="1"/>
  <rect x="1" y="5" width="7" height="1"/>
  <rect x="10" y="5" width="1" height="1"/>
  <rect x="13" y="5" width="2" height="1"/>
  <rect x="1" y="6" width="7" height="1"/>
  <rect x="10" y="6" width="2" height="1"/>
  <rect x="13" y="6" width="2" height="1"/>
  <rect x="1" y="7" width="7" height="1"/>
  <rect x="10" y="7" width="2" height="1"/>
  <rect x="13" y="7" width="2" height="1"/>
  <rect x="1" y="8" width="7" height="1"/>
  <rect x="10" y="8" width="2" height="1"/>
  <rect x="13" y="8" width="2" height="1"/>
  <rect x="1" y="9" width="7" height="1"/>
  <rect x="10" y="9" width="2" height="1"/>
  <rect x="13" y="9" width="2" height="1"/>
  <rect x="1" y="10" width="7" height="1"/>
  <rect x="10" y="10" width="1" height="1"/>
  <rect x="13" y="10" width="2" height="1"/>
  <rect x="4" y="11" width="4" height="1"/>
  <rect x="12" y="11" width="2" height="1"/>
  <rect x="5" y="12" width="3" height="1"/>
  <rect x="12" y="12" width="1" height="1"/>
  <rect x="6" y="13" width="2" height="1"/>
  </svg>
);

SpeakerWave.displayName = "SpeakerWave";
