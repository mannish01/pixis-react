import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const SequelizeColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="14" y="0" width="4" height="1" fill="#03AFEF"/>
  <rect x="12" y="1" width="8" height="1" fill="#03AFEF"/>
  <rect x="10" y="2" width="12" height="1" fill="#03AFEF"/>
  <rect x="9" y="3" width="14" height="1" fill="#03AFEF"/>
  <rect x="7" y="4" width="18" height="1" fill="#03AFEF"/>
  <rect x="5" y="5" width="22" height="1" fill="#03AFEF"/>
  <rect x="3" y="6" width="1" height="1" fill="#03AFEE"/>
  <rect x="4" y="6" width="25" height="1" fill="#03AFEF"/>
  <rect x="2" y="7" width="28" height="1" fill="#03AFEF"/>
  <rect x="2" y="8" width="1" height="1" fill="#2379BD"/>
  <rect x="3" y="8" width="9" height="1" fill="#03AFEF"/>
  <rect x="12" y="8" width="2" height="1" fill="#2379BD"/>
  <rect x="14" y="8" width="4" height="1" fill="#03AFEF"/>
  <rect x="18" y="8" width="2" height="1" fill="#2F406A"/>
  <rect x="20" y="8" width="9" height="1" fill="#03AFEF"/>
  <rect x="29" y="8" width="1" height="1" fill="#2F406A"/>
  <rect x="2" y="9" width="3" height="1" fill="#2379BD"/>
  <rect x="5" y="9" width="8" height="1" fill="#03AFEF"/>
  <rect x="13" y="9" width="2" height="1" fill="#2379BD"/>
  <rect x="15" y="9" width="2" height="1" fill="#03AFEF"/>
  <rect x="17" y="9" width="2" height="1" fill="#2F406A"/>
  <rect x="19" y="9" width="8" height="1" fill="#03AFEF"/>
  <rect x="27" y="9" width="3" height="1" fill="#2F406A"/>
  <rect x="2" y="10" width="4" height="1" fill="#2379BD"/>
  <rect x="6" y="10" width="9" height="1" fill="#03AFEF"/>
  <rect x="15" y="10" width="1" height="1" fill="#2379BD"/>
  <rect x="16" y="10" width="1" height="1" fill="#2F406A"/>
  <rect x="17" y="10" width="8" height="1" fill="#03AFEF"/>
  <rect x="25" y="10" width="5" height="1" fill="#2F406A"/>
  <rect x="2" y="11" width="7" height="1" fill="#2379BD"/>
  <rect x="9" y="11" width="4" height="1" fill="#03AFEF"/>
  <rect x="13" y="11" width="2" height="1" fill="#2F406A"/>
  <rect x="15" y="11" width="2" height="1" fill="#03AFEF"/>
  <rect x="17" y="11" width="2" height="1" fill="#2379BD"/>
  <rect x="19" y="11" width="4" height="1" fill="#03AFEF"/>
  <rect x="23" y="11" width="7" height="1" fill="#2F406A"/>
  <rect x="2" y="12" width="9" height="1" fill="#2379BD"/>
  <rect x="11" y="12" width="3" height="1" fill="#2F406A"/>
  <rect x="14" y="12" width="5" height="1" fill="#03AFEF"/>
  <rect x="19" y="12" width="1" height="1" fill="#2379BD"/>
  <rect x="20" y="12" width="2" height="1" fill="#03AFEF"/>
  <rect x="22" y="12" width="8" height="1" fill="#2F406A"/>
  <rect x="2" y="13" width="9" height="1" fill="#2379BD"/>
  <rect x="11" y="13" width="2" height="1" fill="#2F406A"/>
  <rect x="13" y="13" width="7" height="1" fill="#03AFEF"/>
  <rect x="20" y="13" width="1" height="1" fill="#2379BD"/>
  <rect x="21" y="13" width="9" height="1" fill="#2F406A"/>
  <rect x="2" y="14" width="9" height="1" fill="#2379BD"/>
  <rect x="11" y="14" width="1" height="1" fill="#2F406A"/>
  <rect x="12" y="14" width="2" height="1" fill="#2379BD"/>
  <rect x="14" y="14" width="4" height="1" fill="#03AFEF"/>
  <rect x="18" y="14" width="2" height="1" fill="#2F406A"/>
  <rect x="20" y="14" width="1" height="1" fill="#2379BD"/>
  <rect x="21" y="14" width="9" height="1" fill="#2F406A"/>
  <rect x="2" y="15" width="9" height="1" fill="#2379BD"/>
  <rect x="11" y="15" width="1" height="1" fill="#2F406A"/>
  <rect x="12" y="15" width="4" height="1" fill="#2379BD"/>
  <rect x="16" y="15" width="4" height="1" fill="#2F406A"/>
  <rect x="20" y="15" width="1" height="1" fill="#2379BD"/>
  <rect x="21" y="15" width="9" height="1" fill="#2F406A"/>
  <rect x="2" y="16" width="5" height="1" fill="#2379BD"/>
  <rect x="7" y="16" width="3" height="1" fill="#03AFEF"/>
  <rect x="10" y="16" width="1" height="1" fill="#2379BD"/>
  <rect x="11" y="16" width="1" height="1" fill="#2F406A"/>
  <rect x="12" y="16" width="4" height="1" fill="#2379BD"/>
  <rect x="16" y="16" width="4" height="1" fill="#2F406A"/>
  <rect x="20" y="16" width="1" height="1" fill="#2379BD"/>
  <rect x="21" y="16" width="1" height="1" fill="#2F406A"/>
  <rect x="22" y="16" width="3" height="1" fill="#03AFEF"/>
  <rect x="25" y="16" width="5" height="1" fill="#2F406A"/>
  <rect x="2" y="17" width="7" height="1" fill="#2379BD"/>
  <rect x="9" y="17" width="3" height="1" fill="#03AFEF"/>
  <rect x="12" y="17" width="4" height="1" fill="#2379BD"/>
  <rect x="16" y="17" width="4" height="1" fill="#2F406A"/>
  <rect x="20" y="17" width="3" height="1" fill="#03AFEF"/>
  <rect x="23" y="17" width="7" height="1" fill="#2F406A"/>
  <rect x="2" y="18" width="9" height="1" fill="#2379BD"/>
  <rect x="11" y="18" width="1" height="1" fill="#03AFEF"/>
  <rect x="12" y="18" width="1" height="1" fill="#2F406A"/>
  <rect x="13" y="18" width="3" height="1" fill="#2379BD"/>
  <rect x="16" y="18" width="3" height="1" fill="#2F406A"/>
  <rect x="19" y="18" width="1" height="1" fill="#2379BD"/>
  <rect x="20" y="18" width="2" height="1" fill="#03AFEF"/>
  <rect x="22" y="18" width="8" height="1" fill="#2F406A"/>
  <rect x="2" y="19" width="9" height="1" fill="#2379BD"/>
  <rect x="11" y="19" width="2" height="1" fill="#2F406A"/>
  <rect x="13" y="19" width="2" height="1" fill="#03AFEF"/>
  <rect x="15" y="19" width="1" height="1" fill="#2379BD"/>
  <rect x="16" y="19" width="1" height="1" fill="#2F406A"/>
  <rect x="17" y="19" width="3" height="1" fill="#03AFEF"/>
  <rect x="20" y="19" width="1" height="1" fill="#2379BD"/>
  <rect x="21" y="19" width="9" height="1" fill="#2F406A"/>
  <rect x="2" y="20" width="9" height="1" fill="#2379BD"/>
  <rect x="11" y="20" width="1" height="1" fill="#2F406A"/>
  <rect x="12" y="20" width="2" height="1" fill="#2379BD"/>
  <rect x="14" y="20" width="4" height="1" fill="#03AFEF"/>
  <rect x="18" y="20" width="2" height="1" fill="#2F406A"/>
  <rect x="20" y="20" width="1" height="1" fill="#2379BD"/>
  <rect x="21" y="20" width="9" height="1" fill="#2F406A"/>
  <rect x="2" y="21" width="9" height="1" fill="#2379BD"/>
  <rect x="11" y="21" width="1" height="1" fill="#2F406A"/>
  <rect x="12" y="21" width="4" height="1" fill="#2379BD"/>
  <rect x="16" y="21" width="1" height="1" fill="#03AFEF"/>
  <rect x="17" y="21" width="3" height="1" fill="#2F406A"/>
  <rect x="20" y="21" width="1" height="1" fill="#2379BD"/>
  <rect x="21" y="21" width="9" height="1" fill="#2F406A"/>
  <rect x="2" y="22" width="9" height="1" fill="#2379BD"/>
  <rect x="11" y="22" width="1" height="1" fill="#2F406A"/>
  <rect x="12" y="22" width="4" height="1" fill="#2379BD"/>
  <rect x="16" y="22" width="4" height="1" fill="#2F406A"/>
  <rect x="20" y="22" width="1" height="1" fill="#2379BD"/>
  <rect x="21" y="22" width="9" height="1" fill="#2F406A"/>
  <rect x="2" y="23" width="9" height="1" fill="#2379BD"/>
  <rect x="11" y="23" width="1" height="1" fill="#2F406A"/>
  <rect x="12" y="23" width="4" height="1" fill="#2379BD"/>
  <rect x="16" y="23" width="4" height="1" fill="#2F406A"/>
  <rect x="20" y="23" width="1" height="1" fill="#2379BD"/>
  <rect x="21" y="23" width="9" height="1" fill="#2F406A"/>
  <rect x="2" y="24" width="14" height="1" fill="#2379BD"/>
  <rect x="16" y="24" width="14" height="1" fill="#2F406A"/>
  <rect x="3" y="25" width="1" height="1" fill="#247ABD"/>
  <rect x="4" y="25" width="12" height="1" fill="#2379BD"/>
  <rect x="16" y="25" width="13" height="1" fill="#2F406A"/>
  <rect x="5" y="26" width="11" height="1" fill="#2379BD"/>
  <rect x="16" y="26" width="11" height="1" fill="#2F406A"/>
  <rect x="7" y="27" width="9" height="1" fill="#2379BD"/>
  <rect x="16" y="27" width="9" height="1" fill="#2F406A"/>
  <rect x="9" y="28" width="7" height="1" fill="#2379BD"/>
  <rect x="16" y="28" width="7" height="1" fill="#2F406A"/>
  <rect x="10" y="29" width="6" height="1" fill="#2379BD"/>
  <rect x="16" y="29" width="6" height="1" fill="#2F406A"/>
  <rect x="12" y="30" width="4" height="1" fill="#2379BD"/>
  <rect x="16" y="30" width="4" height="1" fill="#2F406A"/>
  <rect x="14" y="31" width="2" height="1" fill="#2379BD"/>
  <rect x="16" y="31" width="2" height="1" fill="#2F406A"/>
  </svg>
);

SequelizeColor.displayName = "SequelizeColor";
