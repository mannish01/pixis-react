import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const GoogleDevelopersColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="9" y="8" width="5" height="1" fill="#E94436"/>
  <rect x="18" y="8" width="5" height="1" fill="#109D58"/>
  <rect x="7" y="9" width="7" height="1" fill="#E94436"/>
  <rect x="18" y="9" width="7" height="1" fill="#109D58"/>
  <rect x="6" y="10" width="9" height="1" fill="#E94436"/>
  <rect x="17" y="10" width="9" height="1" fill="#109D58"/>
  <rect x="4" y="11" width="11" height="1" fill="#E94436"/>
  <rect x="17" y="11" width="11" height="1" fill="#109D58"/>
  <rect x="2" y="12" width="12" height="1" fill="#E94436"/>
  <rect x="18" y="12" width="12" height="1" fill="#109D58"/>
  <rect x="0" y="13" width="1" height="1" fill="#5080E4"/>
  <rect x="1" y="13" width="2" height="1" fill="#4385F3"/>
  <rect x="3" y="13" width="10" height="1" fill="#E94436"/>
  <rect x="19" y="13" width="12" height="1" fill="#109D58"/>
  <rect x="31" y="13" width="1" height="1" fill="#68A938"/>
  <rect x="0" y="14" width="5" height="1" fill="#4385F3"/>
  <rect x="5" y="14" width="7" height="1" fill="#E94436"/>
  <rect x="20" y="14" width="12" height="1" fill="#109D58"/>
  <rect x="0" y="15" width="7" height="1" fill="#4385F3"/>
  <rect x="7" y="15" width="3" height="1" fill="#E94436"/>
  <rect x="22" y="15" width="10" height="1" fill="#109D58"/>
  <rect x="0" y="16" width="10" height="1" fill="#4385F3"/>
  <rect x="22" y="16" width="3" height="1" fill="#FABC05"/>
  <rect x="25" y="16" width="7" height="1" fill="#109D58"/>
  <rect x="0" y="17" width="12" height="1" fill="#4385F3"/>
  <rect x="20" y="17" width="7" height="1" fill="#FABC05"/>
  <rect x="27" y="17" width="5" height="1" fill="#109D58"/>
  <rect x="0" y="18" width="1" height="1" fill="#846BA9"/>
  <rect x="1" y="18" width="12" height="1" fill="#4385F3"/>
  <rect x="19" y="18" width="10" height="1" fill="#FABC05"/>
  <rect x="29" y="18" width="2" height="1" fill="#109D58"/>
  <rect x="2" y="19" width="12" height="1" fill="#4385F3"/>
  <rect x="18" y="19" width="12" height="1" fill="#FABC05"/>
  <rect x="4" y="20" width="11" height="1" fill="#4385F3"/>
  <rect x="17" y="20" width="11" height="1" fill="#FABC05"/>
  <rect x="6" y="21" width="9" height="1" fill="#4385F3"/>
  <rect x="17" y="21" width="9" height="1" fill="#FABC05"/>
  <rect x="7" y="22" width="7" height="1" fill="#4385F3"/>
  <rect x="18" y="22" width="7" height="1" fill="#FABC05"/>
  <rect x="9" y="23" width="5" height="1" fill="#4385F3"/>
  <rect x="18" y="23" width="5" height="1" fill="#FABC05"/>
  </svg>
);

GoogleDevelopersColor.displayName = "GoogleDevelopersColor";
