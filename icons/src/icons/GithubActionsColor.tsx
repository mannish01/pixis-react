import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const GithubActionsColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="3" y="0" width="8" height="1" fill="#4A7EBF"/>
  <rect x="1" y="1" width="1" height="1" fill="#4A7EBE"/>
  <rect x="2" y="1" width="10" height="1" fill="#4A7EBF"/>
  <rect x="1" y="2" width="4" height="1" fill="#4A7EBF"/>
  <rect x="9" y="2" width="4" height="1" fill="#4A7EBF"/>
  <rect x="0" y="3" width="3" height="1" fill="#4A7EBF"/>
  <rect x="4" y="3" width="3" height="1" fill="#4A7EBF"/>
  <rect x="10" y="3" width="3" height="1" fill="#4A7EBF"/>
  <rect x="0" y="4" width="3" height="1" fill="#4A7EBF"/>
  <rect x="4" y="4" width="5" height="1" fill="#4A7EBF"/>
  <rect x="11" y="4" width="3" height="1" fill="#4A7EBF"/>
  <rect x="0" y="5" width="2" height="1" fill="#4A7EBF"/>
  <rect x="4" y="5" width="6" height="1" fill="#4A7EBF"/>
  <rect x="11" y="5" width="3" height="1" fill="#4A7EBF"/>
  <rect x="0" y="6" width="2" height="1" fill="#4A7EBF"/>
  <rect x="4" y="6" width="2" height="1" fill="#4A7EBF"/>
  <rect x="7" y="6" width="4" height="1" fill="#4A7EBF"/>
  <rect x="11" y="6" width="1" height="1" fill="#497FC0"/>
  <rect x="12" y="6" width="2" height="1" fill="#4A7EBF"/>
  <rect x="0" y="7" width="2" height="1" fill="#4A7EBF"/>
  <rect x="4" y="7" width="10" height="1" fill="#4A7EBF"/>
  <rect x="0" y="8" width="2" height="1" fill="#4A7EBF"/>
  <rect x="4" y="8" width="6" height="1" fill="#4A7EBF"/>
  <rect x="11" y="8" width="3" height="1" fill="#4A7EBF"/>
  <rect x="0" y="9" width="3" height="1" fill="#4A7EBF"/>
  <rect x="4" y="9" width="4" height="1" fill="#4A7EBF"/>
  <rect x="10" y="9" width="3" height="1" fill="#4A7EBF"/>
  <rect x="0" y="10" width="6" height="1" fill="#4A7EBF"/>
  <rect x="9" y="10" width="4" height="1" fill="#4A7EBF"/>
  <rect x="1" y="11" width="5" height="1" fill="#4A7EBF"/>
  <rect x="7" y="11" width="5" height="1" fill="#4A7EBF"/>
  <rect x="2" y="12" width="9" height="1" fill="#4A7EBF"/>
  <rect x="12" y="12" width="7" height="1" fill="#4A7EBF"/>
  <rect x="24" y="12" width="7" height="1" fill="#4A7EBF"/>
  <rect x="4" y="13" width="5" height="1" fill="#4A7EBF"/>
  <rect x="11" y="13" width="9" height="1" fill="#4A7EBF"/>
  <rect x="23" y="13" width="9" height="1" fill="#4A7EBF"/>
  <rect x="5" y="14" width="3" height="1" fill="#4A7EBF"/>
  <rect x="10" y="14" width="1" height="1" fill="#4B7FC0"/>
  <rect x="11" y="14" width="3" height="1" fill="#4A7EBF"/>
  <rect x="17" y="14" width="3" height="1" fill="#4A7EBF"/>
  <rect x="22" y="14" width="4" height="1" fill="#4A7EBF"/>
  <rect x="29" y="14" width="3" height="1" fill="#4A7EBF"/>
  <rect x="5" y="15" width="8" height="1" fill="#4A7EBF"/>
  <rect x="15" y="15" width="5" height="1" fill="#4A7EBF"/>
  <rect x="22" y="15" width="3" height="1" fill="#4A7EBF"/>
  <rect x="27" y="15" width="5" height="1" fill="#4A7EBF"/>
  <rect x="5" y="16" width="7" height="1" fill="#4A7EBF"/>
  <rect x="13" y="16" width="11" height="1" fill="#4A7EBF"/>
  <rect x="25" y="16" width="7" height="1" fill="#4A7EBF"/>
  <rect x="5" y="17" width="2" height="1" fill="#4A7EBF"/>
  <rect x="8" y="17" width="9" height="1" fill="#4A7EBF"/>
  <rect x="18" y="17" width="11" height="1" fill="#4A7EBF"/>
  <rect x="30" y="17" width="2" height="1" fill="#4A7EBF"/>
  <rect x="5" y="18" width="2" height="1" fill="#4A7EBF"/>
  <rect x="10" y="18" width="6" height="1" fill="#4A7EBF"/>
  <rect x="17" y="18" width="3" height="1" fill="#4A7EBF"/>
  <rect x="22" y="18" width="6" height="1" fill="#4A7EBF"/>
  <rect x="29" y="18" width="3" height="1" fill="#4A7EBF"/>
  <rect x="5" y="19" width="2" height="1" fill="#4A7EBF"/>
  <rect x="11" y="19" width="9" height="1" fill="#4A7EBF"/>
  <rect x="23" y="19" width="9" height="1" fill="#4A7EBF"/>
  <rect x="5" y="20" width="2" height="1" fill="#4A7EBF"/>
  <rect x="12" y="20" width="7" height="1" fill="#4A7EBF"/>
  <rect x="24" y="20" width="7" height="1" fill="#4A7EBF"/>
  <rect x="5" y="21" width="2" height="1" fill="#4A7EBF"/>
  <rect x="13" y="21" width="5" height="1" fill="#4A7EBF"/>
  <rect x="25" y="21" width="5" height="1" fill="#4A7EBF"/>
  <rect x="5" y="22" width="2" height="1" fill="#4A7EBF"/>
  <rect x="13" y="22" width="5" height="1" fill="#4A7EBF"/>
  <rect x="25" y="22" width="5" height="1" fill="#85B3DF"/>
  <rect x="5" y="23" width="2" height="1" fill="#4A7EBF"/>
  <rect x="12" y="23" width="7" height="1" fill="#4A7EBF"/>
  <rect x="23" y="23" width="1" height="1" fill="#86B3E0"/>
  <rect x="24" y="23" width="7" height="1" fill="#85B3DF"/>
  <rect x="5" y="24" width="3" height="1" fill="#4A7EBF"/>
  <rect x="11" y="24" width="9" height="1" fill="#4A7EBF"/>
  <rect x="23" y="24" width="9" height="1" fill="#85B3DF"/>
  <rect x="5" y="25" width="4" height="1" fill="#4A7EBF"/>
  <rect x="10" y="25" width="3" height="1" fill="#4A7EBF"/>
  <rect x="17" y="25" width="3" height="1" fill="#4A7EBF"/>
  <rect x="22" y="25" width="3" height="1" fill="#85B3DF"/>
  <rect x="29" y="25" width="3" height="1" fill="#85B3DF"/>
  <rect x="6" y="26" width="7" height="1" fill="#4A7EBF"/>
  <rect x="13" y="26" width="2" height="1" fill="#85B3DF"/>
  <rect x="16" y="26" width="2" height="1" fill="#85B3DF"/>
  <rect x="18" y="26" width="3" height="1" fill="#4A7EBF"/>
  <rect x="21" y="26" width="4" height="1" fill="#85B3DF"/>
  <rect x="30" y="26" width="2" height="1" fill="#85B3DF"/>
  <rect x="7" y="27" width="5" height="1" fill="#4A7EBF"/>
  <rect x="13" y="27" width="2" height="1" fill="#85B3DF"/>
  <rect x="15" y="27" width="1" height="1" fill="#85B3DE"/>
  <rect x="16" y="27" width="2" height="1" fill="#85B3DF"/>
  <rect x="18" y="27" width="3" height="1" fill="#4A7EBF"/>
  <rect x="21" y="27" width="3" height="1" fill="#85B3DF"/>
  <rect x="30" y="27" width="2" height="1" fill="#85B3DF"/>
  <rect x="10" y="28" width="3" height="1" fill="#4A7EBF"/>
  <rect x="18" y="28" width="2" height="1" fill="#4A7EBF"/>
  <rect x="22" y="28" width="3" height="1" fill="#85B3DF"/>
  <rect x="30" y="28" width="2" height="1" fill="#85B3DF"/>
  <rect x="10" y="29" width="1" height="1" fill="#4A7FC0"/>
  <rect x="11" y="29" width="3" height="1" fill="#4A7EBF"/>
  <rect x="17" y="29" width="3" height="1" fill="#4A7EBF"/>
  <rect x="22" y="29" width="4" height="1" fill="#85B3DF"/>
  <rect x="29" y="29" width="3" height="1" fill="#85B3DF"/>
  <rect x="11" y="30" width="9" height="1" fill="#4A7EBF"/>
  <rect x="23" y="30" width="9" height="1" fill="#85B3DF"/>
  <rect x="12" y="31" width="7" height="1" fill="#4A7EBF"/>
  <rect x="24" y="31" width="7" height="1" fill="#85B3DF"/>
  </svg>
);

GithubActionsColor.displayName = "GithubActionsColor";
