import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const BuddyColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="13" y="0" width="3" height="1" fill="#05BBFF"/>
  <rect x="16" y="0" width="1" height="1" fill="#00C9FF"/>
  <rect x="17" y="0" width="2" height="1" fill="#05BBFF"/>
  <rect x="11" y="1" width="4" height="1" fill="#05BBFF"/>
  <rect x="15" y="1" width="2" height="1" fill="#00C9FF"/>
  <rect x="17" y="1" width="4" height="1" fill="#05BBFF"/>
  <rect x="10" y="2" width="5" height="1" fill="#05BBFF"/>
  <rect x="15" y="2" width="3" height="1" fill="#00C9FF"/>
  <rect x="18" y="2" width="4" height="1" fill="#05BBFF"/>
  <rect x="8" y="3" width="6" height="1" fill="#05BBFF"/>
  <rect x="14" y="3" width="4" height="1" fill="#00C9FF"/>
  <rect x="18" y="3" width="6" height="1" fill="#05BBFF"/>
  <rect x="6" y="4" width="8" height="1" fill="#05BBFF"/>
  <rect x="14" y="4" width="5" height="1" fill="#00C9FF"/>
  <rect x="19" y="4" width="7" height="1" fill="#05BBFF"/>
  <rect x="4" y="5" width="1" height="1" fill="#04BEFF"/>
  <rect x="5" y="5" width="9" height="1" fill="#05BBFF"/>
  <rect x="14" y="5" width="5" height="1" fill="#00C9FF"/>
  <rect x="19" y="5" width="8" height="1" fill="#05BBFF"/>
  <rect x="27" y="5" width="1" height="1" fill="#03BEFF"/>
  <rect x="3" y="6" width="10" height="1" fill="#05BBFF"/>
  <rect x="13" y="6" width="7" height="1" fill="#00C9FF"/>
  <rect x="20" y="6" width="9" height="1" fill="#05BBFF"/>
  <rect x="2" y="7" width="11" height="1" fill="#05BBFF"/>
  <rect x="13" y="7" width="8" height="1" fill="#00C9FF"/>
  <rect x="21" y="7" width="9" height="1" fill="#05BBFF"/>
  <rect x="1" y="8" width="1" height="1" fill="#0DA7FE"/>
  <rect x="2" y="8" width="10" height="1" fill="#05BBFF"/>
  <rect x="12" y="8" width="9" height="1" fill="#00C9FF"/>
  <rect x="21" y="8" width="10" height="1" fill="#05BBFF"/>
  <rect x="1" y="9" width="2" height="1" fill="#0DA7FE"/>
  <rect x="3" y="9" width="9" height="1" fill="#05BBFF"/>
  <rect x="12" y="9" width="1" height="1" fill="#00C9FF"/>
  <rect x="13" y="9" width="2" height="1" fill="#D6FFFF"/>
  <rect x="15" y="9" width="7" height="1" fill="#00C9FF"/>
  <rect x="22" y="9" width="9" height="1" fill="#05BBFF"/>
  <rect x="1" y="10" width="3" height="1" fill="#0DA7FE"/>
  <rect x="4" y="10" width="7" height="1" fill="#05BBFF"/>
  <rect x="11" y="10" width="1" height="1" fill="#00C9FF"/>
  <rect x="12" y="10" width="4" height="1" fill="#D6FFFF"/>
  <rect x="16" y="10" width="6" height="1" fill="#00C9FF"/>
  <rect x="22" y="10" width="9" height="1" fill="#05BBFF"/>
  <rect x="1" y="11" width="4" height="1" fill="#0DA7FE"/>
  <rect x="5" y="11" width="6" height="1" fill="#05BBFF"/>
  <rect x="11" y="11" width="1" height="1" fill="#00C9FF"/>
  <rect x="12" y="11" width="1" height="1" fill="#0D97FD"/>
  <rect x="13" y="11" width="4" height="1" fill="#D6FFFF"/>
  <rect x="17" y="11" width="6" height="1" fill="#00C9FF"/>
  <rect x="23" y="11" width="8" height="1" fill="#05BBFF"/>
  <rect x="1" y="12" width="5" height="1" fill="#0DA7FE"/>
  <rect x="6" y="12" width="5" height="1" fill="#05BBFF"/>
  <rect x="11" y="12" width="2" height="1" fill="#00C9FF"/>
  <rect x="13" y="12" width="1" height="1" fill="#0D97FD"/>
  <rect x="14" y="12" width="4" height="1" fill="#D6FFFF"/>
  <rect x="18" y="12" width="5" height="1" fill="#00C9FF"/>
  <rect x="23" y="12" width="8" height="1" fill="#05BBFF"/>
  <rect x="1" y="13" width="6" height="1" fill="#0DA7FE"/>
  <rect x="7" y="13" width="3" height="1" fill="#05BBFF"/>
  <rect x="10" y="13" width="4" height="1" fill="#00C9FF"/>
  <rect x="14" y="13" width="1" height="1" fill="#0D97FD"/>
  <rect x="15" y="13" width="4" height="1" fill="#D6FFFF"/>
  <rect x="19" y="13" width="5" height="1" fill="#00C9FF"/>
  <rect x="24" y="13" width="7" height="1" fill="#05BBFF"/>
  <rect x="1" y="14" width="7" height="1" fill="#0DA7FE"/>
  <rect x="8" y="14" width="2" height="1" fill="#05BBFF"/>
  <rect x="10" y="14" width="5" height="1" fill="#00C9FF"/>
  <rect x="15" y="14" width="1" height="1" fill="#0D97FD"/>
  <rect x="16" y="14" width="4" height="1" fill="#D6FFFF"/>
  <rect x="20" y="14" width="5" height="1" fill="#00C9FF"/>
  <rect x="25" y="14" width="6" height="1" fill="#05BBFF"/>
  <rect x="1" y="15" width="8" height="1" fill="#0DA7FE"/>
  <rect x="9" y="15" width="7" height="1" fill="#00C9FF"/>
  <rect x="16" y="15" width="1" height="1" fill="#0D97FD"/>
  <rect x="17" y="15" width="4" height="1" fill="#D6FFFF"/>
  <rect x="21" y="15" width="4" height="1" fill="#00C9FF"/>
  <rect x="25" y="15" width="6" height="1" fill="#05BBFF"/>
  <rect x="1" y="16" width="8" height="1" fill="#0DA7FE"/>
  <rect x="9" y="16" width="1" height="1" fill="#1A86FD"/>
  <rect x="10" y="16" width="6" height="1" fill="#00C9FF"/>
  <rect x="16" y="16" width="4" height="1" fill="#D6FFFF"/>
  <rect x="20" y="16" width="6" height="1" fill="#00C9FF"/>
  <rect x="26" y="16" width="5" height="1" fill="#05BBFF"/>
  <rect x="1" y="17" width="7" height="1" fill="#0DA7FE"/>
  <rect x="8" y="17" width="2" height="1" fill="#1A67FD"/>
  <rect x="10" y="17" width="3" height="1" fill="#1A86FD"/>
  <rect x="13" y="17" width="2" height="1" fill="#00C9FF"/>
  <rect x="15" y="17" width="4" height="1" fill="#D6FFFF"/>
  <rect x="19" y="17" width="1" height="1" fill="#0D97FD"/>
  <rect x="20" y="17" width="6" height="1" fill="#00C9FF"/>
  <rect x="26" y="17" width="5" height="1" fill="#05BBFF"/>
  <rect x="1" y="18" width="6" height="1" fill="#0DA7FE"/>
  <rect x="7" y="18" width="3" height="1" fill="#1A67FD"/>
  <rect x="10" y="18" width="4" height="1" fill="#1A86FD"/>
  <rect x="14" y="18" width="4" height="1" fill="#D6FFFF"/>
  <rect x="18" y="18" width="1" height="1" fill="#0D97FD"/>
  <rect x="19" y="18" width="8" height="1" fill="#00C9FF"/>
  <rect x="27" y="18" width="4" height="1" fill="#05BBFF"/>
  <rect x="1" y="19" width="5" height="1" fill="#0DA7FE"/>
  <rect x="6" y="19" width="5" height="1" fill="#1A67FD"/>
  <rect x="11" y="19" width="2" height="1" fill="#1A86FD"/>
  <rect x="13" y="19" width="4" height="1" fill="#D6FFFF"/>
  <rect x="17" y="19" width="1" height="1" fill="#1A76FC"/>
  <rect x="18" y="19" width="9" height="1" fill="#00C9FF"/>
  <rect x="27" y="19" width="4" height="1" fill="#05BBFF"/>
  <rect x="1" y="20" width="4" height="1" fill="#0DA7FE"/>
  <rect x="5" y="20" width="6" height="1" fill="#1A67FD"/>
  <rect x="11" y="20" width="1" height="1" fill="#1A86FD"/>
  <rect x="12" y="20" width="4" height="1" fill="#D6FFFF"/>
  <rect x="16" y="20" width="1" height="1" fill="#1A76FC"/>
  <rect x="17" y="20" width="4" height="1" fill="#1A86FD"/>
  <rect x="21" y="20" width="7" height="1" fill="#00C9FF"/>
  <rect x="28" y="20" width="3" height="1" fill="#05BBFF"/>
  <rect x="1" y="21" width="3" height="1" fill="#0DA7FE"/>
  <rect x="4" y="21" width="7" height="1" fill="#1A67FD"/>
  <rect x="11" y="21" width="1" height="1" fill="#1A86FD"/>
  <rect x="12" y="21" width="1" height="1" fill="#1A76FC"/>
  <rect x="13" y="21" width="2" height="1" fill="#D6FFFF"/>
  <rect x="15" y="21" width="1" height="1" fill="#1A76FC"/>
  <rect x="16" y="21" width="7" height="1" fill="#1A86FD"/>
  <rect x="23" y="21" width="6" height="1" fill="#00C9FF"/>
  <rect x="29" y="21" width="2" height="1" fill="#05BBFF"/>
  <rect x="1" y="22" width="2" height="1" fill="#0DA7FE"/>
  <rect x="3" y="22" width="9" height="1" fill="#1A67FD"/>
  <rect x="12" y="22" width="1" height="1" fill="#1A86FD"/>
  <rect x="13" y="22" width="2" height="1" fill="#1A76FC"/>
  <rect x="15" y="22" width="11" height="1" fill="#1A86FD"/>
  <rect x="26" y="22" width="3" height="1" fill="#00C9FF"/>
  <rect x="29" y="22" width="2" height="1" fill="#05BBFF"/>
  <rect x="1" y="23" width="1" height="1" fill="#0DA7FE"/>
  <rect x="2" y="23" width="10" height="1" fill="#1A67FD"/>
  <rect x="12" y="23" width="16" height="1" fill="#1A86FD"/>
  <rect x="28" y="23" width="2" height="1" fill="#00C9FF"/>
  <rect x="30" y="23" width="1" height="1" fill="#05BBFF"/>
  <rect x="2" y="24" width="11" height="1" fill="#1A67FD"/>
  <rect x="13" y="24" width="17" height="1" fill="#1A86FD"/>
  <rect x="3" y="25" width="10" height="1" fill="#1A67FD"/>
  <rect x="13" y="25" width="16" height="1" fill="#1A86FD"/>
  <rect x="4" y="26" width="1" height="1" fill="#1579FE"/>
  <rect x="5" y="26" width="9" height="1" fill="#1A67FD"/>
  <rect x="14" y="26" width="13" height="1" fill="#1A86FD"/>
  <rect x="27" y="26" width="1" height="1" fill="#1593FD"/>
  <rect x="6" y="27" width="8" height="1" fill="#1A67FD"/>
  <rect x="14" y="27" width="12" height="1" fill="#1A86FD"/>
  <rect x="8" y="28" width="6" height="1" fill="#1A67FD"/>
  <rect x="14" y="28" width="10" height="1" fill="#1A86FD"/>
  <rect x="10" y="29" width="5" height="1" fill="#1A67FD"/>
  <rect x="15" y="29" width="7" height="1" fill="#1A86FD"/>
  <rect x="11" y="30" width="1" height="1" fill="#1285FE"/>
  <rect x="12" y="30" width="3" height="1" fill="#1A67FD"/>
  <rect x="15" y="30" width="6" height="1" fill="#1A86FD"/>
  <rect x="13" y="31" width="3" height="1" fill="#1A67FD"/>
  <rect x="16" y="31" width="3" height="1" fill="#1A86FD"/>
  </svg>
);

BuddyColor.displayName = "BuddyColor";
