import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const StepsizeColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="2" y="12" width="3" height="1" fill="#613AB5"/>
  <rect x="5" y="12" width="2" height="1" fill="#9F20A8"/>
  <rect x="7" y="12" width="1" height="1" fill="#D11E8E"/>
  <rect x="2" y="13" width="4" height="1" fill="#613AB5"/>
  <rect x="6" y="13" width="2" height="1" fill="#D11E8E"/>
  <rect x="12" y="13" width="2" height="1" fill="#D11E8E"/>
  <rect x="2" y="14" width="1" height="1" fill="#9F20A8"/>
  <rect x="3" y="14" width="3" height="1" fill="#613AB5"/>
  <rect x="6" y="14" width="2" height="1" fill="#D11E8E"/>
  <rect x="9" y="14" width="12" height="1" fill="#D11E8E"/>
  <rect x="21" y="14" width="1" height="1" fill="#D21E8E"/>
  <rect x="22" y="14" width="10" height="1" fill="#D11E8E"/>
  <rect x="1" y="15" width="3" height="1" fill="#9F20A8"/>
  <rect x="4" y="15" width="2" height="1" fill="#613AB5"/>
  <rect x="9" y="15" width="23" height="1" fill="#D11E8E"/>
  <rect x="2" y="16" width="2" height="1" fill="#D11E8E"/>
  <rect x="4" y="16" width="2" height="1" fill="#9F20A8"/>
  <rect x="9" y="16" width="23" height="1" fill="#D11E8E"/>
  <rect x="0" y="17" width="5" height="1" fill="#613AB5"/>
  <rect x="5" y="17" width="1" height="1" fill="#9F20A8"/>
  <rect x="8" y="17" width="1" height="1" fill="#D11E8D"/>
  <rect x="9" y="17" width="23" height="1" fill="#D11E8E"/>
  <rect x="0" y="18" width="3" height="1" fill="#613AB5"/>
  <rect x="3" y="18" width="3" height="1" fill="#D11E8E"/>
  <rect x="18" y="18" width="1" height="1" fill="#D11E8E"/>
  <rect x="0" y="19" width="1" height="1" fill="#613AB5"/>
  <rect x="1" y="19" width="2" height="1" fill="#9F20A8"/>
  <rect x="3" y="19" width="3" height="1" fill="#D11E8E"/>
  <rect x="18" y="19" width="1" height="1" fill="#D11E8E"/>
  </svg>
);

StepsizeColor.displayName = "StepsizeColor";
