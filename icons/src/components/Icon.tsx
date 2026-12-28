import * as IconComponents from "../icons";
import { iconKebabNames } from "../kebabNames";
import type { IconComponentName, IconName } from "../types";
import type { ComponentType, SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

type IconComponentType = ComponentType<IconProps>;

const registry = new Map<string, IconComponentType>();

for (const name of Object.keys(IconComponents) as IconComponentName[]) {
  const component = IconComponents[name] as IconComponentType;
  const kebab =
    (iconKebabNames as Record<string, string>)[name] ?? name.toLowerCase();

  registry.set(name, component);
  registry.set(kebab, component);
  registry.set(name.toLowerCase(), component);
}

export type IconInputName = IconName | IconComponentName;

export const Icon = ({
  name,
  ...props
}: { name: IconInputName } & Omit<IconProps, "name">) => {
  const Component = registry.get(name);
  if (!Component) return null;
  return <Component {...props} />;
};