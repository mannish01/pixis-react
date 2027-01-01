import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const AirflowColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="0" y="9" width="2" height="1" fill="#E43921"/>
  <rect x="2" y="9" width="1" height="1" fill="#E53A21"/>
  <rect x="11" y="9" width="2" height="1" fill="#00C7D4"/>
  <rect x="0" y="10" width="6" height="1" fill="#E43921"/>
  <rect x="11" y="10" width="2" height="1" fill="#00C7D4"/>
  <rect x="1" y="11" width="6" height="1" fill="#E43921"/>
  <rect x="7" y="11" width="1" height="1" fill="#FC6E51"/>
  <rect x="10" y="11" width="3" height="1" fill="#00C7D4"/>
  <rect x="2" y="12" width="5" height="1" fill="#E43921"/>
  <rect x="7" y="12" width="2" height="1" fill="#FF7557"/>
  <rect x="9" y="12" width="4" height="1" fill="#00C7D4"/>
  <rect x="14" y="12" width="8" height="1" fill="#51504F"/>
  <rect x="3" y="13" width="1" height="1" fill="#0CB6FF"/>
  <rect x="4" y="13" width="3" height="1" fill="#E43921"/>
  <rect x="7" y="13" width="2" height="1" fill="#FF7557"/>
  <rect x="9" y="13" width="3" height="1" fill="#00C7D4"/>
  <rect x="13" y="13" width="9" height="1" fill="#51504F"/>
  <rect x="2" y="14" width="3" height="1" fill="#0CB6FF"/>
  <rect x="5" y="14" width="2" height="1" fill="#E43921"/>
  <rect x="7" y="14" width="1" height="1" fill="#FF7557"/>
  <rect x="8" y="14" width="4" height="1" fill="#00C7D4"/>
  <rect x="15" y="14" width="1" height="1" fill="#51504F"/>
  <rect x="22" y="14" width="2" height="1" fill="#51504F"/>
  <rect x="1" y="15" width="4" height="1" fill="#017CEE"/>
  <rect x="5" y="15" width="1" height="1" fill="#0CB6FF"/>
  <rect x="6" y="15" width="1" height="1" fill="#FF7557"/>
  <rect x="7" y="15" width="5" height="1" fill="#00C7D4"/>
  <rect x="14" y="15" width="2" height="1" fill="#51504F"/>
  <rect x="17" y="15" width="2" height="1" fill="#51504F"/>
  <rect x="21" y="15" width="3" height="1" fill="#51504F"/>
  <rect x="0" y="16" width="5" height="1" fill="#017CEE"/>
  <rect x="5" y="16" width="1" height="1" fill="#04D659"/>
  <rect x="6" y="16" width="1" height="1" fill="#11E1EE"/>
  <rect x="7" y="16" width="4" height="1" fill="#00C7D4"/>
  <rect x="11" y="16" width="1" height="1" fill="#00C8D4"/>
  <rect x="14" y="16" width="18" height="1" fill="#51504F"/>
  <rect x="0" y="17" width="4" height="1" fill="#017CEE"/>
  <rect x="4" y="17" width="1" height="1" fill="#04D659"/>
  <rect x="5" y="17" width="2" height="1" fill="#00AD46"/>
  <rect x="7" y="17" width="4" height="1" fill="#11E1EE"/>
  <rect x="13" y="17" width="7" height="1" fill="#51504F"/>
  <rect x="21" y="17" width="1" height="1" fill="#51504F"/>
  <rect x="23" y="17" width="9" height="1" fill="#51504F"/>
  <rect x="0" y="18" width="4" height="1" fill="#017CEE"/>
  <rect x="4" y="18" width="1" height="1" fill="#04D659"/>
  <rect x="5" y="18" width="3" height="1" fill="#00AD46"/>
  <rect x="8" y="18" width="1" height="1" fill="#11E1EE"/>
  <rect x="9" y="18" width="1" height="1" fill="#00AD46"/>
  <rect x="13" y="18" width="7" height="1" fill="#51504F"/>
  <rect x="21" y="18" width="1" height="1" fill="#51504F"/>
  <rect x="23" y="18" width="9" height="1" fill="#51504F"/>
  <rect x="0" y="19" width="4" height="1" fill="#017CEE"/>
  <rect x="4" y="19" width="1" height="1" fill="#04D659"/>
  <rect x="5" y="19" width="6" height="1" fill="#00AD46"/>
  <rect x="13" y="19" width="1" height="1" fill="#51504F"/>
  <rect x="16" y="19" width="4" height="1" fill="#51504F"/>
  <rect x="21" y="19" width="1" height="1" fill="#51504F"/>
  <rect x="23" y="19" width="1" height="1" fill="#51504F"/>
  <rect x="24" y="19" width="1" height="1" fill="#514F4F"/>
  <rect x="25" y="19" width="2" height="1" fill="#51504F"/>
  <rect x="28" y="19" width="4" height="1" fill="#51504F"/>
  <rect x="0" y="20" width="3" height="1" fill="#017CEE"/>
  <rect x="5" y="20" width="7" height="1" fill="#00AD46"/>
  <rect x="0" y="21" width="2" height="1" fill="#017CEE"/>
  <rect x="6" y="21" width="7" height="1" fill="#00AD46"/>
  <rect x="0" y="22" width="1" height="1" fill="#017CEE"/>
  <rect x="10" y="22" width="3" height="1" fill="#00AD46"/>
  </svg>
);

AirflowColor.displayName = "AirflowColor";
