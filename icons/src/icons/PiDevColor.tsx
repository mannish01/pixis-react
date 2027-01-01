import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const PiDevColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="0" width="24" height="1" fill="#F09082"/>
  <rect x="0" y="1" width="24" height="1" fill="#F09082"/>
  <rect x="0" y="2" width="24" height="1" fill="#F09082"/>
  <rect x="0" y="3" width="24" height="1" fill="#F09082"/>
  <rect x="0" y="4" width="24" height="1" fill="#F09082"/>
  <rect x="0" y="5" width="24" height="1" fill="#F09082"/>
  <rect x="0" y="6" width="24" height="1" fill="#F09082"/>
  <rect x="0" y="7" width="24" height="1" fill="#F09082"/>
  <rect x="0" y="8" width="8" height="1" fill="#4D9ABF"/>
  <rect x="16" y="8" width="8" height="1" fill="#F09082"/>
  <rect x="0" y="9" width="8" height="1" fill="#4D9ABF"/>
  <rect x="16" y="9" width="8" height="1" fill="#F09082"/>
  <rect x="0" y="10" width="8" height="1" fill="#4D9ABF"/>
  <rect x="16" y="10" width="8" height="1" fill="#F09082"/>
  <rect x="0" y="11" width="8" height="1" fill="#4D9ABF"/>
  <rect x="16" y="11" width="8" height="1" fill="#F09082"/>
  <rect x="0" y="12" width="8" height="1" fill="#4D9ABF"/>
  <rect x="16" y="12" width="8" height="1" fill="#F09082"/>
  <rect x="0" y="13" width="8" height="1" fill="#4D9ABF"/>
  <rect x="16" y="13" width="8" height="1" fill="#F09082"/>
  <rect x="0" y="14" width="8" height="1" fill="#4D9ABF"/>
  <rect x="16" y="14" width="8" height="1" fill="#F09082"/>
  <rect x="0" y="15" width="8" height="1" fill="#4D9ABF"/>
  <rect x="16" y="15" width="8" height="1" fill="#F09082"/>
  <rect x="0" y="16" width="16" height="1" fill="#4D9ABF"/>
  <rect x="24" y="16" width="8" height="1" fill="#F1BE58"/>
  <rect x="0" y="17" width="16" height="1" fill="#4D9ABF"/>
  <rect x="24" y="17" width="8" height="1" fill="#F1BE58"/>
  <rect x="0" y="18" width="16" height="1" fill="#4D9ABF"/>
  <rect x="24" y="18" width="8" height="1" fill="#F1BE58"/>
  <rect x="0" y="19" width="16" height="1" fill="#4D9ABF"/>
  <rect x="24" y="19" width="8" height="1" fill="#F1BE58"/>
  <rect x="0" y="20" width="16" height="1" fill="#4D9ABF"/>
  <rect x="24" y="20" width="8" height="1" fill="#F1BE58"/>
  <rect x="0" y="21" width="16" height="1" fill="#4D9ABF"/>
  <rect x="24" y="21" width="8" height="1" fill="#F1BE58"/>
  <rect x="0" y="22" width="16" height="1" fill="#4D9ABF"/>
  <rect x="24" y="22" width="8" height="1" fill="#F1BE58"/>
  <rect x="0" y="23" width="16" height="1" fill="#4D9ABF"/>
  <rect x="24" y="23" width="8" height="1" fill="#F1BE58"/>
  <rect x="0" y="24" width="8" height="1" fill="#4D9ABF"/>
  <rect x="24" y="24" width="8" height="1" fill="#F1BE58"/>
  <rect x="0" y="25" width="8" height="1" fill="#4D9ABF"/>
  <rect x="24" y="25" width="8" height="1" fill="#F1BE58"/>
  <rect x="0" y="26" width="8" height="1" fill="#4D9ABF"/>
  <rect x="24" y="26" width="8" height="1" fill="#F1BE58"/>
  <rect x="0" y="27" width="8" height="1" fill="#4D9ABF"/>
  <rect x="24" y="27" width="8" height="1" fill="#F1BE58"/>
  <rect x="0" y="28" width="8" height="1" fill="#4D9ABF"/>
  <rect x="24" y="28" width="8" height="1" fill="#F1BE58"/>
  <rect x="0" y="29" width="8" height="1" fill="#4D9ABF"/>
  <rect x="24" y="29" width="8" height="1" fill="#F1BE58"/>
  <rect x="0" y="30" width="8" height="1" fill="#4D9ABF"/>
  <rect x="24" y="30" width="8" height="1" fill="#F1BE58"/>
  <rect x="0" y="31" width="8" height="1" fill="#4D9ABF"/>
  <rect x="24" y="31" width="8" height="1" fill="#F1BE58"/>
  </svg>
);

PiDevColor.displayName = "PiDevColor";
