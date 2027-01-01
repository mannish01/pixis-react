import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const QuoraColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="11" width="4" height="1" fill="#B92B27"/>
  <rect x="0" y="12" width="7" height="1" fill="#B92B27"/>
  <rect x="0" y="13" width="3" height="1" fill="#B92B27"/>
  <rect x="5" y="13" width="10" height="1" fill="#B92B27"/>
  <rect x="16" y="13" width="15" height="1" fill="#B92B27"/>
  <rect x="0" y="14" width="2" height="1" fill="#B92B27"/>
  <rect x="5" y="14" width="26" height="1" fill="#B92B27"/>
  <rect x="31" y="14" width="1" height="1" fill="#B92C26"/>
  <rect x="0" y="15" width="2" height="1" fill="#B92B27"/>
  <rect x="6" y="15" width="2" height="1" fill="#B92B27"/>
  <rect x="9" y="15" width="2" height="1" fill="#B92B27"/>
  <rect x="12" y="15" width="5" height="1" fill="#B92B27"/>
  <rect x="19" y="15" width="5" height="1" fill="#B92B27"/>
  <rect x="24" y="15" width="1" height="1" fill="#BA2C26"/>
  <rect x="25" y="15" width="6" height="1" fill="#B92B27"/>
  <rect x="31" y="15" width="1" height="1" fill="#B92B26"/>
  <rect x="0" y="16" width="8" height="1" fill="#B92B27"/>
  <rect x="9" y="16" width="2" height="1" fill="#B92B27"/>
  <rect x="12" y="16" width="5" height="1" fill="#B92B27"/>
  <rect x="19" y="16" width="5" height="1" fill="#B92B27"/>
  <rect x="26" y="16" width="5" height="1" fill="#B92B27"/>
  <rect x="31" y="16" width="1" height="1" fill="#B92B26"/>
  <rect x="0" y="17" width="8" height="1" fill="#B92B27"/>
  <rect x="9" y="17" width="2" height="1" fill="#B92B27"/>
  <rect x="11" y="17" width="1" height="1" fill="#B92A27"/>
  <rect x="12" y="17" width="12" height="1" fill="#B92B27"/>
  <rect x="26" y="17" width="2" height="1" fill="#B92B27"/>
  <rect x="29" y="17" width="3" height="1" fill="#B92B27"/>
  <rect x="1" y="18" width="24" height="1" fill="#B92B27"/>
  <rect x="26" y="18" width="6" height="1" fill="#B92B27"/>
  <rect x="2" y="19" width="7" height="1" fill="#B92B27"/>
  <rect x="10" y="19" width="2" height="1" fill="#B92B27"/>
  <rect x="17" y="19" width="2" height="1" fill="#B92B27"/>
  <rect x="27" y="19" width="2" height="1" fill="#B92B27"/>
  <rect x="30" y="19" width="1" height="1" fill="#BA2B27"/>
  <rect x="5" y="20" width="3" height="1" fill="#B92B27"/>
  </svg>
);

QuoraColor.displayName = "QuoraColor";
