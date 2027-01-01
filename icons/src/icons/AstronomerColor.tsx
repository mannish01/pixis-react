import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const AstronomerColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="1" y="14" width="1" height="1" fill="#3F2870"/>
  <rect x="3" y="14" width="5" height="1" fill="#3F2870"/>
  <rect x="8" y="14" width="2" height="1" fill="#3F2871"/>
  <rect x="10" y="14" width="2" height="1" fill="#402871"/>
  <rect x="13" y="14" width="6" height="1" fill="#402971"/>
  <rect x="20" y="14" width="12" height="1" fill="#402971"/>
  <rect x="0" y="15" width="6" height="1" fill="#3F2870"/>
  <rect x="7" y="15" width="1" height="1" fill="#3F2870"/>
  <rect x="9" y="15" width="1" height="1" fill="#3F2871"/>
  <rect x="10" y="15" width="1" height="1" fill="#402871"/>
  <rect x="11" y="15" width="1" height="1" fill="#402971"/>
  <rect x="14" y="15" width="5" height="1" fill="#402971"/>
  <rect x="20" y="15" width="12" height="1" fill="#402971"/>
  <rect x="0" y="16" width="6" height="1" fill="#3F2870"/>
  <rect x="7" y="16" width="1" height="1" fill="#3F2871"/>
  <rect x="9" y="16" width="1" height="1" fill="#3F2871"/>
  <rect x="10" y="16" width="2" height="1" fill="#402871"/>
  <rect x="14" y="16" width="5" height="1" fill="#402971"/>
  <rect x="20" y="16" width="12" height="1" fill="#402971"/>
  <rect x="0" y="17" width="1" height="1" fill="#3F2870"/>
  <rect x="2" y="17" width="4" height="1" fill="#3F2870"/>
  <rect x="7" y="17" width="1" height="1" fill="#3F2871"/>
  <rect x="9" y="17" width="1" height="1" fill="#3F2871"/>
  <rect x="11" y="17" width="12" height="1" fill="#402971"/>
  <rect x="25" y="17" width="5" height="1" fill="#402971"/>
  <rect x="31" y="17" width="1" height="1" fill="#402971"/>
  </svg>
);

AstronomerColor.displayName = "AstronomerColor";
