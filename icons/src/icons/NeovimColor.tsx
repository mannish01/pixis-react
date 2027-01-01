import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const NeovimColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="1" y="11" width="1" height="1" fill="#76C264"/>
  <rect x="2" y="11" width="1" height="1" fill="#88C649"/>
  <rect x="5" y="11" width="2" height="1" fill="#7DB643"/>
  <rect x="0" y="12" width="2" height="1" fill="#76C264"/>
  <rect x="2" y="12" width="1" height="1" fill="#88C649"/>
  <rect x="5" y="12" width="3" height="1" fill="#7DB643"/>
  <rect x="24" y="12" width="2" height="1" fill="#444444"/>
  <rect x="0" y="13" width="1" height="1" fill="#17B0EC"/>
  <rect x="1" y="13" width="1" height="1" fill="#76C264"/>
  <rect x="2" y="13" width="2" height="1" fill="#88C649"/>
  <rect x="5" y="13" width="3" height="1" fill="#7DB643"/>
  <rect x="20" y="13" width="2" height="1" fill="#444444"/>
  <rect x="23" y="13" width="3" height="1" fill="#444444"/>
  <rect x="27" y="13" width="1" height="1" fill="#454545"/>
  <rect x="28" y="13" width="1" height="1" fill="#444444"/>
  <rect x="30" y="13" width="1" height="1" fill="#444444"/>
  <rect x="31" y="13" width="1" height="1" fill="#454545"/>
  <rect x="0" y="14" width="2" height="1" fill="#17B0EC"/>
  <rect x="2" y="14" width="3" height="1" fill="#88C649"/>
  <rect x="5" y="14" width="3" height="1" fill="#7DB643"/>
  <rect x="9" y="14" width="13" height="1" fill="#444444"/>
  <rect x="23" y="14" width="9" height="1" fill="#444444"/>
  <rect x="0" y="15" width="2" height="1" fill="#17AFEC"/>
  <rect x="2" y="15" width="3" height="1" fill="#88C649"/>
  <rect x="5" y="15" width="3" height="1" fill="#7DB643"/>
  <rect x="9" y="15" width="2" height="1" fill="#444444"/>
  <rect x="12" y="15" width="6" height="1" fill="#444444"/>
  <rect x="19" y="15" width="13" height="1" fill="#444444"/>
  <rect x="0" y="16" width="2" height="1" fill="#17AFEC"/>
  <rect x="2" y="16" width="1" height="1" fill="#88C649"/>
  <rect x="3" y="16" width="2" height="1" fill="#87C649"/>
  <rect x="5" y="16" width="3" height="1" fill="#7DB643"/>
  <rect x="9" y="16" width="2" height="1" fill="#444444"/>
  <rect x="12" y="16" width="2" height="1" fill="#444444"/>
  <rect x="17" y="16" width="1" height="1" fill="#444444"/>
  <rect x="20" y="16" width="10" height="1" fill="#444444"/>
  <rect x="31" y="16" width="1" height="1" fill="#444444"/>
  <rect x="0" y="17" width="2" height="1" fill="#17AFEC"/>
  <rect x="3" y="17" width="3" height="1" fill="#87C649"/>
  <rect x="6" y="17" width="2" height="1" fill="#7DB643"/>
  <rect x="9" y="17" width="2" height="1" fill="#444444"/>
  <rect x="12" y="17" width="18" height="1" fill="#444444"/>
  <rect x="31" y="17" width="1" height="1" fill="#444444"/>
  <rect x="0" y="18" width="2" height="1" fill="#17AFEC"/>
  <rect x="3" y="18" width="1" height="1" fill="#87C648"/>
  <rect x="4" y="18" width="2" height="1" fill="#87C649"/>
  <rect x="6" y="18" width="1" height="1" fill="#85C247"/>
  <rect x="7" y="18" width="1" height="1" fill="#7CB643"/>
  <rect x="9" y="18" width="2" height="1" fill="#444444"/>
  <rect x="12" y="18" width="1" height="1" fill="#444444"/>
  <rect x="14" y="18" width="2" height="1" fill="#444444"/>
  <rect x="18" y="18" width="2" height="1" fill="#444444"/>
  <rect x="0" y="19" width="2" height="1" fill="#17AFEC"/>
  <rect x="4" y="19" width="2" height="1" fill="#87C649"/>
  <rect x="6" y="19" width="1" height="1" fill="#85C247"/>
  <rect x="7" y="19" width="1" height="1" fill="#7CB543"/>
  <rect x="1" y="20" width="1" height="1" fill="#17AFEC"/>
  <rect x="5" y="20" width="2" height="1" fill="#85C247"/>
  </svg>
);

NeovimColor.displayName = "NeovimColor";
