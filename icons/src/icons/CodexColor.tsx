import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const CodexColor = ({ size = 32, color = "currentColor", ...props }: IconProps) => (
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
    <rect x="10" y="0" width="1" height="1" fill="#AEA6FF"/>
  <rect x="11" y="0" width="2" height="1" fill="#AFA7FF"/>
  <rect x="13" y="0" width="2" height="1" fill="#B0A7FF"/>
  <rect x="15" y="0" width="2" height="1" fill="#AFA7FF"/>
  <rect x="17" y="0" width="1" height="1" fill="#AEA6FF"/>
  <rect x="8" y="1" width="1" height="1" fill="#AAA6FF"/>
  <rect x="9" y="1" width="1" height="1" fill="#ABA6FF"/>
  <rect x="10" y="1" width="7" height="1" fill="#ADA6FF"/>
  <rect x="17" y="1" width="1" height="1" fill="#ACA6FF"/>
  <rect x="18" y="1" width="1" height="1" fill="#ABA6FF"/>
  <rect x="19" y="1" width="1" height="1" fill="#AAA6FF"/>
  <rect x="7" y="2" width="1" height="1" fill="#A7A5FF"/>
  <rect x="8" y="2" width="16" height="1" fill="#A8A5FF"/>
  <rect x="24" y="2" width="2" height="1" fill="#A7A5FF"/>
  <rect x="6" y="3" width="1" height="1" fill="#A3A5FF"/>
  <rect x="7" y="3" width="1" height="1" fill="#A4A5FF"/>
  <rect x="8" y="3" width="17" height="1" fill="#A6A5FF"/>
  <rect x="25" y="3" width="1" height="1" fill="#A5A5FF"/>
  <rect x="26" y="3" width="1" height="1" fill="#A4A5FF"/>
  <rect x="6" y="4" width="1" height="1" fill="#A1A4FF"/>
  <rect x="7" y="4" width="20" height="1" fill="#A2A4FF"/>
  <rect x="27" y="4" width="1" height="1" fill="#A1A4FF"/>
  <rect x="6" y="5" width="1" height="1" fill="#9DA3FF"/>
  <rect x="7" y="5" width="21" height="1" fill="#9FA4FF"/>
  <rect x="28" y="5" width="1" height="1" fill="#9DA3FF"/>
  <rect x="3" y="6" width="1" height="1" fill="#99A3FF"/>
  <rect x="4" y="6" width="2" height="1" fill="#9AA3FF"/>
  <rect x="6" y="6" width="22" height="1" fill="#9BA3FF"/>
  <rect x="28" y="6" width="1" height="1" fill="#9AA3FF"/>
  <rect x="29" y="6" width="1" height="1" fill="#99A3FF"/>
  <rect x="2" y="7" width="2" height="1" fill="#96A2FF"/>
  <rect x="4" y="7" width="25" height="1" fill="#97A2FF"/>
  <rect x="29" y="7" width="1" height="1" fill="#96A2FF"/>
  <rect x="1" y="8" width="1" height="1" fill="#92A1FF"/>
  <rect x="2" y="8" width="1" height="1" fill="#94A2FF"/>
  <rect x="3" y="8" width="26" height="1" fill="#95A2FF"/>
  <rect x="29" y="8" width="1" height="1" fill="#94A2FF"/>
  <rect x="1" y="9" width="1" height="1" fill="#8FA1FF"/>
  <rect x="2" y="9" width="27" height="1" fill="#91A1FF"/>
  <rect x="29" y="9" width="1" height="1" fill="#90A1FF"/>
  <rect x="0" y="10" width="1" height="1" fill="#8CA0FF"/>
  <rect x="1" y="10" width="29" height="1" fill="#8EA1FF"/>
  <rect x="0" y="11" width="1" height="1" fill="#89A0FF"/>
  <rect x="1" y="11" width="7" height="1" fill="#8AA0FF"/>
  <rect x="9" y="11" width="1" height="1" fill="#8BA0FF"/>
  <rect x="10" y="11" width="20" height="1" fill="#8AA0FF"/>
  <rect x="0" y="12" width="1" height="1" fill="#859FFF"/>
  <rect x="1" y="12" width="6" height="1" fill="#879FFF"/>
  <rect x="7" y="12" width="2" height="1" fill="#859FFF"/>
  <rect x="10" y="12" width="19" height="1" fill="#879FFF"/>
  <rect x="29" y="12" width="2" height="1" fill="#859FFF"/>
  <rect x="0" y="13" width="8" height="1" fill="#839FFF"/>
  <rect x="8" y="13" width="1" height="1" fill="#829EFF"/>
  <rect x="10" y="13" width="1" height="1" fill="#849FFF"/>
  <rect x="11" y="13" width="19" height="1" fill="#839FFF"/>
  <rect x="30" y="13" width="1" height="1" fill="#829EFF"/>
  <rect x="0" y="14" width="8" height="1" fill="#809EFF"/>
  <rect x="8" y="14" width="1" height="1" fill="#7F9EFF"/>
  <rect x="9" y="14" width="1" height="1" fill="#7E9EFF"/>
  <rect x="11" y="14" width="19" height="1" fill="#809EFF"/>
  <rect x="30" y="14" width="1" height="1" fill="#7F9EFF"/>
  <rect x="31" y="14" width="1" height="1" fill="#7E9EFF"/>
  <rect x="0" y="15" width="9" height="1" fill="#7C9DFF"/>
  <rect x="9" y="15" width="1" height="1" fill="#7B9DFF"/>
  <rect x="11" y="15" width="1" height="1" fill="#7D9EFF"/>
  <rect x="12" y="15" width="19" height="1" fill="#7C9DFF"/>
  <rect x="31" y="15" width="1" height="1" fill="#7B9DFF"/>
  <rect x="0" y="16" width="10" height="1" fill="#789AFF"/>
  <rect x="12" y="16" width="20" height="1" fill="#789AFF"/>
  <rect x="0" y="17" width="10" height="1" fill="#7596FF"/>
  <rect x="11" y="17" width="1" height="1" fill="#7292FF"/>
  <rect x="12" y="17" width="1" height="1" fill="#7393FF"/>
  <rect x="13" y="17" width="18" height="1" fill="#7596FF"/>
  <rect x="31" y="17" width="1" height="1" fill="#7393FF"/>
  <rect x="1" y="18" width="8" height="1" fill="#708FFF"/>
  <rect x="10" y="18" width="1" height="1" fill="#6E8BFF"/>
  <rect x="11" y="18" width="21" height="1" fill="#708FFF"/>
  <rect x="1" y="19" width="1" height="1" fill="#6D8BFF"/>
  <rect x="2" y="19" width="6" height="1" fill="#6C89FF"/>
  <rect x="8" y="19" width="1" height="1" fill="#6D8BFF"/>
  <rect x="10" y="19" width="1" height="1" fill="#6B88FF"/>
  <rect x="11" y="19" width="5" height="1" fill="#6C89FF"/>
  <rect x="16" y="19" width="7" height="1" fill="#6D8BFF"/>
  <rect x="23" y="19" width="1" height="1" fill="#6D8AFF"/>
  <rect x="24" y="19" width="8" height="1" fill="#6C89FF"/>
  <rect x="2" y="20" width="1" height="1" fill="#6681FF"/>
  <rect x="3" y="20" width="5" height="1" fill="#6985FF"/>
  <rect x="9" y="20" width="1" height="1" fill="#6681FF"/>
  <rect x="10" y="20" width="1" height="1" fill="#6782FF"/>
  <rect x="11" y="20" width="5" height="1" fill="#6985FF"/>
  <rect x="24" y="20" width="8" height="1" fill="#6985FF"/>
  <rect x="2" y="21" width="1" height="1" fill="#627BFF"/>
  <rect x="3" y="21" width="4" height="1" fill="#657FFF"/>
  <rect x="7" y="21" width="3" height="1" fill="#627BFF"/>
  <rect x="10" y="21" width="6" height="1" fill="#657FFF"/>
  <rect x="16" y="21" width="9" height="1" fill="#627BFF"/>
  <rect x="25" y="21" width="7" height="1" fill="#657FFF"/>
  <rect x="2" y="22" width="29" height="1" fill="#6078FF"/>
  <rect x="2" y="23" width="29" height="1" fill="#5D74FF"/>
  <rect x="2" y="24" width="28" height="1" fill="#596EFF"/>
  <rect x="2" y="25" width="1" height="1" fill="#5569FF"/>
  <rect x="3" y="25" width="24" height="1" fill="#5366FF"/>
  <rect x="27" y="25" width="2" height="1" fill="#5569FF"/>
  <rect x="3" y="26" width="23" height="1" fill="#5163FF"/>
  <rect x="4" y="27" width="22" height="1" fill="#4D5DFF"/>
  <rect x="5" y="28" width="1" height="1" fill="#4856FF"/>
  <rect x="6" y="28" width="19" height="1" fill="#4755FF"/>
  <rect x="25" y="28" width="1" height="1" fill="#4958FF"/>
  <rect x="6" y="29" width="2" height="1" fill="#4552FF"/>
  <rect x="8" y="29" width="16" height="1" fill="#434FFF"/>
  <rect x="24" y="29" width="1" height="1" fill="#4552FF"/>
  <rect x="12" y="30" width="12" height="1" fill="#414CFF"/>
  <rect x="14" y="31" width="1" height="1" fill="#3D46FF"/>
  <rect x="15" y="31" width="1" height="1" fill="#3C45FF"/>
  <rect x="16" y="31" width="5" height="1" fill="#3B44FF"/>
  <rect x="21" y="31" width="1" height="1" fill="#3C45FF"/>
  </svg>
);

CodexColor.displayName = "CodexColor";
